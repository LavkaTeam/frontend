import { useSearchParams } from 'react-router-dom';

import { HeaderMenu } from '@/components/HeaderMenu';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

import {
  ARTICLE_CATEGORIES,
  ArticleCard,
  FeaturedArticle,
  filterArticles,
  getCategoryBySlug,
  sortedArticles,
} from '@/features/discover';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

import styles from './Discover.module.css';

const INTRO =
  'Practical buying notes, menu ideas, and barware guides written for hospitality buyers and beverage managers.';

const Discover = () => {
  useDocumentMeta('Discover | B2bar', INTRO);

  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = getCategoryBySlug(searchParams.get('category'));

  const visible = filterArticles(sortedArticles, activeCategory);
  // The featured card (the newest article) is only on "All".
  const featured = activeCategory ? undefined : sortedArticles[0];

  const selectCategory = (slug?: string) => {
    setSearchParams(slug ? { category: slug } : {}, { replace: true });
  };

  return (
    <>
      <HeaderMenu />
      <div className='container'>
        <div className={styles.page}>
          <header className={styles.header}>
            <Breadcrumbs
              items={[{ label: 'Home', to: '/' }, { label: 'Discover' }]}
            />
            <div className={styles.headerRow}>
              <div className={styles.headerText}>
                <h1 className={styles.h1}>Discover</h1>
                <p className={styles.intro}>{INTRO}</p>
              </div>
              <div
                className={styles.chips}
                role='group'
                aria-label='Filter articles by category'
              >
                <button
                  type='button'
                  className={`${styles.chip} ${!activeCategory ? styles.chipActive : ''}`}
                  aria-pressed={!activeCategory}
                  onClick={() => selectCategory()}
                >
                  All ({sortedArticles.length})
                </button>
                {ARTICLE_CATEGORIES.map((category) => (
                  <button
                    key={category.slug}
                    type='button'
                    className={`${styles.chip} ${
                      activeCategory === category.value ? styles.chipActive : ''
                    }`}
                    aria-pressed={activeCategory === category.value}
                    onClick={() => selectCategory(category.slug)}
                  >
                    {category.value}
                  </button>
                ))}
              </div>
            </div>
          </header>

          {/* The key restarts the fade-in when the filter changes. */}
          <div key={activeCategory ?? 'all'} className={styles.content}>
            {featured ? <FeaturedArticle article={featured} /> : null}

            <section aria-labelledby='all-articles'>
              <h2 id='all-articles' className={styles.h2}>
                {activeCategory ?? 'All articles'}
              </h2>
              <div className={styles.grid}>
                {visible.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default Discover;
