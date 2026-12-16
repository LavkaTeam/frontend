import { useState } from 'react';
import { Link } from 'react-router-dom';

import { HeaderMenu } from '@/components/HeaderMenu';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import buttonStyles from '@/components/ui/Button/Button.module.css';
import { SUPPORT_EMAIL } from '@/config/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

import { useSectionNav } from '../../hooks/useSectionNav';
import {
  initialOpenQuestions,
  toAnchorId,
  toggleQuestion,
} from '../../model/infoUtils';
import type { FaqPageData } from '../../model/types';
import { FaqAccordion } from '../FaqAccordion';
import styles from './FaqPage.module.css';

const FaqPage = ({ page }: { page: FaqPageData }) => {
  useDocumentMeta(page.seo.title, page.seo.description);

  const ids = page.groups.map((group) => toAnchorId(group.title));
  const { activeId, goTo } = useSectionNav(ids);
  const [open, setOpen] = useState(() =>
    initialOpenQuestions(page.groups.length),
  );

  return (
    <>
      <HeaderMenu />
      <div className='container'>
        <div className={styles.page}>
          <header className={styles.header}>
            <Breadcrumbs
              items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
            />
            <div className={styles.headerText}>
              <h1 className={styles.h1}>{page.title}</h1>
              <p className={styles.lead}>{page.lead}</p>
            </div>
          </header>

          <div className={styles.columns}>
            <div className={styles.sidebar}>
              <nav className={styles.topics} aria-label='FAQ sections'>
                <p className={styles.topicsTitle}>Topics</p>
                <div className={styles.topicList}>
                  {page.groups.map((group, index) => (
                    <a
                      key={group.title}
                      href={`#${ids[index]}`}
                      className={styles.topic}
                      aria-current={
                        ids[index] === activeId ? 'location' : undefined
                      }
                      onClick={(event) => {
                        event.preventDefault();
                        goTo(ids[index]);
                      }}
                    >
                      {group.title}
                    </a>
                  ))}
                </div>
              </nav>

              <aside className={styles.help}>
                <p className={styles.kicker}>Need help?</p>
                <h2 className={styles.helpTitle}>Contact support</h2>
                <p className={styles.helpText}>
                  Cannot find what you need? Reach our team at{' '}
                  <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
                </p>
                {page.cta?.map((action) => (
                  <Link
                    key={action.href}
                    to={action.href}
                    className={`${buttonStyles.button} ${styles.action}`}
                  >
                    {action.label} <span aria-hidden='true'>→</span>
                  </Link>
                ))}
              </aside>
            </div>

            <div className={styles.groups}>
              {page.groups.map((group, groupIndex) => (
                <section
                  key={group.title}
                  id={ids[groupIndex]}
                  tabIndex={-1}
                  className={styles.group}
                >
                  <h2 className={styles.h2}>{group.title}</h2>
                  <FaqAccordion
                    group={group}
                    id={ids[groupIndex]}
                    openItem={open[groupIndex]}
                    onToggle={(item) =>
                      setOpen((current) =>
                        toggleQuestion(current, groupIndex, item),
                      )
                    }
                  />
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { FaqPage };
