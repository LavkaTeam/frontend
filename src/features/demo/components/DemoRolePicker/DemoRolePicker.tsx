import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import { extractErrorMessage } from '@/utils/error';

import { useDemoSession } from '../../hooks/useDemoSession';
import { demoCopy } from '../../model/demoCopy';
import type { DemoRole } from '../../types';
import { DemoIcon } from '../DemoIcon/DemoIcon';

import { DemoPreview } from './DemoPreview';
import styles from './DemoRolePicker.module.css';

interface DemoRolePickerProps {
  // Where to go after the sandbox is ready; the account by default.
  from?: string;
}

const ROLES: DemoRole[] = ['BUYER', 'SELLER'];

// The entrance block of /demo: a role switch on the left, a sketch of that
// role's screen on the right, and one button that creates the sandbox.
const DemoRolePicker = ({ from }: DemoRolePickerProps) => {
  const [role, setRole] = useState<DemoRole>('BUYER');
  const session = useDemoSession();
  const isWaiting = session.cooldownSeconds > 0;
  const content = demoCopy.roles[role];
  const isCreating = session.creatingRole === role;

  const status = session.isSlow
    ? demoCopy.cta.waking
    : session.isCreating
      ? demoCopy.cta.preparing
      : '';

  const buttonLabel = isCreating
    ? demoCopy.cta.preparing
    : isWaiting
      ? demoCopy.cta.retryIn(session.cooldownSeconds)
      : demoCopy.cta.explore(role);

  return (
    <div className={styles.picker}>
      <div className={styles.controls}>
        <div className={styles.switchBlock}>
          <span id='demo-role-label' className={styles.label}>
            {demoCopy.landing.chooseRole}
          </span>
          <div
            className={styles.switch}
            role='group'
            aria-labelledby='demo-role-label'
          >
            {ROLES.map((item) => (
              <button
                key={item}
                type='button'
                aria-pressed={item === role}
                className={`${styles.option} ${item === role ? styles.active : ''}`}
                onClick={() => setRole(item)}
              >
                {demoCopy.roles[item].title}
              </button>
            ))}
          </div>
          <p className={styles.tagline}>{content.tagline}</p>
        </div>

        <ul key={role} className={styles.features}>
          {content.features.map((feature) => (
            <li key={feature.text} className={styles.feature}>
              <span className={styles.featureIcon}>
                <DemoIcon name={feature.icon} size={24} />
              </span>
              {feature.text}
            </li>
          ))}
        </ul>

        <div className={styles.action}>
          <Button
            type='button'
            className={styles.button}
            isLoading={isCreating}
            disabled={session.isBusy || isWaiting}
            aria-busy={isCreating}
            onClick={() => session.createSession(role, from)}
          >
            {buttonLabel}
            {isCreating || isWaiting ? null : (
              <DemoIcon name='arrowRight' size={18} />
            )}
          </Button>
          <p className={styles.status} role='status' aria-live='polite'>
            {status}
          </p>
          {session.error && !session.isBusy ? (
            <p className={styles.error} role='alert'>
              {extractErrorMessage(session.error, demoCopy.errors.generic)}
            </p>
          ) : null}
        </div>
      </div>

      <div className={styles.preview}>
        <DemoPreview role={role} />
      </div>
    </div>
  );
};

export { DemoRolePicker };
