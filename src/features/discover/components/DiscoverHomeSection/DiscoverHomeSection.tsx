import { Link } from 'react-router-dom';

import { HeadingH3 } from '@/components/ui/HeadingH3';
import { sortedArticles } from '@/features/discover/model/articleUtils';

import { ArticleCard } from '../ArticleCard';
import styles from './DiscoverHomeSection.module.css';

const HOME_ARTICLES = 3;

const DiscoverHomeSection = () => (
  <section className={styles.section} aria-label='Discover'>
    <div className='container'>
      <div className={styles.header}>
        <HeadingH3>Discover</HeadingH3>
        <Link to='/discover' className={styles.link}>
          View all articles <span aria-hidden='true'>→</span>
        </Link>
      </div>
      <div className={styles.grid}>
        {sortedArticles.slice(0, HOME_ARTICLES).map((article) => (
          <ArticleCard key={article.slug} article={article} variant='compact' />
        ))}
      </div>
    </div>
  </section>
);

export { DiscoverHomeSection };
