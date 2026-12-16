import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { ArticleContent, ReadNext, articles } from '@/features/discover';

import Discover from '../Discover';

// The category menu needs the store and the query client; it is not under test.
vi.mock('@/components/HeaderMenu', () => ({ HeaderMenu: () => null }));

const renderDiscover = (search = '') =>
  renderToStaticMarkup(
    <MemoryRouter initialEntries={[`/discover${search}`]}>
      <Discover />
    </MemoryRouter>,
  );

const countLinks = (html: string) =>
  (html.match(/href="\/discover\/[a-z-]+"/g) ?? []).length;

describe('Discover page', () => {
  it('shows the featured newest article and the full grid on "All"', () => {
    const html = renderDiscover();

    expect(html).toContain('All (6)');
    expect(html).toContain('Featured · Menu ideas');
    expect(html).toContain('Read full guide');
    // The grid lists all six; the featured card links to the newest once more.
    expect(countLinks(html)).toBe(7);
    expect(html).toContain('>All articles</h2>');
  });

  it('filters by the category in the URL and hides the featured card', () => {
    const html = renderDiscover('?category=zero-proof');

    expect(html).not.toContain('Featured');
    // The section heading is the category, not "All articles".
    expect(html).toContain('>Zero-proof</h2>');
    expect(html).not.toContain('All articles');
    expect(html).toContain('Low and no: the zero-proof list');
    expect(countLinks(html)).toBe(1);
  });

  it('lists every matching article for a category with several', () => {
    expect(countLinks(renderDiscover('?category=menu-ideas'))).toBe(4);
  });

  it('falls back to "All" for an unknown category', () => {
    expect(renderDiscover('?category=nope')).toContain('Featured');
  });
});

describe('Article page content', () => {
  it.each(articles.map((article) => [article.slug, article] as const))(
    'renders all of %s',
    (_slug, article) => {
      const html = renderToStaticMarkup(
        <MemoryRouter>
          <ArticleContent article={article} />
        </MemoryRouter>,
      );

      const escape = (text: string) => text.replace(/&/g, '&amp;');

      // One H1, from the data.
      expect(html.match(/<h1/g)).toHaveLength(1);
      expect(html).toContain(article.hero.src);
      expect(html).toContain(article.callout.button);
      for (const section of article.sections) {
        expect(html).toContain(escape(section.h2));
      }
      for (const takeaway of article.takeaways) {
        expect(html).toContain(escape(takeaway.title));
      }
      for (const serve of article.serves) {
        expect(html).toContain(`Cost about ${serve.costPerServe}`);
      }
    },
  );

  it('renders the three related articles in Read next', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ReadNext articles={articles.slice(1, 4)} />
      </MemoryRouter>,
    );

    expect(html).toContain('Read next');
    expect(countLinks(html)).toBe(3);
  });
});
