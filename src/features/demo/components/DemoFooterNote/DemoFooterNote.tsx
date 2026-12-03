import { prodSiteUrl } from '../../config';
import { demoCopy } from '../../model/demoCopy';
import { DemoIcon } from '../DemoIcon/DemoIcon';

import styles from './DemoFooterNote.module.css';

// Last line of the footer in the demo: what this site is, and the way out.
const DemoFooterNote = () => (
  <p className={styles.bar}>
    {demoCopy.footer.note}
    {prodSiteUrl ? (
      <a href={prodSiteUrl} className={styles.link} rel='noopener noreferrer'>
        {demoCopy.footer.site}
        <DemoIcon name='external' size={16} />
      </a>
    ) : null}
  </p>
);

export default DemoFooterNote;
