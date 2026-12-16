import { Link } from 'react-router-dom';

import type { Article } from '@/features/discover/model/types';
import {
  formatArticleDateLong,
  formatReadTime,
} from '@/features/discover/model/articleUtils';

import { CategoryLabel } from '../CategoryLabel';
import styles from './ArticleContent.module.css';

interface ArticleContentProps {
  article: Article;
  /** The products aside; rendered next to the body on desktop. */
  aside?: React.ReactNode;
}

// Header, key takeaways and the body of an article. Everything comes from the
// article data; the aside is passed in because it needs live products.
const ArticleContent = ({ article, aside }: ArticleContentProps) => (
  <>
    <header className={styles.hero}>
      <div className={styles.heroText}>
        <div className={styles.meta}>
          <CategoryLabel category={article.category} uppercase />
          <span className={styles.muted} aria-hidden='true'>
            ·
          </span>
          <span className={styles.muted}>
            {formatArticleDateLong(article.publishedAt)} ·{' '}
            {formatReadTime(article.readMinutes)}
          </span>
        </div>
        <h1 className={styles.h1}>{article.title}</h1>
        <p className={styles.standfirst}>{article.standfirst}</p>
      </div>
      <img
        src={article.hero.src}
        alt={article.hero.alt}
        width={1376}
        height={768}
        className={styles.heroImage}
      />
    </header>

    <div className={styles.columns}>
      <div className={styles.main}>
        <section className={styles.takeaways} aria-labelledby='takeaways'>
          <div className={styles.takeawaysHead}>
            <h2 id='takeaways' className={styles.takeawaysTitle}>
              Key takeaways for buyers
            </h2>
            <span className={styles.muted}>Summary</span>
          </div>
          <dl>
            {article.takeaways.map((item) => (
              <div key={item.title} className={styles.takeaway}>
                <dt>{item.title}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className={styles.body}>
          {article.sections.map((section) => (
            <section key={section.h2} className={styles.block}>
              <h2 className={styles.h2}>{section.h2}</h2>
              {section.paragraphs.map((text, index) => (
                <p key={`${index}-${text.slice(0, 24)}`}>{text}</p>
              ))}
            </section>
          ))}

          <section className={styles.block}>
            <h2 className={styles.h2}>{article.servesHeading}</h2>
            <p>{article.servesIntro}</p>
            <ul className={styles.serves}>
              {article.serves.map((serve) => (
                <li key={serve.name} className={styles.serve}>
                  <div>
                    <h3 className={styles.serveName}>{serve.name}</h3>
                    <p className={styles.serveText}>{serve.text}</p>
                  </div>
                  <div className={styles.serveGlass}>
                    <span>{serve.glass}</span>
                    <span className={styles.cost}>
                      Cost about {serve.costPerServe}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.block}>
            <h2 className={styles.h2}>{article.notes.h2}</h2>
            {article.notes.paragraphs.map((text, index) => (
              <p key={`${index}-${text.slice(0, 24)}`}>{text}</p>
            ))}
          </section>

          <aside className={styles.callout}>
            <h3 className={styles.calloutTitle}>{article.callout.title}</h3>
            <p>{article.callout.text}</p>
            <Link to={article.callout.href} className={styles.calloutButton}>
              {article.callout.button} <span aria-hidden='true'>→</span>
            </Link>
          </aside>

          <p className={styles.disclaimer}>{article.disclaimer}</p>
        </div>
      </div>

      {aside ? <div className={styles.aside}>{aside}</div> : null}
    </div>
  </>
);

export { ArticleContent };
