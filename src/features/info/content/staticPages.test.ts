import { describe, expect, it } from 'vitest';

import { splitLinks, toAnchorId } from '../model/infoUtils';
import {
  becomeSellerPage,
  faqPage,
  privacyPage,
  sellerRulesPage,
  termsPage,
} from './staticPages';

const documents = [becomeSellerPage, sellerRulesPage, privacyPage, termsPage];

describe('static page data', () => {
  it('has the required fields and unique paths', () => {
    const pages = [faqPage, ...documents];
    for (const page of pages) {
      expect(page.path).toMatch(/^\/[a-z-]+$/);
      expect(page.title).toBeTruthy();
      expect(page.lead).toBeTruthy();
      expect(page.seo.title).toBeTruthy();
      expect(page.seo.description).toBeTruthy();
    }
    expect(new Set(pages.map((page) => page.path)).size).toBe(pages.length);
  });

  it('gives every section text and a unique anchor', () => {
    for (const page of documents) {
      const ids = page.sections.map((section) => toAnchorId(section.h2));
      expect(new Set(ids).size).toBe(ids.length);
      for (const section of page.sections) {
        const lines = [
          ...(section.paragraphs ?? []),
          ...(section.list ?? []),
          ...(section.steps ?? []),
        ];
        expect(lines.length).toBeGreaterThan(0);
      }
    }
  });

  it('answers every question', () => {
    expect(faqPage.groups.map((group) => group.title)).toEqual([
      'Buying',
      'Orders and documents',
      'Selling',
      'Account and security',
      'Support',
    ]);
    for (const group of faqPage.groups) {
      for (const item of group.items) {
        expect(item.q).toBeTruthy();
        expect(item.a).toBeTruthy();
      }
    }
  });

  it('links only to existing pages and leaves no raw markup', () => {
    const routes = [
      '/faq',
      '/support',
      '/become-a-seller',
      '/seller-rules',
      '/privacy-policy',
      '/terms',
    ];
    const lines = [
      ...documents.flatMap((page) =>
        page.sections.flatMap((section) => [
          ...(section.paragraphs ?? []),
          ...(section.list ?? []),
          ...(section.steps ?? []),
        ]),
      ),
      ...faqPage.groups.flatMap((group) => group.items.map((item) => item.a)),
    ];
    for (const { text, href } of lines.flatMap(splitLinks)) {
      expect(text).not.toContain('{{');
      if (!href) expect(text).not.toContain('](');
      else if (!href.startsWith('mailto:')) expect(routes).toContain(href);
    }
  });
});
