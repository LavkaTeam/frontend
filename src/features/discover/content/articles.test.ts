import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

import { articles } from './articles';

const slugs = articles.map((article) => article.slug);

describe('article data', () => {
  it('has six articles with unique slugs', () => {
    expect(articles).toHaveLength(6);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('points every related slug at another existing article', () => {
    for (const article of articles) {
      for (const slug of article.related) {
        expect(slugs).toContain(slug);
        expect(slug).not.toBe(article.slug);
      }
    }
  });

  it('uses well-formed SKUs', () => {
    for (const article of articles) {
      for (const { sku } of article.products) {
        expect(sku).toMatch(/^[A-Z]\d{4}$/);
      }
    }
  });

  it('has every hero photo in public/', () => {
    for (const article of articles) {
      expect(existsSync(resolve('public', `.${article.hero.src}`))).toBe(true);
    }
  });
});
