import { Skeleton } from '@/components/ui/Skeleton';

import styles from './ArticleProductRow.module.css';

// Same layout as ArticleProductRow: photo, stock line, name, spec, price and
// the cart button, each as its own placeholder.
const ArticleProductRowSkeleton = () => (
  <div className={styles.row} aria-hidden='true'>
    <Skeleton width={80} height={80} />
    <div className={styles.info}>
      <div className={styles.topLine}>
        <Skeleton width={52} height={14} />
        <Skeleton width={72} height={14} />
      </div>
      <Skeleton width='90%' height={18} />
      <Skeleton width='60%' height={14} />
    </div>
    <div className={styles.buy}>
      <div className={styles.priceBlock}>
        <Skeleton width={72} height={24} />
      </div>
      <div className={styles.addButton}>
        <Skeleton width='100%' height={44} radius={8} />
      </div>
    </div>
  </div>
);

export { ArticleProductRowSkeleton };
