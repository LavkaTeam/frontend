import { useEffect, useRef, useState } from 'react';

import { demoCopy } from '../../model/demoCopy';
import { DemoIcon } from '../DemoIcon/DemoIcon';

import styles from './DemoOrderFlow.module.css';

const STEP_MS = 1800;

// One order, five steps. When the block scrolls into view a highlight walks
// along the path; hovering a step takes over and pauses the walk.
const DemoOrderFlow = () => {
  const { flow } = demoCopy.landing;
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isPaused) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return undefined;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % flow.steps.length);
    }, STEP_MS);

    return () => window.clearInterval(timer);
  }, [isVisible, isPaused, flow.steps.length]);

  return (
    <section
      ref={ref}
      className={`${styles.flow} ${isVisible ? styles.visible : ''}`}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={styles.head}>
        <h2 className={styles.title}>{flow.title}</h2>
        <p className={styles.text}>{flow.text}</p>
      </div>

      <div className={styles.track} data-step={active}>
        <div className={styles.rail} aria-hidden='true'>
          <span className={styles.progress} />
        </div>
        <ol className={styles.steps}>
          {flow.steps.map((step, index) => {
            const state =
              index === active
                ? styles.current
                : index < active
                  ? styles.done
                  : '';

            return (
              <li
                key={step.status}
                className={`${styles.step} ${state}`}
                onMouseEnter={() => {
                  setIsPaused(true);
                  setActive(index);
                }}
              >
                <span className={styles.badge}>
                  <DemoIcon name={step.icon} size={22} />
                </span>
                <span className={styles.status}>{step.status}</span>
                <span className={styles.stepTitle}>{step.title}</span>
                <span className={styles.who}>{step.who}</span>
                <span className={styles.role}>{step.role}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export { DemoOrderFlow };
