import { LinkedText } from '../LinkedText';
import type { FaqGroup } from '../../model/types';
import styles from './FaqAccordion.module.css';

interface FaqAccordionProps {
  group: FaqGroup;
  /** Prefix of the element ids, unique per group. */
  id: string;
  openItem: number | null;
  onToggle: (item: number) => void;
  currentPath: string;
}

const FaqAccordion = ({
  group,
  id,
  openItem,
  onToggle,
  currentPath,
}: FaqAccordionProps) => (
  <div className={styles.card}>
    {group.items.map((item, index) => {
      const isOpen = openItem === index;
      const buttonId = `${id}-q${index}`;
      const panelId = `${id}-a${index}`;

      return (
        <div key={item.q} className={styles.item}>
          <h3>
            <button
              type='button'
              id={buttonId}
              className={styles.question}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => onToggle(index)}
            >
              {item.q}
              <span className={styles.icon} aria-hidden='true' />
            </button>
          </h3>
          <div
            id={panelId}
            role='region'
            aria-labelledby={buttonId}
            className={`${styles.panel} ${isOpen ? styles.panelOpen : ''}`.trim()}
          >
            <div className={styles.answer}>
              <p>
                <LinkedText text={item.a} currentPath={currentPath} />
              </p>
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

export { FaqAccordion };
