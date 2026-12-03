import { demoCopy } from '../../model/demoCopy';
import { DemoIcon } from '../DemoIcon/DemoIcon';
import { DemoReveal } from '../DemoReveal/DemoReveal';

import styles from './DemoExplore.module.css';

// Last year and this year per month, as heights in a 80-unit box.
const REVENUE = [
  [32, 50],
  [27, 42],
  [37, 56],
  [30, 46],
  [42, 64],
  [35, 53],
  [46, 74],
];

type Visual = (typeof demoCopy.landing.explore.items)[number]['visual'];

// Small CSS sketches, one per tile.
const Sketch = ({ visual }: { visual: Visual }) => {
  switch (visual) {
    case 'split':
      return (
        <>
          <div className={styles.line}>
            <b className={styles.tag}>Supplier A</b>
            <span>12 items</span>
          </div>
          <div className={`${styles.line} ${styles.shift1}`}>
            <b className={styles.tag}>Supplier B</b>
            <span>6 items</span>
          </div>
          <div className={`${styles.line} ${styles.shift2}`}>
            <b className={styles.tagAccent}>One checkout</b>
            <span>→ 2 orders</span>
          </div>
        </>
      );
    case 'search':
      return (
        <>
          <div className={styles.searchBox}>
            <DemoIcon name='search' size={15} />
            Irish whiskey
          </div>
          <div className={styles.chips}>
            {['Ireland', '40%+', '$10 – $40', '0.7 L'].map((name) => (
              <span key={name} className={styles.filterChip}>
                {name}
              </span>
            ))}
          </div>
          <span className={styles.caption}>24 products from 6 suppliers</span>
        </>
      );
    case 'table':
      return (
        <div className={styles.sheet}>
          {['Order', 'Supplier', 'Status', 'Items'].map((head) => (
            <b key={head} className={styles.sheetHead}>
              {head}
            </b>
          ))}
          {[
            '#1042',
            'A',
            'New',
            '12',
            '#1039',
            'B',
            'Shipped',
            '6',
            '#1031',
            'C',
            'Done',
            '48',
          ].map((cell, i) => (
            <span key={i} className={styles.cell}>
              {cell}
            </span>
          ))}
        </div>
      );
    case 'status':
      return (
        <div className={styles.chips}>
          {['New', 'Processing', 'Shipped', 'Delivered', 'Completed'].map(
            (name, i) => (
              <span key={name} className={`${styles.chip} ${styles[`s${i}`]}`}>
                {name}
              </span>
            ),
          )}
        </div>
      );
    case 'docs':
      return (
        <>
          {['Purchase order', 'Invoice', 'Delivery note'].map((name) => (
            <div key={name} className={styles.doc}>
              <b className={styles.pdf}>PDF</b>
              {name}
            </div>
          ))}
        </>
      );
    default:
      return (
        <svg
          viewBox='0 0 140 80'
          preserveAspectRatio='none'
          className={styles.revenue}
          aria-hidden='true'
        >
          {REVENUE.map(([previous, current], index) => (
            <g key={index} transform={`translate(${index * 20} 0)`}>
              <rect
                x='0'
                y={80 - previous}
                width='8'
                height={previous}
                rx='4'
                className={styles.previous}
              />
              <rect
                x='9'
                y={80 - current}
                width='8'
                height={current}
                rx='4'
                className={styles.current}
              />
            </g>
          ))}
        </svg>
      );
  }
};

// "What you can try": six tiles, three per role.
const DemoExplore = () => {
  const { explore } = demoCopy.landing;

  return (
    <section className={styles.explore}>
      <h2 className={styles.title}>{explore.title}</h2>
      <div className={styles.grid}>
        {explore.items.map((item, index) => (
          <DemoReveal key={item.title} delay={(index % 3) * 100}>
            <article className={styles.tile}>
              <div className={styles.sketch}>
                <Sketch visual={item.visual} />
              </div>
              <span className={styles.role}>{item.role}</span>
              <h3 className={styles.tileTitle}>{item.title}</h3>
              <p className={styles.tileText}>{item.text}</p>
            </article>
          </DemoReveal>
        ))}
      </div>
    </section>
  );
};

export { DemoExplore };
