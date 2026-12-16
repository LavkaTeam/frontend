import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import styles from './InfoContents.module.css';

interface InfoContentsProps {
  items: { id: string; label: string }[];
  activeId: string;
  onSelect: (id: string) => void;
}

// "Contents" of a document page: a sticky list on desktop, a collapsible
// block above the text on narrow screens.
const InfoContents = ({ items, activeId, onSelect }: InfoContentsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const contents = useRef<HTMLElement>(null);

  // A long list scrolls on its own: keep the current entry in sight without
  // moving the page.
  useEffect(() => {
    const box = contents.current;
    const current = box?.querySelector('[aria-current]');
    if (!box || !current) return;
    const outer = box.getBoundingClientRect();
    const inner = current.getBoundingClientRect();
    if (inner.top < outer.top) box.scrollTop -= outer.top - inner.top;
    else if (inner.bottom > outer.bottom) {
      box.scrollTop += inner.bottom - outer.bottom;
    }
  }, [activeId]);

  return (
    <nav ref={contents} className={styles.contents} aria-label='Contents'>
      <p className={styles.title}>Contents</p>
      <button
        type='button'
        className={styles.toggle}
        aria-expanded={isOpen}
        aria-controls='contents-list'
        onClick={() => setIsOpen((open) => !open)}
      >
        Contents
        <span aria-hidden='true'>{isOpen ? '−' : '+'}</span>
      </button>
      <ul
        id='contents-list'
        className={`${styles.list} ${isOpen ? styles.listOpen : ''}`.trim()}
      >
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={styles.link}
              aria-current={item.id === activeId ? 'location' : undefined}
              onClick={(event) => {
                event.preventDefault();
                // Collapse first: it moves the text the page scrolls to.
                flushSync(() => setIsOpen(false));
                onSelect(item.id);
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export { InfoContents };
