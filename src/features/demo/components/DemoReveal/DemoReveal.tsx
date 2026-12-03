import { useEffect, useRef, useState, type ReactNode } from 'react';

import styles from './DemoReveal.module.css';

interface DemoRevealProps {
  children: ReactNode;
  // Stagger for neighbours, in milliseconds.
  delay?: number;
  className?: string;
}

// Fades its content in once when it scrolls into view. Without
// IntersectionObserver, or with reduced motion, it is simply visible.
const DemoReveal = ({
  children,
  delay = 0,
  className = '',
}: DemoRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || isVisible) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${isVisible ? styles.visible : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
};

export { DemoReveal };
