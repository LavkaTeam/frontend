import { Link } from 'react-router-dom';

import type { Article } from '@/features/discover/model/types';
import {
  formatArticleDateShort,
  formatReadTime,
} from '@/features/discover/model/articleUtils';

import { CategoryLabel } from '../CategoryLabel';
import styles from './ArticleCard.module.css';

interface ArticleCardProps {
  article: Article;
  /** `index`: 16:9 photo, "Read article". `compact`: Home and Read next. */
  variant?: 'index' | 'compact';
}

const ArticleCard = ({ article, variant = 'index' }: ArticleCardProps) => {
  const isIndex = variant === 'index';

  return (
    <Link
      to={`/discover/${article.slug}`}
      className={`${styles.card} ${isIndex ? styles.index : styles.compact}`}
    >
      <div className={styles.media}>
        <img
          src={article.hero.src}
          alt={article.hero.alt}
          width={1376}
          height={768}
          loading='lazy'
          className={styles.image}
        />
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <CategoryLabel category={article.category} uppercase={isIndex} />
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
          <span className={styles.cta}>
            {isIndex ? 'Read article →' : 'Read more →'}
          </span>
        </div>
      </div>
    </Link>
  );
};

export { ArticleCard };
