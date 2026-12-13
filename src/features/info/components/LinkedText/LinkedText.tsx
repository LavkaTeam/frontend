import { Link } from 'react-router-dom';

import { splitLinks } from '../../model/infoUtils';
import styles from './LinkedText.module.css';

interface LinkedTextProps {
  text: string;
  /** Path of the page showing the text. */
  currentPath: string;
}

const LinkedText = ({ text, currentPath }: LinkedTextProps) => (
  <>
    {splitLinks(text, currentPath).map(({ text: part, href }, index) => {
      if (!href) return part;
      return href.startsWith('mailto:') ? (
        <a key={index} href={href} className={styles.link}>
          {part}
        </a>
      ) : (
        <Link key={index} to={href} className={styles.link}>
          {part}
        </Link>
      );
    })}
  </>
);

export { LinkedText };
