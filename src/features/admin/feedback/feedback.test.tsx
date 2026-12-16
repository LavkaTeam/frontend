import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { adminKeys } from '@/hooks/useAdmin';
import type { AdminFeedbackDetails as Message } from '@/types/support';

import AdminFeedbackDetails from './AdminFeedbackDetails';
import {
  formatBrowser,
  formatNotification,
  getReplyHref,
} from './model/feedbackDisplay';
import { toListParams, type FeedbackFilters } from './model/listParams';

// The toast store has no server snapshot.
vi.mock('@/hooks/useToast', () => ({
  useToast: () => ({ showToast: () => {} }),
}));

const message: Message = {
  id: 'f1',
  reference: 'SUP-7K3Q9D',
  createdAt: '2026-12-09T21:40:00Z',
  status: 'NEW',
  email: 'anna@bistro.com',
  messagePreview: '<b>x</b>',
  message: '<b>x</b>\nsecond line',
  attachmentsCount: 0,
  attachments: [],
  author: null,
  notificationStatus: 'FAILED',
  pageUrl: '/orders/1',
  userAgent: null,
  notification: {
    status: 'FAILED',
    attempts: 2,
    lastAttemptAt: null,
    skipReason: null,
  },
  confirmationSent: false,
  statusChangedAt: null,
  statusChangedBy: null,
  updatedAt: '2026-12-09T21:40:00Z',
};

describe('message card', () => {
  const client = new QueryClient();
  client.setQueryData(adminKeys.feedbackMessage('f1'), message);
  const html = renderToStaticMarkup(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={['/admin/feedback/f1']}>
        <Routes>
          <Route
            path='/admin/feedback/:feedbackId'
            element={<AdminFeedbackDetails />}
          />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );

  it('shows the message as text, never as markup', () => {
    expect(html).toContain('&lt;b&gt;x&lt;/b&gt;');
    expect(html).not.toContain('<b>x</b>');
  });

  it('shows the author, the page and the failed notification', () => {
    expect(html).toContain('Anonymous visitor');
    expect(html).toContain('Failed (2 attempts)');
    expect(html).not.toContain('href="/orders/1"');
    expect(html).toMatch(/aria-pressed="true"[^>]*>New</);
  });
});

describe('message helpers', () => {
  const filters: FeedbackFilters = {
    status: '',
    author: '',
    photos: '',
    from: '',
    to: '',
    q: '',
    sort: '',
  };

  it('turns the URL filters into API parameters', () => {
    expect(
      toListParams(
        {
          ...filters,
          status: 'NEW',
          author: 'SELLER',
          photos: 'true',
          from: '2026-12-01',
          sort: 'oldest',
        },
        1,
        20,
      ),
    ).toEqual({
      status: 'NEW',
      author: 'SELLER',
      hasAttachments: true,
      from: '2026-12-01',
      sort: 'oldest',
      page: 1,
      size: 20,
    });
  });

  it('ignores values the API would refuse', () => {
    const params = toListParams(
      { ...filters, status: 'LOST', author: 'ADMIN', to: 'yesterday' },
      0,
      20,
    );

    expect(params.status).toBeUndefined();
    expect(params.author).toBeUndefined();
    expect(params.to).toBeUndefined();
    expect(
      toListParams({ ...filters, from: '2026-13-45' }, 0, 20).from,
    ).toBeUndefined();
  });

  it('words the browser, the notification and the reply link', () => {
    expect(
      formatBrowser(
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
      ),
    ).toBe('Chrome 131 on macOS');
    expect(
      formatNotification({
        status: 'SKIPPED',
        attempts: 0,
        skipReason: 'DAILY_CAP',
      }),
    ).toBe('Skipped (daily limit)');
    expect(getReplyHref('anna@bistro.com', 'SUP-7K3Q9D')).toBe(
      'mailto:anna@bistro.com?subject=Re%3A%20SUP-7K3Q9D',
    );
  });
});
