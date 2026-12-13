import { articles } from '@/features/discover/content/articles';
import type { Article, ArticleCategory } from '@/features/discover/model/types';

const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const parseIsoDate = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number);
  return { year, month, day };
};

/** "10 December 2026". */
const formatArticleDateLong = (iso: string) => {
  const { year, month, day } = parseIsoDate(iso);
  return `${day} ${MONTHS_LONG[month - 1]} ${year}`;
};

/** "10 Dec 2026". */
const formatArticleDateShort = (iso: string) => {
  const { year, month, day } = parseIsoDate(iso);
  return `${String(day).padStart(2, '0')} ${MONTHS_LONG[month - 1].slice(0, 3)} ${year}`;
};

const formatReadTime = (minutes: number) => `${minutes} min read`;

/** Newest first. */
const sortArticlesByDate = (list: Article[]): Article[] =>
  [...list].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const sortedArticles = sortArticlesByDate(articles);

const getArticleBySlug = (slug: string | undefined): Article | undefined =>
  slug ? articles.find((article) => article.slug === slug) : undefined;

const ARTICLE_CATEGORIES: { value: ArticleCategory; slug: string }[] = [
  { value: 'Menu ideas', slug: 'menu-ideas' },
  { value: 'Zero-proof', slug: 'zero-proof' },
  { value: 'Barware guide', slug: 'barware-guide' },
];

const getCategoryBySlug = (slug: string | null): ArticleCategory | undefined =>
  ARTICLE_CATEGORIES.find((category) => category.slug === slug)?.value;

const getCategorySlug = (category: ArticleCategory) =>
  ARTICLE_CATEGORIES.find((item) => item.value === category)?.slug ?? '';

const filterArticles = (list: Article[], category?: ArticleCategory) =>
  category ? list.filter((article) => article.category === category) : list;

// Readable name of the catalog section an article points at, taken from the
// `category` / `subcategory` query params of its callout link.
const CATALOG_LABELS: Record<string, string> = {
  APERITIFS: 'aperitifs',
  GIN: 'gin',
  WHISKEY: 'whiskey',
  LOW_ALCOHOL_DRINKS: 'low & no alcohol',
  BARWARE_ACCESSORIES: 'barware & accessories',
};

const getCatalogLabel = (href: string): string => {
  const query = href.split('?')[1] ?? '';
  const params = new URLSearchParams(query);
  const key = params.get('subcategory') ?? params.get('category') ?? '';
  return CATALOG_LABELS[key] ?? 'catalog';
};

export {
  ARTICLE_CATEGORIES,
  filterArticles,
  formatArticleDateLong,
  formatArticleDateShort,
  formatReadTime,
  getArticleBySlug,
  getCatalogLabel,
  getCategoryBySlug,
  getCategorySlug,
  sortArticlesByDate,
  sortedArticles,
};
