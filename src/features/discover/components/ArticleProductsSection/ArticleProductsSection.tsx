import { CardProduct, CardProductSkeleton } from '@/components/CardProduct';
import { CardSection } from '@/components/CardSection';
import { HeadingH3 } from '@/components/ui/HeadingH3';
import { Space } from '@/components/ui/Space';
import type { Product } from '@/types/productCard';

import styles from './ArticleProductsSection.module.css';

interface ArticleProductsSectionProps {
  products: Product[];
  isLoading: boolean;
  skuCount: number;
}

// The same block as "Related products" on the product page: the shared
// heading plus the card slider (a plain grid up to four cards).
const ArticleProductsSection = ({
  products,
  isLoading,
  skuCount,
}: ArticleProductsSectionProps) => {
  if (!isLoading && products.length === 0) return null;

  return (
    <section
      id='article-products'
      className={styles.section}
      aria-label='Shop the products in this guide'
    >
      <HeadingH3>Shop the products in this guide</HeadingH3>
      <Space height='32px' />
      {isLoading ? (
        <div className={styles.skeletons} aria-busy='true'>
          {Array.from({ length: Math.min(skuCount, 4) }).map((_, index) => (
            <CardProductSkeleton key={index} />
          ))}
        </div>
      ) : (
        <CardSection
          cards={products}
          CardComponent={CardProduct}
          withSlider={products.length > 4}
          noPaddings
          noBottomMargin
        />
      )}
    </section>
  );
};

export { ArticleProductsSection };
