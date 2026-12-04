import { useEffect, useState } from 'react';

// Keeps an element in the page while it plays its exit transition.
// `isMounted` says whether to render it, `isShown` which side of the
// transition it is on (false = hidden state, true = shown state).
export const usePresence = (isOpen: boolean, durationMs: number) => {
  const [isMounted, setIsMounted] = useState(isOpen);
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      // Two frames: the element must be painted in its hidden state first.
      let second = 0;
      const first = requestAnimationFrame(() => {
        second = requestAnimationFrame(() => setIsShown(true));
      });

      return () => {
        cancelAnimationFrame(first);
        cancelAnimationFrame(second);
      };
    }

    setIsShown(false);
    const timer = window.setTimeout(() => setIsMounted(false), durationMs);

    return () => window.clearTimeout(timer);
  }, [isOpen, durationMs]);

  return { isMounted, isShown };
};
