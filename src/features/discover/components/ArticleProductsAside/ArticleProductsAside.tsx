import { Link } from 'react-router-dom';

import type { Product } from '@/types/productCard';

import { ArticleProductRow } from '../ArticleProductRow';
import { ArticleProductRowSkeleton } from '../ArticleProductRow';
import styles from './ArticleProductsAside.module.css';

interface ArticleProductsAsideProps {
  products: Product[];
  isLoading: boolean;
  /** How many products the product section below shows; 0 when it is absent. */
  sectionCount: number;
  catalogHref: string;
  catalogLabel: string;
}

const ASIDE_LIMIT = 3;

const ArticleProductsAside = ({
  products,
  isLoading,
  sectionCount,
  catalogHref,
  catalogLabel,
}: ArticleProductsAsideProps) => {
  const shown = products.slice(0, ASIDE_LIMIT);

  // Nothing resolved: no empty card.
  if (!isLoading && shown.length === 0) return null;

  return (
    <aside className={styles.aside} aria-labelledby='article-shop-heading'>
      <p className={styles.eyebrow}>Shop the story</p>
      <div className={styles.headingRow}>
        <h2 id='article-shop-heading' className={styles.heading}>
          Featured products
        </h2>
        {!isLoading ? (
          <span className={styles.count}>
            {shown.length} {shown.length === 1 ? 'item' : 'items'}
          </span>
        ) : null}
      </div>

      {isLoading ? (
        <div className={styles.skeletons} aria-busy='true'>
          {Array.from({ length: ASIDE_LIMIT }).map((_, index) => (
            <ArticleProductRowSkeleton key={index} />
          ))}
        </div>
      ) : (
        <div className={styles.list}>
          {shown.map((product) => (
            <ArticleProductRow key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* The count is not final until every product has loaded. */}
      {isLoading ? null : sectionCount > 0 ? (
        <a href='#article-products' className={styles.link}>
          View all {sectionCount} items below ↓
        </a>
      ) : (
        <Link to={catalogHref} className={styles.link}>
          Browse all {catalogLabel} →
        </Link>
      )}
    </aside>
  );
};

export { ArticleProductsAside };
