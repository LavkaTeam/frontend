import { Link } from 'react-router-dom';

import buttonStyles from '@/components/ui/Button/Button.module.css';

import type { Article } from '@/features/discover/model/types';
import {
  formatArticleDateLong,
  formatReadTime,
} from '@/features/discover/model/articleUtils';

import { CategoryLabel } from '../CategoryLabel';
import styles from './FeaturedArticle.module.css';

const FeaturedArticle = ({ article }: { article: Article }) => {
  return (
    <article className={styles.featured}>
      <img
        src={article.hero.src}
        alt={article.hero.alt}
        width={1376}
        height={768}
        className={styles.image}
      />
      <div className={styles.content}>
        <div className={styles.meta}>
          <CategoryLabel
            category={article.category}
            prefix='Featured'
            uppercase
          />
          <span className={styles.muted}>
            {formatArticleDateLong(article.publishedAt)} ·{' '}
            {formatReadTime(article.readMinutes)}
          </span>
        </div>
        <h2 className={styles.title}>{article.title}</h2>
        <p className={styles.standfirst}>{article.standfirst}</p>
        <div className={styles.actions}>
          <div className={styles.button}>
            <Link
              to={`/discover/${article.slug}`}
              className={buttonStyles.button}
            >
              Read full guide →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export { FeaturedArticle };
