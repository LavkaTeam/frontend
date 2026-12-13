import { Link } from 'react-router-dom';

import type { Article } from '@/features/discover/model/types';

import { ArticleCard } from '../ArticleCard';
import styles from './ReadNext.module.css';

const ReadNext = ({ articles }: { articles: Article[] }) => {
  if (articles.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby='read-next'>
      <div className={styles.header}>
        <h2 id='read-next' className={styles.heading}>
          Read next
        </h2>
        <Link to='/discover' className={styles.link}>
          View articles <span aria-hidden='true'>→</span>
        </Link>
      </div>
      <div className={styles.grid}>
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} variant='compact' />
        ))}
      </div>
    </section>
  );
};

export { ReadNext };
