import type { ArticleCategory } from '@/features/discover/model/types';

import styles from './CategoryLabel.module.css';

const CATEGORY_CLASS: Record<ArticleCategory, string> = {
  'Menu ideas': styles.menuIdeas,
  'Zero-proof': styles.zeroProof,
  'Barware guide': styles.barware,
};

interface CategoryLabelProps {
  category: ArticleCategory;
  /** Prefix shown before the category, e.g. "Featured". */
  prefix?: string;
  uppercase?: boolean;
}

// One colour per category everywhere: cards, featured block, article header.
const CategoryLabel = ({ category, prefix, uppercase }: CategoryLabelProps) => (
  <span
    className={`${styles.label} ${CATEGORY_CLASS[category]} ${
      uppercase ? styles.uppercase : ''
    }`}
  >
    {prefix ? `${prefix} · ${category}` : category}
  </span>
);

export { CategoryLabel };
