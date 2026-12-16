import { Link } from 'react-router-dom';

import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SUPPORT_EMAIL } from '@/config/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

import { FeedbackCard } from '../FeedbackCard/FeedbackCard';
import styles from './SupportPage.module.css';

const QUICK_LINKS = [
  {
    to: '/faq',
    title: 'FAQ',
    text: 'Quick answers about buying, selling and your account.',
  },
  {
    to: '/become-a-seller',
    title: 'Become a Seller',
    text: 'How to open a supplier account and start selling.',
  },
  {
    to: '/seller-rules',
    title: 'Seller Rules',
    text: 'What we expect from every supplier.',
  },
];

const SupportPage = () => {
  useDocumentMeta(
    'Support Center | B2bar',
    'Send us a question or report a problem with B2bar.',
  );

  return (
    <div className='container'>
      <div className={styles.page}>
        <header className={styles.header}>
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'Support Center' }]}
          />
          <h1 className={styles.h1}>Support Center</h1>
          <p className={styles.lead}>
            Ask a question or tell us what went wrong.
          </p>
          <p className={styles.notice} role='note'>
            B2bar is a portfolio demo project. Messages reach the developer, not
            a support team.
          </p>
        </header>

        <ul className={styles.links}>
          {QUICK_LINKS.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className={styles.link}>
                <span className={styles.linkTitle}>{link.title}</span>
                <span className={styles.linkText}>{link.text}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.columns}>
          <FeedbackCard />
          <aside className={styles.other}>
            <h2 className={styles.otherTitle}>Other ways</h2>
            <p>
              Write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            </p>
            <p>
              Or check the <Link to='/faq'>FAQ</Link>
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
};

export { SupportPage };
