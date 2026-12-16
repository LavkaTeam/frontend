// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchData } from '@/api/fetchData';
import { FeedbackCard } from '@/features/support/components/FeedbackCard/FeedbackCard';
import { DEFAULT_SUPPORT_CONFIG } from '@/features/support/model/config';

vi.mock('@/api/fetchData', () => ({ fetchData: vi.fn() }));
vi.mock('@/hooks/useIsAuthenticated', () => ({
  useIsAuthenticated: () => false,
}));

const request = vi.mocked(fetchData);
const revoke = vi.fn();

const sent = {
  id: 'f1',
  reference: 'SUP-ABC234',
  createdAt: '2026-12-16T10:00:00Z',
  confirmationSent: true,
};

const renderCard = () => {
  const client = new QueryClient();
  client.setQueryData(['support', 'config'], DEFAULT_SUPPORT_CONFIG);
  client.setQueryData(['user'], { email: 'anna@bistro.com', role: 'BUYER' });

  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={['/support?from=/orders/1']}>
        <FeedbackCard />
      </MemoryRouter>
    </QueryClientProvider>,
  );
};

const emailInput = () => screen.getByLabelText<HTMLInputElement>('Email');
const messageInput = () =>
  screen.getByLabelText<HTMLTextAreaElement>('Message');
const sendButton = () =>
  screen.getByRole<HTMLButtonElement>('button', { name: 'Send' });

const submit = async (message = 'The cart page does not load') => {
  const user = userEvent.setup();
  await user.type(messageInput(), message);
  await user.click(sendButton());
};

const image = (name: string) => new File(['x'], name, { type: 'image/png' });

const paste = (files: File[]) =>
  fireEvent.paste(messageInput(), {
    clipboardData: { files, types: ['Files'] },
  });

beforeEach(() => {
  let next = 0;
  URL.createObjectURL = () => `blob:${(next += 1)}`;
  URL.revokeObjectURL = revoke;
  request.mockReset();
  revoke.mockReset();
});

afterEach(cleanup);

describe('feedback form', () => {
  it('fills in the account email and explains another one', async () => {
    renderCard();
    expect(emailInput().value).toBe('anna@bistro.com');

    await userEvent.setup().type(emailInput(), '.ua');

    expect(screen.getByText(/only sent to your account email/)).toBeTruthy();
  });

  it('sends the data part and the files, then shows the reference', async () => {
    request.mockResolvedValue(sent);
    renderCard();
    paste([image('shot.png')]);

    await submit();

    expect(await screen.findByText('SUP-ABC234')).toBeTruthy();
    expect(screen.getByText(/sent a copy to your email/)).toBeTruthy();
    expect(document.activeElement?.textContent).toBe('Message sent');
    expect(revoke).toHaveBeenCalled();

    const [endpoint, options] = request.mock.calls[0];
    const body = options?.body as FormData;
    expect(endpoint).toBe('/support/feedback');
    expect(body.getAll('files')).toHaveLength(1);
    const data = body.get('data') as Blob;
    const json = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.readAsText(data);
    });
    expect(JSON.parse(json)).toEqual({
      email: 'anna@bistro.com',
      message: 'The cart page does not load',
      pageUrl: '/orders/1',
      website: '',
    });

    await userEvent
      .setup()
      .click(screen.getByRole('button', { name: 'Send another message' }));
    expect(messageInput().value).toBe('');
    expect(document.activeElement).toBe(emailInput());
  });

  it('puts field errors of the server under the fields', async () => {
    request.mockRejectedValue({ status: 400, message: 'Too vague' });
    renderCard();

    await submit();

    expect(await screen.findByText('Too vague')).toBeTruthy();
    expect(messageInput().getAttribute('aria-invalid')).toBe('true');
  });

  it('blocks sending after 429 and keeps the data', async () => {
    request.mockRejectedValue({
      status: 429,
      code: 'TOO_MANY_REQUESTS',
      details: { retryAfterSeconds: 90 },
    });
    renderCard();

    await submit();

    expect(await screen.findByText(/try again in 2 minutes/)).toBeTruthy();
    expect(sendButton().disabled).toBe(true);
    expect(messageInput().value).toBe('The cart page does not load');
  });

  it.each([
    [413, 'ATTACHMENT_TOO_LARGE', 'shot.png is larger than 5 MB'],
    [415, 'UNSUPPORTED_ATTACHMENT_TYPE', 'shot.png: only JPG, PNG and WebP'],
  ])('shows %i next to the attachments', async (status, code, text) => {
    request.mockRejectedValue({
      status,
      code,
      details: { fileName: 'shot.png' },
    });
    renderCard();
    paste([image('shot.png')]);

    await submit();

    expect(await screen.findByText(text, { exact: false })).toBeTruthy();
    expect(screen.getByAltText('shot.png')).toBeTruthy();
  });

  it('keeps the data when the network fails', async () => {
    request.mockRejectedValue(new TypeError('offline'));
    renderCard();

    await submit();

    expect(await screen.findByText(/Message not sent/)).toBeTruthy();
    expect(messageInput().value).toBe('The cart page does not load');
  });

  it('adds a pasted image and releases it on removal', async () => {
    renderCard();

    paste([image('pasted.png')]);
    expect(screen.getByAltText('pasted.png')).toBeTruthy();

    await userEvent
      .setup()
      .click(screen.getByRole('button', { name: 'Remove pasted.png' }));

    await waitFor(() => expect(screen.queryByAltText('pasted.png')).toBeNull());
    expect(revoke).toHaveBeenCalledWith('blob:1');
    expect(document.activeElement?.getAttribute('aria-label')).toBe(
      'Add photos',
    );
  });
});
