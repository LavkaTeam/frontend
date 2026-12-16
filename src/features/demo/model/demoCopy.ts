// Every visible demo text in one place. Tone: short and honest. The mode is
// called the "demo environment" or "sandbox", the card payment of the existing
// feature "demo payment", so the two are not mixed up.
import type { DemoIconName } from '../components/DemoIcon/DemoIcon';
import type { DemoRole } from '../types';

export const roleLabel: Record<DemoRole, string> = {
  BUYER: 'Buyer',
  SELLER: 'Seller',
};

export const demoCopy = {
  banner: {
    title: 'DEMO ENVIRONMENT',
    notice: 'Fictional data · No real orders, payments or emails',
    platform: 'Main platform',
    exploringAs: (role: DemoRole) => `You are exploring as ${roleLabel[role]}`,
    endsIn: (time: string) => `Ends in ${time}`,
    compact: (time: string) => `DEMO · ${time}`,
    menu: 'Menu',
    tryDemo: 'Try the demo',
    thingsToTry: 'Things to try',
  },
  menu: {
    switchTo: (role: DemoRole) => `Switch to ${roleLabel[role]} view`,
    reset: 'Reset my demo',
    exit: 'Exit demo',
    currentView: (role: DemoRole) => `Current view: ${roleLabel[role]}`,
    timeLeft: (time: string) => `Active for ${time}`,
  },
  reset: {
    title: 'Reset your demo?',
    message:
      'All changes you made will be lost and a fresh sandbox will be created.',
    confirm: 'Reset my demo',
    done: 'Demo data reset',
  },
  landing: {
    title: 'Explore the platform with a ready demo account',
    subtitle:
      'This is a demo environment with fictional companies and products. Pick a role and get a test account in one click: no sign-up, no password.',
    chooseRole: 'I want to try it as',
    previewBadge: 'Demo data',
    flow: {
      title: 'Follow one order from cart to completed',
      text: 'Place it as a Buyer, then switch to Seller and move it forward.',
      steps: [
        {
          status: 'New',
          title: 'Order placed',
          who: 'Buyer checks out the cart',
          role: 'Buyer',
          icon: 'cart',
        },
        {
          status: 'Processing',
          title: 'Accepted',
          who: 'Seller confirms stock',
          role: 'Seller',
          icon: 'check',
        },
        {
          status: 'Shipped',
          title: 'On the way',
          who: 'Seller adds tracking',
          role: 'Seller',
          icon: 'truck',
        },
        {
          status: 'Delivered',
          title: 'Received',
          who: 'Buyer gets the goods',
          role: 'Buyer',
          icon: 'box',
        },
        {
          status: 'Completed',
          title: 'Closed',
          who: 'Invoice and documents ready',
          role: 'Seller',
          icon: 'file',
        },
      ] as {
        status: string;
        title: string;
        who: string;
        role: string;
        icon: DemoIconName;
      }[],
    },
    sandbox: {
      private: {
        title: 'Private to you',
        text: 'Nobody else sees what you change.',
      },
      reset: {
        title: 'Reset anytime',
        text: 'Start from fresh data in one click.',
      },
      deleted: (hours: number) => ({
        title: `Gone after ${hours} hours`,
        text: 'Your sandbox is deleted automatically.',
      }),
    },
    explore: {
      title: 'What you can try in five minutes',
      items: [
        {
          role: 'Buyer',
          title: 'One cart, several suppliers',
          text: 'Checkout splits the cart into one order per supplier.',
          visual: 'split',
        },
        {
          role: 'Buyer',
          title: 'Search and filters',
          text: 'Find products by name, country, strength and price.',
          visual: 'search',
        },
        {
          role: 'Buyer',
          title: 'Orders to XLSX',
          text: 'Export your order history for the accountant.',
          visual: 'table',
        },
        {
          role: 'Seller',
          title: 'Order lifecycle',
          text: 'Accept, ship with tracking, mark as delivered.',
          visual: 'status',
        },
        {
          role: 'Seller',
          title: 'Documents in one click',
          text: 'Invoices and delivery notes for every order.',
          visual: 'docs',
        },
        {
          role: 'Seller',
          title: 'Finances and analytics',
          text: 'Payouts, platform fee and sales by month.',
          visual: 'chart',
        },
      ] as {
        role: string;
        title: string;
        text: string;
        visual: 'split' | 'search' | 'table' | 'status' | 'docs' | 'chart';
      }[],
    },
    continue: 'Continue to my account',
    startFresh: 'Start fresh',
  },
  roles: {
    BUYER: {
      title: 'Buyer',
      tagline: 'A bar or restaurant that orders from several suppliers.',
      features: [
        { icon: 'search', text: 'Search the wholesale catalog' },
        { icon: 'cart', text: 'One cart, several suppliers' },
        { icon: 'file', text: 'Orders, invoices and XLSX export' },
      ],
    },
    SELLER: {
      title: 'Seller',
      tagline: 'A supplier that manages products and fulfils orders.',
      features: [
        { icon: 'tag', text: 'Products and wholesale prices' },
        { icon: 'truck', text: 'Orders from new to delivered' },
        { icon: 'chart', text: 'Documents, finances and analytics' },
      ],
    },
  },
  homeCta: {
    title: 'Try B2bar as a Buyer or a Seller',
    text: 'A ready-made account in one click. No sign-up, no password.',
    more: 'Learn more about the demo',
  },
  cta: {
    explore: (role: DemoRole) => `Explore as ${roleLabel[role]}`,
    preparing: 'Preparing your sandbox…',
    waking: 'Waking up the demo server, this can take up to a minute…',
    retryIn: (seconds: number) => `Try again in ${seconds}s`,
    retry: 'Try again',
  },
  expired: {
    title: 'Your demo has ended',
    text: (hours: number) =>
      `Sandboxes are deleted after ${hours} hours. Start a new one in one click.`,
    backToCatalog: 'Back to catalog',
  },
  warning: {
    fiveMinutes: 'Your demo sandbox ends in 5 minutes.',
  },
  hints: {
    password: 'Password changes are disabled in the demo.',
    uploads: (megabytes: number) =>
      `Demo uploads are limited to ${megabytes} MB per file.`,
    admin: 'The admin panel is not part of the demo.',
    support: {
      form: (hours: number) =>
        `Demo: messages are stored for ${hours} hours and nobody reads them. No email is sent. Please don't enter personal data.`,
      sent: (hours: number) =>
        `Demo: the message is stored for ${hours} hours and nobody reads it.`,
    },
  },
  footer: {
    note: 'This is a demo version of the B2Bar platform with fictional data.',
    site: 'Open the real platform',
  },
  errors: {
    readOnly: 'This action is disabled in the demo.',
    expired: 'Your demo has ended. Start a new one to keep exploring.',
    busy: 'The demo is busy right now. Please try again in a few minutes.',
    starting: 'The demo is starting up. Please try again in a moment.',
    generic: 'We could not start the demo. Please try again.',
    limit: (limit: string, max: number) =>
      limit === 'upload size in bytes'
        ? `Demo limit reached: upload size (max ${formatMegabytes(max)} MB).`
        : `Demo limit reached: ${limit} (max ${max}).`,
  },
  guide: {
    title: 'Things to try',
    subtitle: 'A few quick ways to look around. Tap a card to go there.',
    close: 'Close',
    open: 'Open',
    SELLER: [
      {
        icon: 'truck',
        title: 'Fulfil an order',
        text: 'Accept a new order and ship it with a tracking number.',
        to: '/account?tab=orders',
      },
      {
        icon: 'file',
        title: 'Create documents',
        text: 'Generate an invoice and a delivery note, then download the PDFs.',
        to: '/account?tab=orders',
      },
      {
        icon: 'wallet',
        title: 'Request a payout',
        text: 'Approved automatically in about a minute. Reload to see it.',
        to: '/account?tab=finances',
      },
      {
        icon: 'chart',
        title: 'Check analytics',
        text: 'Revenue for this year compared with the last one.',
        to: '/account?tab=analytics',
      },
      {
        icon: 'tag',
        title: 'Add a product',
        text: 'Goes to review and is approved in about 15 seconds.',
        to: '/account?tab=products',
      },
      {
        icon: 'swap',
        title: 'See the buyer side',
        text: 'Switch to the buyer view right here.',
        action: 'switch',
      },
    ],
    BUYER: [
      {
        icon: 'cart',
        title: 'Fill the cart',
        text: 'Add products from two different suppliers.',
        to: '/products',
      },
      {
        icon: 'card',
        title: 'Check out',
        text: 'Try the payment methods and the demo card payment.',
        to: '/cart',
      },
      {
        icon: 'file',
        title: 'Follow your orders',
        text: 'Statuses, documents and the XLSX export.',
        to: '/account?tab=orders',
      },
      {
        icon: 'swap',
        title: 'See the seller side',
        text: 'Order from your paired supplier, then switch the view here.',
        action: 'switch',
      },
    ],
    paired: (name: string) => `Your paired supplier: ${name}`,
  },
} as const;

function formatMegabytes(bytes: number) {
  return Math.round((bytes / 1_048_576) * 10) / 10;
}

export const bytesToMegabytes = formatMegabytes;
