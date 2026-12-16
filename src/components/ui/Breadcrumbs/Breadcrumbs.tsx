import { Link } from 'react-router-dom';

import styles from './Breadcrumbs.module.css';

interface BreadcrumbItem {
  label: string;
  /** Omit for the current page (the last item). */
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumbs = ({ items, className }: BreadcrumbsProps) => (
  <nav
    aria-label='Breadcrumb'
    className={`${styles.breadcrumbs} ${className ?? ''}`.trim()}
  >
    {items.map((item, index) => (
      <span key={`${item.label}-${index}`} className={styles.item}>
        {index > 0 ? (
          <span className={styles.separator} aria-hidden='true'>
            &gt;
          </span>
        ) : null}
        {item.to ? (
          <Link to={item.to} className={styles.link}>
            {item.label}
          </Link>
        ) : (
          <span className={styles.current} aria-current='page'>
            {item.label}
          </span>
        )}
      </span>
    ))}
  </nav>
);

export { Breadcrumbs };
export type { BreadcrumbItem };
