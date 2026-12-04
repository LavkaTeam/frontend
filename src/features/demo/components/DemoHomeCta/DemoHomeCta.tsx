import { Link } from 'react-router-dom';

import { extractErrorMessage } from '@/utils/error';
import { useIsAuthenticated } from '@/hooks/useIsAuthenticated';

import { useDemoSession } from '../../hooks/useDemoSession';
import { demoCopy } from '../../model/demoCopy';
import type { DemoRole } from '../../types';
import { DemoIcon } from '../DemoIcon/DemoIcon';
import { DemoPreview } from '../DemoRolePicker/DemoPreview';

import styles from './DemoHomeCta.module.css';

const ROLES: DemoRole[] = ['BUYER', 'SELLER'];

// Home page, demo only: the way into the sandbox for a visitor who has none.
const DemoHomeCta = () => {
  const isAuthenticated = useIsAuthenticated();
  const session = useDemoSession();

  if (isAuthenticated) return null;

  const isWaiting = session.cooldownSeconds > 0;
  const status = session.isSlow
    ? demoCopy.cta.waking
    : session.isCreating
      ? demoCopy.cta.preparing
      : '';

  const label = (role: DemoRole) => {
    if (session.creatingRole === role) return demoCopy.cta.preparing;
    if (isWaiting) return demoCopy.cta.retryIn(session.cooldownSeconds);

    return demoCopy.cta.explore(role);
  };

  return (
    <section className='container'>
      <div className={styles.banner}>
        <div className={styles.content}>
          <h2 className={styles.title}>{demoCopy.homeCta.title}</h2>
          <p className={styles.text}>{demoCopy.homeCta.text}</p>

          <Link to='/demo' className={styles.more}>
            {demoCopy.homeCta.more}
            <DemoIcon name='arrowRight' size={16} />
          </Link>

          <div className={styles.action}>
            <div className={styles.buttons}>
              {ROLES.map((role, index) => (
                <button
                  key={role}
                  type='button'
                  className={index === 0 ? styles.primary : styles.secondary}
                  disabled={session.isBusy || isWaiting}
                  aria-busy={session.creatingRole === role}
                  onClick={() => session.createSession(role)}
                >
                  {label(role)}
                  {session.creatingRole === role || isWaiting ? null : (
                    <DemoIcon name='arrowRight' size={18} />
                  )}
                </button>
              ))}
            </div>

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
          <div className={styles.scaled}>
            <DemoPreview role='SELLER' />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoHomeCta;
