import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';

import { getDemoMe } from '../../api';
import { usePresence } from '../../hooks/usePresence';
import { demoCopy } from '../../model/demoCopy';
import type { DemoRole } from '../../types';
import { DemoIcon, type DemoIconName } from '../DemoIcon/DemoIcon';

import styles from './DemoGuide.module.css';

interface DemoGuideProps {
  role: DemoRole;
  isOpen: boolean;
  onClose: () => void;
  // Switches to the other role (the same action as in the demo menu).
  onSwitch: () => void;
  isBusy: boolean;
}

interface GuideItem {
  icon: DemoIconName;
  title: string;
  text: string;
  // Page of the demo where the thing can be tried.
  to?: string;
  action?: 'switch';
}

// Matches the transition in the stylesheet.
const ANIMATION_MS = 300;

// "Things to try": short cards for the current role in a panel on the side.
// Each card leads to the page where it can be tried. Nothing is tracked.
const DemoGuide = ({
  role,
  isOpen,
  onClose,
  onSwitch,
  isBusy,
}: DemoGuideProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  // The panel stays in the page while it slides out.
  const { isMounted, isShown } = usePresence(isOpen, ANIMATION_MS);

  // The buyer is told which supplier is theirs: only orders to it show up on
  // the seller side of the sandbox.
  const { data: me } = useQuery({
    queryKey: ['demo', 'me'],
    queryFn: getDemoMe,
    enabled: isOpen && role === 'BUYER',
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  useEffect(() => {
    if (!isOpen) return undefined;

    closeRef.current?.focus();

    // The page behind the panel must not scroll.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isMounted, onClose]);

  if (!isMounted) return null;

  const items: readonly GuideItem[] = demoCopy.guide[role];

  return (
    <div
      className={`${styles.overlay} ${isShown ? styles.shown : ''}`}
      onClick={onClose}
    >
      <aside
        className={styles.panel}
        role='dialog'
        aria-modal='true'
        aria-labelledby='demo-guide-title'
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <div className={styles.heading}>
            <h2 id='demo-guide-title' className={styles.title}>
              {demoCopy.guide.title}
            </h2>
            <p className={styles.subtitle}>{demoCopy.guide.subtitle}</p>
          </div>
          <button
            ref={closeRef}
            type='button'
            className={styles.close}
            aria-label={demoCopy.guide.close}
            onClick={onClose}
          >
            <DemoIcon name='close' size={20} />
          </button>
        </div>

        <ul className={styles.list}>
          {items.map((item) => {
            const content = (
              <>
                <span className={styles.icon}>
                  <DemoIcon name={item.icon} size={20} />
                </span>
                <span className={styles.text}>
                  <span className={styles.itemTitle}>{item.title}</span>
                  <span className={styles.itemText}>{item.text}</span>
                </span>
                {item.to || item.action ? (
                  <span className={styles.arrow}>
                    <DemoIcon name='arrowRight' size={18} />
                  </span>
                ) : null}
              </>
            );

            return (
              <li key={item.title}>
                {item.to ? (
                  <Link to={item.to} className={styles.item} onClick={onClose}>
                    {content}
                  </Link>
                ) : (
                  <button
                    type='button'
                    className={styles.item}
                    disabled={isBusy}
                    onClick={() => {
                      onClose();
                      onSwitch();
                    }}
                  >
                    {content}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        {role === 'BUYER' && me ? (
          <p className={styles.paired}>
            {demoCopy.guide.paired(me.pairedUser.companyName)}
          </p>
        ) : null}
      </aside>
    </div>
  );
};

export { DemoGuide };
