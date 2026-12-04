import { Tooltip } from '@/components/ui/Tooltip';

import { demoCopy } from '../../model/demoCopy';
import { DemoIcon } from '../DemoIcon/DemoIcon';

import styles from './DemoHint.module.css';

// Instead of "Edit password": the backend answers 403 DEMO_READ_ONLY to it.
// The reason is in a tooltip on an icon as tall as the input next to it.
const DemoPasswordHint = () => (
  <Tooltip content={demoCopy.hints.password}>
    <span
      className={styles.tip}
      role='img'
      aria-label={demoCopy.hints.password}
    >
      <DemoIcon name='info' size={22} />
    </span>
  </Tooltip>
);

export default DemoPasswordHint;
