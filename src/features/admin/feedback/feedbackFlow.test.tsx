// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { fetchData } from '@/api/fetchData';
import AdminLayout from '@/features/admin/shell/AdminLayout';
import { adminKeys } from '@/hooks/useAdmin';

import AdminFeedback from './AdminFeedback';
import AdminFeedbackDetails from './AdminFeedbackDetails';

vi.mock('@/api/fetchData', () => ({ fetchData: vi.fn() }));
vi.mock('@/hooks/useIsAuthenticated', () => ({
  useIsAuthenticated: () => false,
}));

const request = vi.mocked(fetchData);

const message = {
  id: 'f1',
  reference: 'SUP-7K3Q9D',
  createdAt: '2026-12-09T21:40:00Z',
  status: 'NEW',
  email: 'anna@bistro.com',
  messagePreview: 'Broken page',
  message: 'Broken page',
  attachmentsCount: 0,
  attachments: [],
  author: null,
  notificationStatus: 'SENT',
  notification: {
    status: 'SENT',
    attempts: 1,
    lastAttemptAt: null,
    skipReason: null,
  },
  pageUrl: null,
  userAgent: null,
  confirmationSent: false,
  statusChangedAt: null,
  statusChangedBy: null,
  updatedAt: '2026-12-09T21:40:00Z',
};

const Location = () => <output>{useLocation().search}</output>;

const renderAt = (path: string, client = new QueryClient()) => {
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path='/admin' element={<AdminLayout />}>
            <Route path='feedback' element={<AdminFeedback />} />
            <Route
              path='feedback/:feedbackId'
              element={<AdminFeedbackDetails />}
            />
          </Route>
        </Routes>
        <Location />
      </MemoryRouter>
    </QueryClientProvider>,
  );

  return client;
};

const answer = (endpoint: string) => {
  if (endpoint === '/admin/stats') {
    return { queues: { newFeedback: 4 } };
  }
  if (endpoint.startsWith('/admin/support/feedback?')) {
    return { content: [message], totalPages: 1, totalElements: 1 };
  }
  return message;
};

afterEach(() => {
  cleanup();
  request.mockReset();
});

describe('admin feedback', () => {
  it('shows the tab badge and writes the search to the URL', async () => {
    request.mockImplementation(async (endpoint) => answer(endpoint));
    renderAt('/admin/feedback');

    expect(await screen.findByText('SUP-7K3Q9D')).toBeTruthy();
    expect(await screen.findByText('4')).toBeTruthy();

    await userEvent.setup().type(screen.getByLabelText('Search'), 'anna');

    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toBe('?q=anna'),
    );
    expect(request).toHaveBeenCalledWith(
      '/admin/support/feedback?q=anna&page=0&size=20',
    );
  });

  it('sends PATCH and refreshes the card and the counters', async () => {
    request.mockImplementation(async (endpoint) => answer(endpoint));
    const client = new QueryClient();
    const invalidate = vi.spyOn(client, 'invalidateQueries');
    renderAt('/admin/feedback/f1', client);

    await userEvent
      .setup()
      .click(await screen.findByRole('button', { name: 'Done' }));

    await waitFor(() =>
      expect(invalidate).toHaveBeenCalledWith({ queryKey: adminKeys.all }),
    );
    expect(request).toHaveBeenCalledWith('/admin/support/feedback/f1/status', {
      method: 'PATCH',
      body: JSON.stringify({ status: 'DONE' }),
    });
  });
});
