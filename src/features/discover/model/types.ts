export type ArticleCategory = 'Menu ideas' | 'Zero-proof' | 'Barware guide';

export interface ArticleTakeaway {
  title: string;
  text: string;
}

export interface ArticleSection {
  h2: string;
  paragraphs: string[];
}

export interface ArticleServe {
  name: string;
  text: string;
  glass: string;
  costPerServe: string;
}

export interface Article {
  slug: string;
  category: ArticleCategory;
  title: string;
  standfirst: string;
  /** ISO date, YYYY-MM-DD. */
  publishedAt: string;
  readMinutes: number;
  hero: { image: string; alt: string; src: string };
  takeaways: ArticleTakeaway[];
  sections: ArticleSection[];
  servesHeading: string;
  servesIntro: string;
  serves: ArticleServe[];
  notes: ArticleSection;
  callout: { title: string; text: string; button: string; href: string };
  products: { sku: string }[];
  /** Slugs of three other articles. */
  related: string[];
  seo: { title: string; description: string };
  disclaimer: string;
}
