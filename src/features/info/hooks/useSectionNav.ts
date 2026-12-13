import { useCallback, useEffect, useRef, useState } from 'react';

import { getActiveIndex } from '../model/infoUtils';

// Distance from the top of the window at which a section counts as current:
// the sticky header plus some air (matches scroll-margin-top in the styles).
const OFFSET = 120;

// Any of these means the reader is scrolling on their own again.
const USER_INPUT = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;

const scrollToSection = (id: string) => {
  const target = document.getElementById(id);
  if (!target) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.focus({ preventScroll: true });
  target.scrollIntoView({
    behavior: reduced ? 'auto' : 'smooth',
    block: 'start',
  });
};

// Scroll-spy and in-page navigation for a list of section ids.
const useSectionNav = (ids: string[]) => {
  const [activeId, setActiveId] = useState(ids[0]);
  // Set while a clicked section stays highlighted, even if it sits too low on
  // the page to reach the top.
  const locked = useRef(false);
  const key = ids.join(' ');

  useEffect(() => {
    const sectionIds = key.split(' ');
    const update = () => {
      if (locked.current) return;
      const tops = sectionIds.map(
        (id) => document.getElementById(id)?.getBoundingClientRect().top ?? 0,
      );
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      setActiveId(sectionIds[getActiveIndex(tops, OFFSET, atBottom)]);
    };
    const unlock = () => {
      locked.current = false;
    };

    // A shared link may already point at a section.
    const fromHash = window.location.hash.slice(1);
    if (sectionIds.includes(fromHash)) {
      locked.current = true;
      setActiveId(fromHash);
      scrollToSection(fromHash);
    }

    window.addEventListener('scroll', update, { passive: true });
    USER_INPUT.forEach((name) => window.addEventListener(name, unlock));
    return () => {
      window.removeEventListener('scroll', update);
      USER_INPUT.forEach((name) => window.removeEventListener(name, unlock));
    };
  }, [key]);

  const goTo = useCallback((id: string) => {
    locked.current = true;
    setActiveId(id);
    window.history.replaceState(window.history.state, '', `#${id}`);
    scrollToSection(id);
  }, []);

  return { activeId, goTo };
};

export { useSectionNav };
