import { Link } from 'react-router-dom';

import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import buttonStyles from '@/components/ui/Button/Button.module.css';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

import { useSectionNav } from '../../hooks/useSectionNav';
import { toAnchorId } from '../../model/infoUtils';
import type { DocumentPageData } from '../../model/types';
import { InfoContents } from '../InfoContents';
import { LinkedText } from '../LinkedText';
import styles from './DocumentPage.module.css';

// The "document" template: header card, contents on the left, text on the
// right. Used by the seller guide, seller rules, privacy policy and terms.
const DocumentPage = ({ page }: { page: DocumentPageData }) => {
  useDocumentMeta(page.seo.title, page.seo.description);

  const contents = page.sections.map((section) => ({
    id: toAnchorId(section.h2),
    label: section.h2,
  }));
  const { activeId, goTo } = useSectionNav(contents.map((item) => item.id));

  return (
    <div className='container'>
      <div className={styles.page}>
        <Breadcrumbs
          items={[{ label: 'Home', to: '/' }, { label: page.title }]}
        />

        <header className={styles.header}>
          {page.updatedAt ? (
            <p className={styles.updated}>Last updated: {page.updatedAt}</p>
          ) : null}
          <h1 className={styles.h1}>{page.title}</h1>
          <p className={styles.lead}>{page.lead}</p>
          {page.cta?.length ? (
            <div className={styles.actions}>
              {page.cta.map((action, index) => (
                <Link
                  key={action.href}
                  to={action.href}
                  className={`${index ? buttonStyles.buttonSecondary : buttonStyles.button} ${styles.action}`}
                >
                  {action.label}
                  {index ? null : <span aria-hidden='true'>→</span>}
                </Link>
              ))}
            </div>
          ) : null}
        </header>

        <div className={styles.columns}>
          <InfoContents items={contents} activeId={activeId} onSelect={goTo} />

          <article className={styles.body}>
            {page.sections.map((section, index) => (
              <section
                key={section.h2}
                id={contents[index].id}
                tabIndex={-1}
                className={styles.section}
              >
                <h2 className={styles.h2}>{section.h2}</h2>
                {section.paragraphs?.map((text) => (
                  <p key={text}>
                    <LinkedText text={text} />
                  </p>
                ))}
                {section.steps ? (
                  <ol className={styles.steps}>
                    {section.steps.map((text) => (
                      <li key={text}>
                        <LinkedText text={text} />
                      </li>
                    ))}
                  </ol>
                ) : null}
                {section.list ? (
                  <ul className={styles.list}>
                    {section.list.map((text) => (
                      <li key={text}>
                        <LinkedText text={text} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>
        </div>
      </div>
    </div>
  );
};

export { DocumentPage };
