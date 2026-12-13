import { Link, useParams } from 'react-router-dom';

import { HeaderMenu } from '@/components/HeaderMenu';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

import {
  ArticleContent,
  ArticleProductsAside,
  ArticleProductsSection,
  ReadNext,
  articles,
  getArticleBySlug,
  getCatalogLabel,
} from '@/features/discover';
import type { Article } from '@/features/discover';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useProductsBySku } from '@/hooks/useProductsBySku';

import NotFound from './NotFound';
import styles from './DiscoverArticle.module.css';

// Articles with this many products (or more) get the product section instead
// of "Read next".
const PRODUCT_SECTION_MIN = 4;

const ArticleView = ({ article }: { article: Article }) => {
  useDocumentMeta(article.seo.title, article.seo.description);

  const { products, isLoading } = useProductsBySku(
    article.products.map((item) => item.sku),
  );
  const hasProductSection = article.products.length >= PRODUCT_SECTION_MIN;
  const catalogLabel = getCatalogLabel(article.callout.href);
  const related = article.related
    .map((slug) => articles.find((item) => item.slug === slug))
    .filter((item): item is Article => Boolean(item));

  return (
    <>
      <HeaderMenu />
      <div className='container'>
        <div className={styles.page}>
          <div className={styles.nav}>
            <Link to='/discover' className={styles.back}>
              <span aria-hidden='true'>←</span> Back to Discover
            </Link>
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Discover', to: '/discover' },
                { label: article.title },
              ]}
            />
          </div>

          <ArticleContent
            article={article}
            aside={
              <ArticleProductsAside
                products={products}
                isLoading={isLoading}
                sectionCount={hasProductSection ? products.length : 0}
                catalogHref={article.callout.href}
                catalogLabel={catalogLabel}
              />
            }
          />

          {hasProductSection ? (
            <ArticleProductsSection
              products={products}
              isLoading={isLoading}
              skuCount={article.products.length}
            />
          ) : (
            <ReadNext articles={related} />
          )}
        </div>
      </div>
    </>
  );
};

const DiscoverArticle = () => {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) return <NotFound />;
  return <ArticleView article={article} />;
};

export default DiscoverArticle;
export { ArticleView };
