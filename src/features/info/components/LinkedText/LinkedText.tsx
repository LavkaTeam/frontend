import { Link } from 'react-router-dom';

import { splitLinks } from '../../model/infoUtils';
import styles from './LinkedText.module.css';

interface LinkedTextProps {
  text: string;
}

const LinkedText = ({ text }: LinkedTextProps) => (
  <>
    {splitLinks(text).map(({ text: part, href }, index) => {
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
