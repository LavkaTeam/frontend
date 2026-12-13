import { Link } from 'react-router-dom';

import {
  CategoryLabel,
  formatArticleDateShort,
  formatReadTime,
} from '@/features/discover';
import type { Article } from '@/features/discover';

import styles from './CardRelatedLead.module.css';

interface CardRelatedLeadProps {
  article: Article;
}

// First card of the Home "Related products" slider: a teaser of an article,
// styled like the Discover cards but at the slider's fixed size.
const CardRelatedLead = ({ article }: CardRelatedLeadProps) => {
  return (
    <Link to={`/discover/${article.slug}`} className={styles.leadCard}>
      <div className={styles.imageWrapper}>
        <img
          src={article.hero.src}
          alt={article.hero.alt}
          width={1376}
          height={768}
          loading='lazy'
        />
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          <CategoryLabel category={article.category} />
          <span className={styles.muted}>
            {formatReadTime(article.readMinutes)}
          </span>
        </div>
        <h3 className={styles.title}>{article.title}</h3>
        <p className={styles.description}>{article.standfirst}</p>
        <div className={styles.footer}>
          <span className={styles.muted}>
            {formatArticleDateShort(article.publishedAt)}
          </span>
          <span className={styles.readMore}>Read more →</span>
        </div>
      </div>
    </Link>
  );
};

export { CardRelatedLead };
