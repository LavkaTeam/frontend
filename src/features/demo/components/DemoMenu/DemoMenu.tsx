import { useRef, useState } from 'react';

import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';

import { prodSiteUrl } from '../../config';
import { useDemoSession } from '../../hooks/useDemoSession';
import { useDemoStatus } from '../../hooks/useDemoStatus';
import { usePresence } from '../../hooks/usePresence';
import { demoCopy } from '../../model/demoCopy';
import { formatTimeLeft } from '../../model/formatTimeLeft';
import type { DemoRole } from '../../types';
import { DemoIcon } from '../DemoIcon/DemoIcon';
import { DemoGuide } from '../DemoGuide/DemoGuide';

import styles from './DemoMenu.module.css';

interface DemoMenuProps {
  role: DemoRole;
}

const otherRole = (role: DemoRole): DemoRole =>
  role === 'BUYER' ? 'SELLER' : 'BUYER';

// Menu of the banner: switch the role, reset the sandbox, leave the demo, and
// the list of things worth trying.
const DemoMenu = ({ role }: DemoMenuProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isConfirmingReset, setIsConfirmingReset] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const session = useDemoSession();
  const { msLeft } = useDemoStatus();
  const { isMounted, isShown } = usePresence(isOpen, 200);
  const timeLeft = msLeft === null ? null : formatTimeLeft(msLeft);

  useOnClickOutside(rootRef, () => setIsOpen(false));

  const close = () => setIsOpen(false);

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        type='button'
        className={styles.trigger}
        aria-haspopup='menu'
        aria-expanded={isOpen}
        aria-busy={session.isBusy}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') close();
        }}
      >
        {demoCopy.banner.menu}
        <DemoIcon name='chevronDown' size={16} className={styles.caret} />
      </button>

      {isMounted ? (
        <div
          className={`${styles.menu} ${isShown ? styles.shown : ''}`}
          role='menu'
        >
          <button
            type='button'
            role='menuitem'
            className={styles.item}
            disabled={session.isBusy}
            onClick={() => {
              close();
              session.switchRole();
            }}
          >
            {demoCopy.menu.switchTo(otherRole(role))}
          </button>
          <button
            type='button'
            role='menuitem'
            className={styles.item}
            disabled={session.isBusy || session.cooldownSeconds > 0}
            onClick={() => {
              close();
              setIsConfirmingReset(true);
            }}
          >
            {session.cooldownSeconds > 0
              ? demoCopy.cta.retryIn(session.cooldownSeconds)
              : demoCopy.menu.reset}
          </button>
          <button
            type='button'
            role='menuitem'
            className={styles.item}
            onClick={() => {
              close();
              setIsGuideOpen(true);
            }}
          >
            {demoCopy.banner.thingsToTry}
          </button>
          {prodSiteUrl ? (
            <a
              role='menuitem'
              className={`${styles.item} ${styles.link}`}
              href={prodSiteUrl}
              rel='noopener noreferrer'
            >
              {demoCopy.banner.platform}
            </a>
          ) : null}
          <button
            type='button'
            role='menuitem'
            className={`${styles.item} ${styles.exit}`}
            disabled={session.isBusy}
            onClick={() => {
              close();
              session.exit();
            }}
          >
            {demoCopy.menu.exit}
          </button>
          <div className={styles.current}>
            <p>{demoCopy.menu.currentView(role)}</p>
            {timeLeft ? <p>{demoCopy.menu.timeLeft(timeLeft)}</p> : null}
          </div>
        </div>
      ) : null}

      <ConfirmModal
        isOpen={isConfirmingReset}
        title={demoCopy.reset.title}
        message={demoCopy.reset.message}
        confirmText={demoCopy.reset.confirm}
        variant='warning'
        onCancel={() => setIsConfirmingReset(false)}
        onConfirm={() => {
          setIsConfirmingReset(false);
          session.reset(role);
        }}
      />

      <DemoGuide
        role={role}
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onSwitch={() => session.switchRole()}
        isBusy={session.isBusy}
      />
    </div>
  );
};

export { DemoMenu };
