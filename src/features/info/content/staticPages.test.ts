import { describe, expect, it } from 'vitest';

import { toAnchorId } from '../model/infoUtils';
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
      'Selling',
      'Account',
      'Support',
    ]);
    for (const group of faqPage.groups) {
      for (const item of group.items) {
        expect(item.q).toBeTruthy();
        expect(item.a).toBeTruthy();
      }
    }
  });
});
