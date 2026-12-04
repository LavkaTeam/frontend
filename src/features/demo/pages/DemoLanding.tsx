import { useLocation } from 'react-router-dom';

import { Button } from '@/components/ui/Button';
import { useIsAuthenticated } from '@/hooks/useIsAuthenticated';
import { useUser } from '@/hooks/useUser';
import { useNavigate } from 'react-router-dom';

import { DemoIcon } from '../components/DemoIcon/DemoIcon';
import { DemoReveal } from '../components/DemoReveal/DemoReveal';
import { DemoExplore } from '../components/DemoExplore/DemoExplore';
import { DemoOrderFlow } from '../components/DemoOrderFlow/DemoOrderFlow';
import { DemoRolePicker } from '../components/DemoRolePicker/DemoRolePicker';
import { useDemoSession, DEMO_HOME_ROUTE } from '../hooks/useDemoSession';
import { useDemoTtlHours } from '../hooks/useDemoInfo';
import { demoCopy } from '../model/demoCopy';
import type { DemoRole } from '../types';

import styles from './DemoLanding.module.css';

// /demo: the entrance of the demo deployment.
const DemoLanding = () => {
  const navigate = useNavigate();
  const location = useLocation();
  // A protected page that sent the visitor here is where they return to.
  const from = (location.state as { from?: string } | null)?.from;
  const isAuthenticated = useIsAuthenticated();
  const { data: user } = useUser();
  const ttlHours = useDemoTtlHours();
  const session = useDemoSession();
  const isInSandbox = isAuthenticated && Boolean(user?.demo);

  const sandbox = demoCopy.landing.sandbox;
  const facts = [
    { ...sandbox.private, icon: 'shield' as const },
    { ...sandbox.reset, icon: 'refresh' as const },
    { ...sandbox.deleted(ttlHours), icon: 'clock' as const },
  ];

  return (
    <div className='container'>
      <section className={styles.page}>
        <header className={styles.hero}>
          <h1 className={styles.title}>{demoCopy.landing.title}</h1>
          <p className={styles.subtitle}>{demoCopy.landing.subtitle}</p>
        </header>

        {isInSandbox ? (
          <div className={styles.actions}>
            <Button type='button' onClick={() => navigate(DEMO_HOME_ROUTE)}>
              {demoCopy.landing.continue}
            </Button>
            <Button
              type='button'
              variant='secondary'
              isLoading={session.isResetting}
              disabled={session.isBusy || session.cooldownSeconds > 0}
              onClick={() => session.reset(user?.role as DemoRole)}
            >
              {session.cooldownSeconds > 0
                ? demoCopy.cta.retryIn(session.cooldownSeconds)
                : demoCopy.landing.startFresh}
            </Button>
          </div>
        ) : (
          <DemoRolePicker from={from} />
        )}

        <DemoExplore />

        <DemoReveal>
          <DemoOrderFlow />
        </DemoReveal>

        <ul className={styles.facts}>
          {facts.map((fact, index) => (
            <li key={fact.title}>
              <DemoReveal delay={index * 100} className={styles.factSlot}>
                <article className={styles.fact}>
                  <span className={styles.factIcon}>
                    <DemoIcon name={fact.icon} size={34} />
                  </span>
                  <p className={styles.factTitle}>{fact.title}</p>
                  <p className={styles.factText}>{fact.text}</p>
                </article>
              </DemoReveal>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default DemoLanding;
