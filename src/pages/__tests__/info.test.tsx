import { SUPPORT_EMAIL } from '@/config/site';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import {
  DocumentPage,
  FaqPage,
  becomeSellerPage,
  faqPage,
  sellerRulesPage,
} from '@/features/info';
import { toAnchorId } from '@/features/info/model/infoUtils';
import type { ReactElement } from 'react';

// The category menu needs the store and the query client; it is not under test.
vi.mock('@/components/HeaderMenu', () => ({ HeaderMenu: () => null }));

const render = (element: ReactElement) =>
  renderToStaticMarkup(<MemoryRouter>{element}</MemoryRouter>);

const count = (html: string, pattern: RegExp) =>
  (html.match(pattern) ?? []).length;

describe('FAQ page', () => {
  it('starts with every question closed', () => {
    const html = render(<FaqPage page={faqPage} />);
    const questions = faqPage.groups.flatMap((group) => group.items);

    expect(count(html, /aria-expanded="true"/g)).toBe(0);
    expect(count(html, /aria-expanded="false"/g)).toBe(questions.length);
    for (const id of ['orders-and-documents', 'account-and-security']) {
      expect(html).toContain(`href="#${id}"`);
    }
    expect(html).toContain(`href="mailto:${SUPPORT_EMAIL}"`);
    expect(html).toContain('href="/support"');
  });
});

describe('document page', () => {
  it('lists every section in the contents', () => {
    const html = render(<DocumentPage page={sellerRulesPage} />);

    for (const section of sellerRulesPage.sections) {
      const id = toAnchorId(section.h2);
      expect(html).toContain(`href="#${id}"`);
      expect(html).toContain(`id="${id}"`);
    }
    expect(count(html, /<section /g)).toBe(sellerRulesPage.sections.length);
    expect(html).toContain(`Last updated: ${sellerRulesPage.updatedAt}`);
  });

  it('renders steps, lists and the buttons without a date', () => {
    const html = render(<DocumentPage page={becomeSellerPage} />);

    expect(html).toContain('<ol');
    expect(html).toContain('<ul');
    expect(html).toContain('href="/register"');
    expect(html).not.toContain('Last updated');
  });
});
