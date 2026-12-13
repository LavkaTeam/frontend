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
import type { ReactElement } from 'react';

// The category menu needs the store and the query client; it is not under test.
vi.mock('@/components/HeaderMenu', () => ({ HeaderMenu: () => null }));

const render = (element: ReactElement) =>
  renderToStaticMarkup(<MemoryRouter>{element}</MemoryRouter>);

const count = (html: string, pattern: RegExp) =>
  (html.match(pattern) ?? []).length;

describe('FAQ page', () => {
  it('opens only the first question of the first group', () => {
    const html = render(<FaqPage page={faqPage} />);
    const questions = faqPage.groups.flatMap((group) => group.items);

    expect(count(html, /aria-expanded="true"/g)).toBe(1);
    expect(count(html, /aria-expanded="false"/g)).toBe(questions.length - 1);
    expect(html).toContain('href="#selling"');
    expect(html).toContain('href="mailto:support@b2bar.tech"');
    expect(html).toContain('href="/support"');
  });
});

describe('document page', () => {
  it('lists every section in the contents', () => {
    const html = render(<DocumentPage page={sellerRulesPage} />);

    for (const id of ['1-accurate-listings', 'questions']) {
      expect(html).toContain(`href="#${id}"`);
      expect(html).toContain(`id="${id}"`);
    }
    expect(count(html, /<section /g)).toBe(sellerRulesPage.sections.length);
    expect(html).toContain('Last updated: 13 December 2026');
  });

  it('renders steps, lists and the buttons without a date', () => {
    const html = render(<DocumentPage page={becomeSellerPage} />);

    expect(html).toContain('<ol');
    expect(html).toContain('<ul');
    expect(html).toContain('href="/register"');
    expect(html).not.toContain('Last updated');
  });
});
