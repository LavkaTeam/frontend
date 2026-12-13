import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../Logo';

import { isDemoMode } from '@/features/demo/config';

import styles from './Footer.module.css';

// Demo deployment only; in production the import is dropped from the bundle.
const DemoFooterNote = isDemoMode
  ? lazy(
      () => import('@/features/demo/components/DemoFooterNote/DemoFooterNote'),
    )
  : null;

// Production only, optional: where the demo lives (VITE_DEMO_URL). Empty or
// unset hides the link; the demo build has its own banner and never shows it.
const demoUrl = isDemoMode ? undefined : import.meta.env.VITE_DEMO_URL;

// The landing page hosts "About us"; until it exists the link goes home.
const landingUrl = import.meta.env.VITE_LANDING_URL?.trim();

const SUPPORT_EMAIL = 'support@b2bar.tech';

interface FooterLink {
  label: string;
  to: string;
  /** Address outside the app; used instead of `to` when set. */
  href?: string;
}

const columns: { label: string; links: FooterLink[] }[] = [
  {
    label: 'Company',
    links: [
      { label: 'About us', to: '/', href: landingUrl },
      { label: 'Discover', to: '/discover' },
    ],
  },
  {
    label: 'Sell',
    links: [
      { label: 'How to Become a Seller', to: '/become-a-seller' },
      { label: 'Rules for Sellers', to: '/seller-rules' },
    ],
  },
  {
    label: 'Help',
    links: [
      { label: 'FAQ', to: '/faq' },
      { label: 'Support Center', to: '/support' },
    ],
  },
  {
    label: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms of Use', to: '/terms' },
    ],
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.wrapper}>
      <div className='container'>
        <div className={styles.container}>
          <div className={styles.topSection}>
            <Logo />
            <div className={styles.columns}>
              {columns.map((column) => (
                <nav key={column.label} aria-label={column.label}>
                  <ul className={styles.linkBlock}>
                    {column.links.map((link) => (
                      <li key={link.label}>
                        {link.href ? (
                          <a href={link.href} className={styles.link}>
                            {link.label}
                          </a>
                        ) : (
                          <Link to={link.to} className={styles.link}>
                            {link.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>

          <div className={styles.bottomSection}>
            <div className={styles.demo}>
              {demoUrl ? (
                <a className={styles.demoLink} href={demoUrl}>
                  Try the demo <span aria-hidden='true'>→</span>
                </a>
              ) : null}
            </div>
            <p className={styles.copyright}>© {year} B2bar – B2B Marketplace</p>
            <a className={styles.email} href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
          </div>

          {DemoFooterNote ? (
            <Suspense fallback={null}>
              <DemoFooterNote />
            </Suspense>
          ) : null}
        </div>
      </div>
    </footer>
  );
};

export { Footer };
