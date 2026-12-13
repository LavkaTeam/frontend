import { describe, expect, it } from 'vitest';

import { articles } from '@/features/discover/content/articles';
import {
  filterArticles,
  formatArticleDateLong,
  formatArticleDateShort,
  getArticleBySlug,
  getCatalogLabel,
  getCategoryBySlug,
  getCategorySlug,
  sortedArticles,
} from './articleUtils';

describe('article dates', () => {
  it('formats the long and short forms without a time zone shift', () => {
    expect(formatArticleDateLong('2026-12-10')).toBe('10 December 2026');
    expect(formatArticleDateShort('2026-12-10')).toBe('10 Dec 2026');
    expect(formatArticleDateShort('2026-11-02')).toBe('02 Nov 2026');
    expect(formatArticleDateShort('2026-09-05')).toBe('05 Sep 2026');
  });
});

describe('article order and filters', () => {
  it('sorts newest first', () => {
    const dates = sortedArticles.map((article) => article.publishedAt);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(sortedArticles[0].slug).toBe('spritz-season');
  });

  it('filters by category', () => {
    expect(filterArticles(articles)).toHaveLength(6);
    expect(filterArticles(articles, 'Zero-proof')).toHaveLength(1);
    expect(filterArticles(articles, 'Menu ideas')).toHaveLength(4);
    expect(filterArticles(articles, 'Barware guide')).toHaveLength(1);
  });

  it('maps URL slugs to categories and back; unknown slugs are ignored', () => {
    expect(getCategoryBySlug('zero-proof')).toBe('Zero-proof');
    expect(getCategoryBySlug('nonsense')).toBeUndefined();
    expect(getCategoryBySlug(null)).toBeUndefined();
    expect(getCategorySlug('Barware guide')).toBe('barware-guide');
  });

  it('finds an article by slug', () => {
    expect(getArticleBySlug('spritz-season')?.category).toBe('Menu ideas');
    expect(getArticleBySlug('missing')).toBeUndefined();
    expect(getArticleBySlug(undefined)).toBeUndefined();
  });

  it('names the catalog section of a callout link', () => {
    expect(
      getCatalogLabel(
        '/products?category=LOW_ALCOHOL_DRINKS&subcategory=APERITIFS',
      ),
    ).toBe('aperitifs');
    expect(getCatalogLabel('/products?category=BARWARE_ACCESSORIES')).toBe(
      'barware & accessories',
    );
  });
});
