import { DemoIcon } from '../DemoIcon/DemoIcon';
import { demoHost } from '../../config';
import { demoCopy } from '../../model/demoCopy';
import type { DemoRole } from '../../types';

import styles from './DemoPreview.module.css';

interface Profile {
  initials: string;
  company: string;
  person: string;
  menu: string[];
  active: string;
  tone: 'buyer' | 'seller';
}

const BUYER: Profile = {
  initials: 'ST',
  company: 'The Gastropub',
  person: 'Kai Hartley',
  menu: [
    'My Profile',
    'My Orders',
    'Favorites',
    'Viewing History',
    'Subscriptions',
  ],
  active: 'My Orders',
  tone: 'buyer',
};

const SELLER: Profile = {
  initials: 'NS',
  company: 'Linwood Imports',
  person: 'Rowan Okafor',
  menu: ['My Profile', 'My Products', 'Orders', 'Finances', 'Analytics'],
  active: 'Analytics',
  tone: 'seller',
};

const ORDERS = [
  {
    id: 'ORD-2026-12-03-12DD',
    date: '03.12.2026',
    total: '$19.20',
    pay: 'Awaiting payment',
    payTone: 'wait',
    status: 'New',
    tone: 'new',
  },
  {
    id: 'ORD-2026-12-03-82C1',
    date: '03.12.2026',
    total: '$547.78',
    pay: 'Awaiting payment',
    payTone: 'wait',
    status: 'New',
    tone: 'new',
  },
  {
    id: 'ORD-2026-12-01-834A',
    date: '01.12.2026',
    total: '$93.97',
    pay: 'Paid',
    payTone: 'paid',
    status: 'Processing',
    tone: 'processing',
  },
  {
    id: 'ORD-2026-11-28-13D6',
    date: '28.11.2026',
    total: '$87.00',
    pay: 'Paid',
    payTone: 'paid',
    status: 'Shipped',
    tone: 'shipped',
  },
  {
    id: 'ORD-2026-11-26-5B20',
    date: '26.11.2026',
    total: '$132.40',
    pay: 'Paid',
    payTone: 'paid',
    status: 'Processing',
    tone: 'processing',
  },
] as const;

const TOTALS = [
  { value: '76', label: 'Total Orders', tone: 'green' },
  { value: '1', label: 'B2B Signups', tone: 'green' },
  { value: '9', label: 'In Progress', tone: 'orange' },
  { value: '109', label: 'Completed', tone: 'green' },
  { value: '7', label: 'B2B Clients', tone: 'orange' },
  { value: '30', label: 'Total Products', tone: 'green' },
] as const;

const CATEGORIES = [
  { name: 'Wine', share: '40.8%', tone: 'c1' },
  { name: 'Beer', share: '25.0%', tone: 'c2' },
  { name: 'Soft Drinks', share: '12.6%', tone: 'c3' },
  { name: 'Strong Drinks', share: '8.4%', tone: 'c4' },
] as const;

const Menu = ({ profile }: { profile: Profile }) => (
  <nav className={styles.menu}>
    <div className={styles.company}>
      <span className={`${styles.avatar} ${styles[profile.tone]}`}>
        {profile.initials}
      </span>
      <span className={styles.companyText}>
        <b>{profile.company}</b>
        <span>{profile.person}</span>
      </span>
    </div>
    {profile.menu.map((name) => (
      <span
        key={name}
        className={
          name === profile.active ? styles.menuActive : styles.menuItem
        }
      >
        {name}
      </span>
    ))}
  </nav>
);

// The "My orders" tab of the buyer's account.
const BuyerScreen = () => (
  <div className={`${styles.screen} ${styles.account}`}>
    <Menu profile={BUYER} />
    <div className={styles.page}>
      <span className={styles.pageTitle}>My orders</span>
      <span className={styles.pageText}>
        List of your orders since registration
      </span>

      <div className={styles.tools}>
        <DemoIcon name='search' size={16} />
        <span className={styles.download}>
          <DemoIcon name='file' size={16} />
          Download report (.xls)
        </span>
      </div>

      <div className={`${styles.row} ${styles.rowHead}`}>
        <span>Order Number</span>
        <span>Date</span>
        <span>Price</span>
        <span>Payment</span>
        <span>Order Status</span>
      </div>
      <div className={styles.table}>
        {ORDERS.map((order) => (
          <div key={order.id} className={styles.row}>
            <span className={styles.orderId}>{order.id}</span>
            <span>{order.date}</span>
            <span>{order.total}</span>
            <span className={`${styles.chip} ${styles[order.payTone]}`}>
              {order.pay}
            </span>
            <span className={`${styles.chip} ${styles[order.tone]}`}>
              {order.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// The "Analytics" tab of the seller's cabinet.
const SellerScreen = () => (
  <div className={`${styles.screen} ${styles.account}`}>
    <Menu profile={SELLER} />
    <div className={styles.page}>
      <span className={styles.pageTitle}>Analytics</span>
      <span className={styles.pageText}>
        Manage your products, orders, and sales details here.
      </span>

      <div className={styles.kpis}>
        <div className={`${styles.kpi} ${styles.kpiRed}`}>
          <span className={styles.kpiLabel}>Sales amount (units)</span>
          <b className={styles.kpiValue}>2.3K</b>
          <span className={styles.kpiDelta}>
            21% <i>vs previous period</i>
          </span>
        </div>
        <div className={`${styles.kpi} ${styles.kpiGreen}`}>
          <span className={styles.kpiLabel}>Orders in dollars</span>
          <b className={styles.kpiValue}>$17,606</b>
          <span className={styles.kpiDelta}>
            21% <i>vs previous period</i>
          </span>
        </div>
        <div className={`${styles.kpi} ${styles.kpiOrange}`}>
          <span className={styles.kpiLabel}>Net Profit</span>
          <b className={styles.kpiValue}>$16,828</b>
          <span className={styles.kpiDelta}>
            21% <i>vs previous period</i>
          </span>
        </div>
      </div>

      <div className={styles.totals}>
        {TOTALS.map((item) => (
          <div
            key={item.label}
            className={`${styles.total} ${styles[`total-${item.tone}`]}`}
          >
            <b>{item.value}</b>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.lower}>
        <div className={styles.categories}>
          <span className={styles.categoriesTitle}>Popular Categories</span>
          <div className={styles.categoriesBody}>
            <span className={styles.donut}>
              <span className={styles.donutHole}>
                <i>WINE</i>
                <b>40.8%</b>
              </span>
            </span>
            <div className={styles.legend}>
              {CATEGORIES.map((category) => (
                <span key={category.name} className={styles.legendRow}>
                  <i className={`${styles.dot} ${styles[category.tone]}`} />
                  {category.name}
                  <b>{category.share}</b>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.side}>
          <div className={styles.average}>
            <span className={styles.kpiLabel}>Average Order Value</span>
            <b>$162</b>
            <span className={styles.kpiLabel}>
              Average revenue per completed order.
            </span>
          </div>
          <div className={styles.stock}>
            <span className={`${styles.total} ${styles['total-green']}`}>
              <b>30</b>
              <span>In Stock</span>
            </span>
            <span className={`${styles.total} ${styles['total-orange']}`}>
              <b>0</b>
              <span>Low Stock</span>
            </span>
            <span className={`${styles.total} ${styles['total-red']}`}>
              <b>0</b>
              <span>Out of Stock</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

interface DemoPreviewProps {
  role: DemoRole;
}

// A static sketch of the real screens (the catalog for a buyer, the orders tab
// of the cabinet for a seller), drawn with markup so there are no screenshots
// to keep up to date.
const DemoPreview = ({ role }: DemoPreviewProps) => (
  <div className={styles.window} aria-hidden='true'>
    <div className={styles.bar}>
      <span className={styles.dots}>
        <i />
        <i />
        <i />
      </span>
      <span className={styles.url}>{demoHost}</span>
      <span className={styles.badge}>{demoCopy.landing.previewBadge}</span>
    </div>
    <div key={role} className={styles.swap}>
      {role === 'BUYER' ? <BuyerScreen /> : <SellerScreen />}
    </div>
  </div>
);

export { DemoPreview };
