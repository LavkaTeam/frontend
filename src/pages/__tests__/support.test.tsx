import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { SUPPORT_EMAIL } from '@/config/site';
import DemoSupportHint from '@/features/demo/components/DemoHint/DemoSupportHint';
import { SupportPage } from '@/features/support/components/SupportPage/SupportPage';
import { getAccountEmail } from '@/features/support/model/accountEmail';
import { DEFAULT_SUPPORT_CONFIG } from '@/features/support/model/config';
import type { SupportConfig } from '@/types/support';

// Reads the token from localStorage, which the node environment lacks.
vi.mock('@/hooks/useIsAuthenticated', () => ({
  useIsAuthenticated: () => false,
}));

const render = (config: Partial<SupportConfig> = {}) => {
  const client = new QueryClient();
  client.setQueryData(['support', 'config'], {
    ...DEFAULT_SUPPORT_CONFIG,
    ...config,
  });

  return renderToStaticMarkup(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <SupportPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
};

describe('Support Center', () => {
  it('has the form without name and topic, and the other ways', () => {
    const html = render();

    expect(html).toContain('portfolio demo project');
    expect(html).toContain('id="support-email"');
    expect(html).toContain('<textarea');
    expect(html).toContain('accept="image/jpeg,image/png,image/webp"');
    expect(html).toContain('Up to 3 images, JPG, PNG or WebP, 5 MB each');
    expect(html).toContain('name="website"');
    expect(html).not.toMatch(/name="(name|topic)"/);
    expect(html).toContain(`href="mailto:${SUPPORT_EMAIL}"`);
  });

  it('fills in the email of buyers and sellers only', () => {
    for (const role of ['BUYER', 'SELLER'] as const) {
      expect(getAccountEmail({ email: 'anna@bistro.com', role })).toBe(
        'anna@bistro.com',
      );
    }
    expect(
      getAccountEmail({ email: 'root@b2bar.tech', role: 'ADMIN' }),
    ).toBeUndefined();
    expect(getAccountEmail(undefined)).toBeUndefined();
  });

  it('replaces a switched off form with the support email', () => {
    const html = render({ enabled: false });

    expect(html).toContain('temporarily unavailable');
    expect(html).not.toContain('<form');
  });

  it('words the demo note with the retention time', () => {
    expect(
      renderToStaticMarkup(<DemoSupportHint moment='form' hours={24} />),
    ).toContain('stored for 24 hours');
  });
});
