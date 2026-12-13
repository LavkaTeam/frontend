import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { useSearchProducts } from '@/hooks/useSearchProducts';
import { useProductsBySku } from '@/hooks/useProductsBySku';
import { DiscoverHomeSection, getArticleBySlug } from '@/features/discover';

import { HeaderMenu } from '../components/HeaderMenu';
import { HeroSection } from '../components/HeroSection';
import { CardSection } from '@/components/CardSection';
import { CardProduct } from '@/components/CardProduct';
import { CardProductSkeleton } from '@/components/CardProduct';
import { Pagination } from '@/components/Pagination';
import { PageSection } from '@/components/PageSection/PageSection';
import { Divider } from '@/components/ui/Divider';
import { Space } from '@/components/ui/Space';
import {
  CardRelatedLead,
  CardRelatedLeadSkeleton,
} from '@/components/CardRelatedLead';

import { isDemoMode } from '@/features/demo/config';

import styles from './Home.module.css';

// Demo deployment only; in production the import is dropped from the bundle.
const DemoHomeCta = isDemoMode
  ? lazy(() => import('@/features/demo/components/DemoHomeCta/DemoHomeCta'))
  : null;

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const RELATED_ARTICLE_SLUG = 'bar-basics-style-in-the-details';
const relatedArticle = getArticleBySlug(RELATED_ARTICLE_SLUG);

const Home = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isTopSelectPageLoading, setIsTopSelectPageLoading] = useState(false);

  const { products: rawBestsellers, isLoading: isBestsellersLoading } =
    useSearchProducts(
      {
        mainCategory: 'BESTSELLERS',
      },
      { skipFilters: true },
    );

  // "Related products" shows the products of the Bar basics article.
  const { products: relatedProducts, isLoading: isRelatedLoading } =
    useProductsBySku(relatedArticle?.products.map((item) => item.sku) ?? []);

  const bestsellers = useMemo(
    () => shuffleArray(rawBestsellers),
    [rawBestsellers],
  );

  const {
    products: topSelectProducts,
    isLoading: isTopSelectLoading,
    isFetching: isTopSelectFetching,
    totalPages,
    isLastPage: isTopSelectLastPage,
  } = useSearchProducts(
    {
      mainCategory: 'TOP_SELECT',
      page: currentPage,
      size: 12,
      sort: ['quantity,desc'],
    },
    { skipFilters: true },
  );

  useEffect(() => {
    if (!isTopSelectPageLoading) return;

    if (!isTopSelectFetching) {
      setIsTopSelectPageLoading(false);
    }
  }, [isTopSelectFetching, isTopSelectPageLoading]);

  const handlePageChange = (newPage: number) => {
    const nextPage = newPage - 1;

    if (nextPage === currentPage) return;

    setIsTopSelectPageLoading(true);
    setCurrentPage(nextPage);

    requestAnimationFrame(() => {
      const section = document.getElementById('top-select-anchor');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const renderSkeletons = (count = 4, hasLead = false) => (
    <div className='container'>
      <div className={hasLead ? styles.skeletonMixed : styles.skeletonGrid}>
        {hasLead && <CardRelatedLeadSkeleton />}
        {Array.from({ length: count }).map((_, index) => (
          <CardProductSkeleton key={index} />
        ))}
      </div>
    </div>
  );

  return (
    <>
      <HeaderMenu />
      <main>
        <HeroSection />

        {DemoHomeCta ? (
          <Suspense fallback={null}>
            <DemoHomeCta />
          </Suspense>
        ) : null}

        <PageSection title='Bestsellers'>
          {isBestsellersLoading ? (
            renderSkeletons(4)
          ) : (
            <CardSection
              cards={bestsellers}
              CardComponent={CardProduct}
              withSlider={bestsellers.length > 4}
            />
          )}
        </PageSection>

        <DiscoverHomeSection />

        {relatedArticle && (isRelatedLoading || relatedProducts.length > 0) ? (
          <PageSection title='Related products'>
            {isRelatedLoading ? (
              renderSkeletons(4, true)
            ) : (
              <CardSection
                cards={relatedProducts}
                CardComponent={CardProduct}
                withSlider={relatedProducts.length > 2}
                leadCard={<CardRelatedLead article={relatedArticle} />}
              />
            )}
          </PageSection>
        ) : null}

        <Divider />
        <Space height='48px' />

        <div id='top-select-anchor' className={styles.scrollAnchor}>
          {isTopSelectLoading ? (
            renderSkeletons(8) // Для сітки Top Select показуємо більше скелетонів
          ) : (
            <>
              <div className={styles.topSelectSection}>
                <CardSection
                  cards={topSelectProducts}
                  CardComponent={CardProduct}
                  noBottomMargin
                  overlayActive={isTopSelectPageLoading}
                />
                {/* Under the grid, above the pagination; last page only. */}
                {isTopSelectLastPage && totalPages > 0 && (
                  <div className={styles.viewAll}>
                    <Link to='/products' className={styles.viewAllLink}>
                      View all products
                      <span aria-hidden='true'>→</span>
                    </Link>
                  </div>
                )}
              </div>

              {totalPages > 0 && (
                <div className={styles.topSelectPagination}>
                  <Pagination
                    currentPage={currentPage + 1}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    disabled={isTopSelectPageLoading}
                  />
                </div>
              )}

              <Space height='80px' />
            </>
          )}
        </div>
      </main>
    </>
  );
};

export default Home;
