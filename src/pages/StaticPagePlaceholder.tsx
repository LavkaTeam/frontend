import { useDocumentMeta } from '@/hooks/useDocumentMeta';

import styles from './StaticPagePlaceholder.module.css';

interface StaticPagePlaceholderProps {
  title: string;
}

// Temporary page: only the title, no text, until the design and copy arrive.
const StaticPagePlaceholder = ({ title }: StaticPagePlaceholderProps) => {
  useDocumentMeta(`${title} | B2bar`, `${title} on B2bar.`);

  return (
    <div className='container'>
      <h1 className={styles.title}>{title}</h1>
    </div>
  );
};

export { StaticPagePlaceholder };
