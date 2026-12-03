import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import { prodSiteUrl } from '../../config';
import { useDemoStatus } from '../../hooks/useDemoStatus';
import { demoCopy } from '../../model/demoCopy';
import { formatTimeLeft, isLowTime } from '../../model/formatTimeLeft';
import { DemoIcon } from '../DemoIcon/DemoIcon';
import { DemoMenu } from '../DemoMenu/DemoMenu';

import styles from './DemoBanner.module.css';

// The strip above the header: tells every visitor that this is a demo, and a
// signed-in visitor also the role, the time left and the demo menu.
const DemoBanner = () => {
  const { isDemoUser, role, msLeft } = useDemoStatus();
  const timeLeft = msLeft === null ? null : formatTimeLeft(msLeft);
  const isLow = msLeft !== null && isLowTime(msLeft);
  const ref = useRef<HTMLDivElement>(null);

  // The banner sticks to the top, so the header and the other sticky blocks of
  // the page must stick below it: its height goes into a CSS variable.
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const root = document.documentElement;
    const update = () =>
      root.style.setProperty('--demo-banner-height', `${node.offsetHeight}px`);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(node);

    return () => {
      observer.disconnect();
      root.style.removeProperty('--demo-banner-height');
    };
  }, []);

  return (
    <div ref={ref} className={styles.banner} role='status'>
      <div className={styles.inner}>
        <p className={styles.notice}>
          <Link to='/demo' className={styles.label}>
            <span className={styles.wide}>{demoCopy.banner.title}</span>
            <span className={styles.narrow}>DEMO</span>
          </Link>
          <span className={`${styles.separator} ${styles.wide}`}>·</span>
          <span className={styles.wide}>{demoCopy.banner.notice}</span>
        </p>

        <div className={styles.links}>
          {isDemoUser && role ? (
            <div className={styles.session}>
              <span className={styles.wide}>
                {demoCopy.banner.exploringAs(role)}
              </span>
              {/* The time left lives in the menu; the banner only warns. */}
              {timeLeft && isLow ? (
                <span className={styles.timeLow}>
                  {demoCopy.banner.endsIn(timeLeft)}
                </span>
              ) : null}
              <DemoMenu role={role} />
            </div>
          ) : (
            <Link to='/demo' className={styles.tryLink}>
              {demoCopy.banner.tryDemo}
            </Link>
          )}
          {prodSiteUrl ? (
            <a
              href={prodSiteUrl}
              className={`${styles.platform} ${styles.wide}`}
              rel='noopener noreferrer'
            >
              {demoCopy.banner.platform}
              <DemoIcon name='external' size={15} />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default DemoBanner;
