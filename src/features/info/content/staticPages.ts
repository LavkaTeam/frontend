import type { DocumentPageData, FaqPageData } from '../model/types';

// Generated from the static pages copy (docs/static-pages, not committed).
// "About us" lives on the landing page, so its entry is left out.

export const becomeSellerPage: DocumentPageData = {
  slug: 'become-a-seller',
  path: '/become-a-seller',
  title: 'How to become a seller',
  lead: 'List your products for bars, restaurants and hospitality buyers. Setting up takes a few steps.',
  seo: {
    title: 'How to become a seller | B2bar',
    description:
      'Create a seller account, add your products, set wholesale prices and start receiving orders from hospitality buyers on B2bar.',
  },
  sections: [
    {
      h2: 'Before you start',
      paragraphs: [
        'Have your business details ready and make sure you are allowed to sell the goods you plan to list. Prepare product photos and your wholesale prices.',
      ],
    },
    {
      h2: 'Seven steps to your first order',
      steps: [
        'Create an account and choose the seller role.',
        'Complete your profile with your business details.',
        'Wait for your account to be verified if B2bar asks for it.',
        'Add your products: name, photos, description, category, price, minimum order quantity and stock.',
        'Add wholesale price tiers for larger quantities, if you offer them.',
        'Submit your products. They go live after review.',
        'Receive orders, confirm them, ship with tracking and mark them as delivered.',
      ],
    },
    {
      h2: 'What you get',
      list: [
        'Seller account with orders, products, finances and analytics.',
        'Order documents generated for you.',
        'Payout requests from your Finances page.',
        'Support when you need help.',
      ],
    },
    {
      h2: 'Good to know',
      paragraphs: [
        'A platform fee applies to completed sales. You can see the fee for every order in Finances. Read Rules for Sellers before you list your first product.',
      ],
    },
  ],
  cta: [
    {
      label: 'Create a seller account',
      href: '/register',
    },
    {
      label: 'Read the seller rules',
      href: '/seller-rules',
    },
  ],
};

export const sellerRulesPage: DocumentPageData = {
  slug: 'seller-rules',
  path: '/seller-rules',
  title: 'Rules for sellers',
  updatedAt: '13 December 2026',
  lead: 'These rules keep the marketplace reliable for buyers and fair for sellers. They apply to every seller account.',
  seo: {
    title: 'Rules for sellers | B2bar',
    description:
      'Rules for B2bar sellers: accurate listings, pricing and stock, order handling, documents, prohibited items and payouts.',
  },
  sections: [
    {
      h2: '1. Accurate listings',
      paragraphs: [
        'Describe each product truthfully: name, producer, volume, strength, country of origin and pack size must match the product you ship. Use your own clear photos that show the actual product.',
      ],
    },
    {
      h2: '2. Prices and minimum orders',
      paragraphs: [
        'Prices must be the price a buyer pays when they order. Set minimum order quantities and wholesale tiers so that they match what you can fulfil. Keep them up to date.',
      ],
    },
    {
      h2: '3. Stock',
      paragraphs: [
        'Keep your stock quantity current. Hide or update a product when it is not available, so that buyers do not order goods you cannot ship.',
      ],
    },
    {
      h2: '4. Items you may list',
      paragraphs: [
        'You are responsible for holding any licences or permissions needed to sell your goods. You may not list counterfeit, stolen or unsafe products, or goods that you are not permitted to sell.',
      ],
    },
    {
      h2: '5. Handling orders',
      paragraphs: [
        'Confirm new orders promptly and move them through the statuses as they progress. Add tracking details when you ship. If you cannot fulfil an order, cancel it and tell the buyer as soon as possible.',
      ],
    },
    {
      h2: '6. Cancellations and problems',
      paragraphs: [
        'Repeated cancellations, late shipments or goods that differ from the listing harm buyers and may lead to action against your account. Work with the buyer to resolve any problem with an order.',
      ],
    },
    {
      h2: '7. Documents',
      paragraphs: [
        'Generate the order documents at the right stage and make sure the details are correct.',
      ],
    },
    {
      h2: '8. Fees and payouts',
      paragraphs: [
        'A platform fee applies to completed sales. You can see fees and net amounts in Finances. Payout requests are reviewed by B2bar.',
      ],
    },
    {
      h2: '9. Conduct',
      paragraphs: [
        'Be professional and respectful. Do not use the platform to mislead buyers, take trade outside the platform to avoid fees, or interfere with other sellers.',
      ],
    },
    {
      h2: '10. What happens if rules are broken',
      paragraphs: [
        'We may ask you to correct a listing, hide a product, limit your account or suspend it. We will tell you why when we do.',
      ],
    },
    {
      h2: 'Questions',
      paragraphs: ['Write to support@b2bar.tech.'],
    },
  ],
  cta: [],
};

export const privacyPage: DocumentPageData = {
  slug: 'privacy-policy',
  path: '/privacy-policy',
  title: 'Privacy Policy',
  updatedAt: '13 December 2026',
  lead: 'This policy explains what personal data B2bar collects, why we use it and what choices you have.',
  seo: {
    title: 'Privacy Policy | B2bar',
    description:
      'How B2bar collects, uses, shares and protects personal data, and the choices you have about it.',
  },
  sections: [
    {
      h2: 'Who we are',
      paragraphs: [
        'B2bar is a B2B wholesale marketplace. In this policy, we, us and B2bar mean the operator of the service at b2bar.tech. You can reach us at support@b2bar.tech.',
      ],
    },
    {
      h2: 'Data we collect',
      list: [
        'Account data: your name, email address, phone number, company details and password (stored in a protected form).',
        'Order data: products, quantities, delivery details, order status and documents.',
        'Seller data: product listings, finance records and payout requests.',
        'Messages: what you send to support, including attached images.',
        'Technical data: IP address, browser and device information and basic activity logs.',
      ],
    },
    {
      h2: 'How we use your data',
      list: [
        'To create and manage your account.',
        'To process orders and let buyers and sellers fulfil them.',
        'To generate order documents and finance records.',
        'To send service emails, such as order updates and password resets.',
        'To answer support requests and keep the service secure.',
        'To improve the platform.',
      ],
    },
    {
      h2: 'Who we share data with',
      paragraphs: [
        'Buyers and sellers see the details they need to complete an order, such as names, delivery information and order contents. We also use service providers for hosting, email delivery, image storage and payments. They may process data only to provide their service to us. We may disclose data if the law requires it.',
      ],
    },
    {
      h2: 'Cookies and local storage',
      paragraphs: [
        'We use browser storage to keep you signed in and to remember basic settings such as your cart. We do not use it to sell your data.',
      ],
    },
    {
      h2: 'How long we keep data',
      paragraphs: [
        'We keep your data while your account is active and as long as needed for orders, accounting and dispute handling. After that we delete or anonymise it.',
      ],
    },
    {
      h2: 'Security',
      paragraphs: [
        'We protect data with access controls and encrypted connections. No online service can be completely secure, so please use a strong, unique password.',
      ],
    },
    {
      h2: 'Your choices',
      paragraphs: [
        'You can view and update your profile in your account. You can ask us to access, correct or delete your data by writing to support@b2bar.tech. Some data we must keep for legal or accounting reasons.',
      ],
    },
    {
      h2: 'Children',
      paragraphs: [
        'B2bar is for business use by adults and is not intended for children.',
      ],
    },
    {
      h2: 'Changes to this policy',
      paragraphs: [
        'We may update this policy. The date at the top shows when it last changed. If the changes are important, we will tell you.',
      ],
    },
    {
      h2: 'Contact',
      paragraphs: ['Questions about privacy? Write to support@b2bar.tech.'],
    },
  ],
};

export const termsPage: DocumentPageData = {
  slug: 'terms-of-use',
  path: '/terms',
  title: 'Terms of Use',
  updatedAt: '13 December 2026',
  lead: 'By using B2bar you agree to these terms. Please read them before you create an account or place an order.',
  seo: {
    title: 'Terms of Use | B2bar',
    description:
      'Terms for using B2bar: accounts, orders, seller responsibilities, acceptable use and how we may suspend accounts.',
  },
  sections: [
    {
      h2: '1. About B2bar',
      paragraphs: [
        'B2bar is an online marketplace where suppliers (sellers) offer goods to business buyers. B2bar provides the platform. A sale is an agreement between the buyer and the seller.',
      ],
    },
    {
      h2: '2. Your account',
      paragraphs: [
        'You must give accurate information and keep it up to date. Keep your password confidential and tell us if you think someone else has used your account. You are responsible for what happens under your account. Accounts are for business use by adults.',
      ],
    },
    {
      h2: '3. Buying',
      paragraphs: [
        'Prices, minimum order quantities and availability are shown on each product. When you place an order, you offer to buy the goods on those terms, and the seller fulfils it. Order status, tracking and documents are available in your account.',
      ],
    },
    {
      h2: '4. Selling',
      paragraphs: [
        'Sellers must follow the Rules for Sellers, list accurate products and fulfil orders they accept. A platform fee applies to completed sales.',
      ],
    },
    {
      h2: '5. Acceptable use',
      paragraphs: [
        'Do not misuse the service. This includes breaking the law, posting false or misleading information, attempting to access other accounts, disrupting the platform, or using it to sell goods you are not allowed to sell.',
      ],
    },
    {
      h2: '6. Content',
      paragraphs: [
        'You keep the rights to the content you upload, such as product photos and descriptions. You allow B2bar to display it on the platform to provide the service. You confirm you have the right to upload it.',
      ],
    },
    {
      h2: '7. Availability and changes',
      paragraphs: [
        'We work to keep B2bar available, but we cannot promise it will always be uninterrupted or error free. We may change or improve features at any time.',
      ],
    },
    {
      h2: '8. Suspension and termination',
      paragraphs: [
        'We may limit or suspend an account that breaks these terms or the seller rules, or that puts other users at risk. You may stop using B2bar at any time and can ask us to close your account.',
      ],
    },
    {
      h2: '9. Liability',
      paragraphs: [
        'B2bar is not responsible for the goods sold by sellers or for disputes between buyers and sellers, although we will try to help resolve them. To the extent the law allows, our liability to you for use of the service is limited.',
      ],
    },
    {
      h2: '10. Changes to these terms',
      paragraphs: [
        'We may update these terms. The date at the top shows the latest version. If you keep using B2bar after a change, you accept the updated terms.',
      ],
    },
    {
      h2: '11. Contact',
      paragraphs: ['Questions about these terms? Write to support@b2bar.tech.'],
    },
  ],
};

export const faqPage: FaqPageData = {
  slug: 'faq',
  path: '/faq',
  title: 'Frequently asked questions',
  lead: 'Quick answers about buying, selling and your account. Cannot find what you need? Contact support.',
  seo: {
    title: 'FAQ | B2bar',
    description:
      'Answers to common questions about ordering, minimum order quantities, price tiers, order tracking, selling and your B2bar account.',
  },
  groups: [
    {
      title: 'Buying',
      items: [
        {
          q: 'How do I place an order?',
          a: 'Add products to your cart, open the cart and follow the checkout steps. You can review quantities, prices and delivery details before you confirm.',
        },
        {
          q: 'Why was my cart split into several orders?',
          a: 'Every supplier fulfils its own goods. When your cart contains products from more than one supplier, B2bar creates one order per supplier so that each order has its own status, tracking and documents.',
        },
        {
          q: 'What is a minimum order quantity?',
          a: 'Some products can only be ordered in a minimum number of units. It is shown on the product page and in the cart. You cannot check out with fewer units than the minimum.',
        },
        {
          q: 'What are wholesale price tiers?',
          a: 'Suppliers can set lower unit prices for larger quantities. The price you see updates when your quantity reaches the next tier.',
        },
        {
          q: 'How do I track my order?',
          a: 'Open your account, go to Orders and select the order. You see its current status and, once it has shipped, the tracking details added by the supplier.',
        },
        {
          q: 'What do the order statuses mean?',
          a: 'New: the supplier has received the order. Processing: the supplier is preparing it. Shipped: it is on its way. Delivered: it has arrived. Completed: the order is closed. Cancelled: the order will not be fulfilled.',
        },
        {
          q: 'Which documents can I download?',
          a: 'Depending on the order stage you can download the purchase order, proforma invoice, invoice and delivery note as PDF files from the order page.',
        },
      ],
    },
    {
      title: 'Selling',
      items: [
        {
          q: 'How do I become a seller?',
          a: 'Create an account, choose the seller role and complete your profile. Our page How to Become a Seller lists every step.',
        },
        {
          q: 'Are products reviewed before they go live?',
          a: 'New products can be reviewed before they appear in the catalog. You see the status of each product in your seller account.',
        },
        {
          q: 'How do I get paid?',
          a: 'Your sales and fees are shown in Finances. When you are ready, you can request a payout there, and B2bar reviews the request.',
        },
        {
          q: 'Is there a platform fee?',
          a: 'A platform fee applies to completed sales. You can see the fee and the net amount for your orders in Finances.',
        },
        {
          q: 'Where can I read the seller requirements?',
          a: 'In Rules for Sellers.',
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          q: 'I forgot my password. What should I do?',
          a: 'Use Forgot password on the sign-in page and follow the link we send to your email. If the email does not arrive, check your spam folder or contact support.',
        },
        {
          q: 'Can I be both a buyer and a seller?',
          a: 'Each account has one role. If you need both, use two accounts with different email addresses.',
        },
        {
          q: 'How do I change my profile details?',
          a: 'Open your account and select Profile.',
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          q: 'How do I contact support?',
          a: 'Use the Support Center or write to support@b2bar.tech. Include your order number if your question is about an order.',
        },
        {
          q: 'How quickly will I get an answer?',
          a: 'We reply as soon as we can, usually within a few working days.',
        },
      ],
    },
  ],
  cta: [
    {
      label: 'Contact support',
      href: '/support',
    },
  ],
};
