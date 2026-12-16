import type { DocumentPageData, FaqPageData } from '../model/types';

// Generated from the static pages copy (docs/static-pages, not committed).
// "About us" lives on the landing page, so its entry is left out.

export const becomeSellerPage: DocumentPageData = {
  slug: 'become-a-seller',
  path: '/become-a-seller',
  title: 'How to become a seller',
  lead: 'List your products for bars, restaurants, hotels and other hospitality buyers. This guide explains what you need, how verification works, how to set up and how you get paid.',
  seo: {
    title: 'How to become a seller | B2bar',
    description:
      'Create a seller account, list your products with wholesale prices, receive orders from hospitality buyers and request payouts on B2bar.',
  },
  sections: [
    {
      h2: 'Why sell on B2bar',
      paragraphs: [
        'B2bar brings your products to professional buyers who order in bulk and come back regularly. You manage your catalog, prices, orders and finances in one seller account, and the platform generates the order documents for you.',
        'You decide your prices, wholesale tiers and minimum orders. Buyers see them on every product, so the orders you receive match what you can supply.',
      ],
    },
    {
      h2: 'Who can sell',
      paragraphs: [
        'B2bar is for businesses that supply the hospitality trade: producers, importers, distributors and wholesalers. You must be able to supply the goods you list and be allowed to sell them where you operate.',
      ],
      list: [
        'Drinks: wine, beer, strong drinks, low and no alcohol drinks and soft drinks.',
        'Barware and accessories: glassware, bar tools and serving gear.',
        'Goods you can ship in the quantities you offer, with a stable supply.',
      ],
    },
    {
      h2: 'What to prepare before you start',
      paragraphs: [
        'Your company is verified before you can sell, so have these ready:',
      ],
      list: [
        'Your name, phone number and a business email address that you check regularly.',
        'Company name, registration number, tax ID and VAT number.',
        'Bank name, IBAN and BIC for payouts and invoices.',
        'Your liquor licence number and a copy of the licence.',
        'Legal address: country, city, street and ZIP code.',
        'Your product list with names, producers, volumes, strength, country of origin and pack sizes, and clear photos.',
        'Prices, wholesale tiers, minimum order quantities and the stock you can supply.',
      ],
    },
    {
      h2: 'Seven steps to your first order',
      steps: [
        'Register and confirm your email. Choose the seller role, enter your details and open the link we send. It is valid for 30 minutes.',
        'Complete your company profile with the details listed above.',
        'Wait for verification. B2bar reviews the profile and emails you the result. If something is missing or wrong, you get the reason and can fix it.',
        'Add your products. Every new product is reviewed before it appears in the catalog, and you receive an email when it is approved or needs changes.',
        'Set prices: the regular price, an optional discount price, wholesale tiers, the minimum order quantity, the tax rate and the stock.',
        'Receive orders, confirm them, ship the goods and add tracking details.',
        'Follow your finances and request payouts.',
      ],
    },
    {
      h2: 'Company verification',
      paragraphs: [
        'Verification protects buyers and sellers. B2bar checks that the profile is complete and reviews the details you provide. The profile status moves from not verified, to pending, to verified or rejected. If it is rejected, the email explains why, and you can update the profile and submit it again.',
        'If you later change the company name, registration, tax or VAT number, licence, bank details or legal address, your account goes back to review, and you cannot use seller functions until it is approved again.',
      ],
    },
    {
      h2: 'Setting up a strong product listing',
      paragraphs: [
        'Buyers compare suppliers side by side, so a complete listing wins orders. Fill in every field you can, and make sure the information matches the product you ship.',
      ],
      list: [
        'Category and subcategory: wine, beer, strong drinks, low alcohol drinks, soft drinks or barware and accessories, each with its own subcategories.',
        'Name: use the full product name as it appears on the label, including the brand, variety and volume.',
        'Photos: JPEG, PNG or WebP, up to 5 MB each. Use sharp images that show the front of the bottle or pack. You can crop images in the editor.',
        'Description: mention what makes the product useful for a bar or restaurant, serving suggestions and storage notes.',
        'Pack size, volume and strength: state them clearly and correctly.',
        'SKU: use a stable code that identifies the product in your own system.',
      ],
    },
    {
      h2: 'Prices, tiers and tax',
      paragraphs: [
        "Prices are in US dollars per unit and do not include tax. You choose the tax rate for each product (20% if you leave it unset), and tax is added to the buyer's order total.",
        'You can set a discount price, which applies instead of any other price while it is set. You can also set wholesale tiers: for example, one unit price for 1 to 5 units, a lower price from 6 units and a lower price again from 12 units. The cart applies the highest tier that the quantity reaches.',
        'Set prices and tiers that you can honour for every buyer, and review them when your costs change. Changing wholesale prices sends the product back to review.',
      ],
    },
    {
      h2: 'Minimum orders and stock',
      paragraphs: [
        'Set a minimum order quantity if you sell only in cases or if small orders are not worth shipping. Keep your stock figure current.',
        'Stock is taken when a buyer places an order and returns if the order is cancelled. The cart does not reserve stock. A product that can no longer be ordered because of low stock may be hidden, and you can show it again after you restock.',
      ],
    },
    {
      h2: 'Product statuses',
      paragraphs: [
        'Every product has a status that you can see in your seller account.',
      ],
      list: [
        'Under review: the product is waiting for a check by B2bar and is not visible yet. New products and every edit start here.',
        'Active: the product is visible in the catalog and can be ordered.',
        'Hidden: removed from the catalog for now. You can hide a product yourself and show it again later, and a blocked product stays hidden.',
        'Archived: kept for your records and not for sale.',
      ],
    },
    {
      h2: 'Handling orders',
      paragraphs: [
        'When a buyer orders from you, the order appears in your account as New, and you receive an email. Confirm it, prepare the goods and move it through the statuses.',
      ],
      list: [
        'New: you have received the order.',
        'Processing: you are preparing the goods.',
        'Shipped: add the tracking details so that the buyer can follow the delivery.',
        'Delivered and Completed: the goods have arrived and the order is closed.',
        'Cancelled: the order will not be fulfilled. You can cancel an unpaid order, and the stock returns. A paid order cannot be cancelled: B2bar can refund it.',
      ],
    },
    {
      h2: 'Delivery',
      paragraphs: [
        'B2bar does not set shipping prices or delivery times. The buyer enters delivery details at checkout (courier or warehouse delivery) and you see them in the order. Arrange the delivery with the buyer and add the tracking number once you ship.',
      ],
    },
    {
      h2: 'Order documents and exports',
      paragraphs: [
        'The purchase order is created when the buyer places the order. The delivery note appears when you add tracking details. You can generate a proforma invoice and an invoice for an order, which requires your company name, IBAN and bank in your profile. For orders paid through the platform you can also download a settlement statement that shows the revenue and the platform fee. Check the details before you generate documents. You can export all your orders to a spreadsheet.',
      ],
    },
    {
      h2: 'Fees and payouts',
      paragraphs: [
        'A platform fee of 5% of the order amount before tax applies, and you pay it. The Finances page shows your balance, your transactions and the fee for every order.',
        'When payment goes through the platform, the revenue is added to your balance and the fee is deducted when it is confirmed. For orders you settle directly with the buyer, mark the order complete after you receive the money. The fee is then recorded as due and you settle it with B2bar.',
        'To withdraw money, request a payout in Finances from your available balance. B2bar uses the bank details from your profile, reviews the request and approves or rejects it. If a request is rejected, the amount returns to your balance and you receive the reason by email.',
      ],
    },
    {
      h2: 'What buyers can see about you',
      paragraphs: [
        'Your company name, email address, phone number and logo are visible to buyers on your products and on your seller page. Make sure they are accurate and that you are happy to share them.',
      ],
    },
    {
      h2: 'Analytics',
      paragraphs: [
        'The Analytics page shows how your sales develop over the year, so that you can see which months and products perform best and plan your stock.',
      ],
    },
    {
      h2: 'Tips for a strong first month',
      list: [
        'Start with the products you can supply reliably, and add more once the first orders go well.',
        'Answer and confirm orders quickly: buyers value reliable suppliers.',
        'Keep prices and stock up to date.',
        'Add tracking details as soon as you ship.',
        'Use clear photos and complete descriptions on every product.',
      ],
    },
    {
      h2: 'Before you start',
      paragraphs: [
        'Read the [Rules for Sellers](/seller-rules) so that you know what is expected. If you still have questions, check the [FAQ](/faq) or contact us through the [Support Center](/support). You can also write to {{SUPPORT_EMAIL}}.',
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
  updatedAt: '16 December 2026',
  lead: 'These rules keep the marketplace reliable for buyers and fair for sellers. They apply to every seller account and are part of the Terms of Use.',
  seo: {
    title: 'Rules for sellers | B2bar',
    description:
      'Rules for B2bar sellers: accurate listings, prices and stock, order handling, shipping, documents, prohibited goods, fees, payouts and enforcement.',
  },
  sections: [
    {
      h2: '1. Your seller account',
      paragraphs: [
        'Provide accurate business details and keep them up to date. Your company must be verified before you can sell. Verification requires your company registration, tax and VAT numbers, bank details, liquor licence and legal address. They appear on order documents.',
        'If you change those details, your account returns to review, and you cannot use seller functions until it is approved again. You are responsible for everything done under your account, so keep your password safe and do not share access. One business should not run several accounts to avoid these rules.',
      ],
    },
    {
      h2: '2. Accurate listings',
      paragraphs: [
        'Describe each product truthfully. The listing must match the product you ship. New products and every edit are reviewed by B2bar before they appear.',
      ],
      list: [
        'Name, producer, volume, strength (ABV), country of origin and pack size must be correct.',
        'Do not claim awards, certifications or origins that you cannot document.',
        'Use your own clear photos that show the actual product. Do not use images you have no right to use.',
        'Keep descriptions factual. Avoid misleading comparisons or exaggerated claims.',
        'Do not create duplicate listings for the same product.',
      ],
    },
    {
      h2: '3. Prices, tiers and tax',
      paragraphs: [
        'Prices are in US dollars per unit, without tax. Prices must be the price a buyer pays when they order. Do not add hidden charges outside the order.',
        'A discount price applies instead of any other price while it is set. Set wholesale tiers you can honour for every buyer. Choose the correct tax rate for each product (20% if left unset). You must fulfil orders already placed at the price the buyer saw.',
      ],
    },
    {
      h2: '4. Minimum orders and stock',
      paragraphs: [
        'Set minimum order quantities that match your pack sizes and shipping costs. Keep your stock figure current. Stock is taken when an order is placed, so do not leave products active that you cannot supply. A product that can no longer be ordered because of low stock may be hidden.',
      ],
    },
    {
      h2: '5. Goods you may list',
      paragraphs: [
        'You are responsible for holding any licences or permissions needed to sell your goods and for complying with the laws that apply to you. You may not list:',
      ],
      list: [
        'Counterfeit, stolen or unsafe products.',
        'Goods that you are not permitted to sell, or that are past their safe or labelled date.',
        'Products with false or missing labelling, such as wrong alcohol content or volume.',
        'Illegal goods or goods that infringe the rights of others.',
        'Anything that B2bar has told you not to sell.',
      ],
    },
    {
      h2: '6. Alcohol and age-restricted goods',
      paragraphs: [
        'Alcohol must be described accurately, including its strength and volume. B2bar is a business-to-business marketplace, and you must only supply buyers in line with the rules that apply to your goods and your location. You are responsible for any checks that the law requires from you.',
      ],
    },
    {
      h2: '7. Handling orders',
      paragraphs: [
        'Check your orders regularly and confirm new ones promptly. Move each order through its statuses as it progresses: New, Processing, Shipped, Delivered and Completed. Buyers cannot cancel orders, so if you cannot fulfil an order, cancel it and tell the buyer as soon as possible. Do not leave orders unanswered.',
      ],
    },
    {
      h2: '8. Packing and delivery',
      paragraphs: [
        'Pack goods so that they arrive undamaged, especially glass bottles. Ship the quantities and products ordered. B2bar does not set shipping prices or delivery times, so agree delivery with the buyer, and add the tracking number when you ship. If a delay happens, inform the buyer without waiting for them to ask.',
      ],
    },
    {
      h2: '9. Cancellations, refunds and problems',
      paragraphs: [
        'You can cancel an order that is not paid. A paid order cannot be cancelled: B2bar can refund it after reviewing the reason. Repeated cancellations, late shipments or goods that differ from the listing harm buyers and may lead to action against your account.',
        'If a buyer reports missing, damaged or wrong goods, respond quickly and work with them to find a fair solution. If you cannot agree, B2bar may step in to help, and we may ask you for information about the order.',
      ],
    },
    {
      h2: '10. Documents',
      paragraphs: [
        'Generate the proforma invoice and invoice when buyers need them, and make sure the details are correct: buyer, products, quantities, prices and tax. Add tracking details so that the delivery note is created. Do not alter documents outside the platform in a way that makes them differ from the order.',
      ],
    },
    {
      h2: '11. Fees, payouts and finances',
      paragraphs: [
        'A platform fee of 5% of the order amount before tax applies, and you pay it. For orders you settle directly with the buyer, mark the order complete only after you receive the money, and settle the fee that becomes due. Payout requests are reviewed by B2bar, and we may ask you for additional information before processing. You are responsible for your own taxes and accounting.',
      ],
    },
    {
      h2: '12. Communication and conduct',
      paragraphs: [
        'Be professional and respectful with buyers, other sellers and the B2bar team. Do not:',
      ],
      list: [
        'Mislead buyers or give false information.',
        'Take trade outside the platform to avoid fees.',
        "Use buyers' data for anything other than fulfilling their orders.",
        'Manipulate search results or interfere with other sellers or the platform.',
      ],
    },
    {
      h2: '13. Your public details',
      paragraphs: [
        'Your company name, email, phone and logo are visible to buyers on your products and your seller page. Keep them accurate and professional.',
      ],
    },
    {
      h2: '14. Intellectual property',
      paragraphs: [
        'You must have the right to use the brand names, photos and texts that you upload. Brand names belong to their owners. Do not suggest that you are the official representative of a brand unless you are.',
      ],
    },
    {
      h2: '15. What happens if rules are broken',
      paragraphs: [
        'Depending on how serious the problem is, we may ask you to correct a listing, hide or block a product, limit your account or suspend it. We tell you why when we take action, and you can contact us if you think a decision was wrong. In serious cases, such as counterfeit goods, we may act immediately.',
      ],
    },
    {
      h2: '16. Changes to these rules',
      paragraphs: [
        'We may update these rules as the platform grows. The date at the top shows the latest version. If the changes are important, we will tell you.',
      ],
    },
    {
      h2: 'Questions',
      paragraphs: [
        'Check the [FAQ](/faq), read [How to Become a Seller](/become-a-seller), or contact us through the [Support Center](/support). You can also write to {{SUPPORT_EMAIL}}.',
      ],
    },
  ],
};

export const privacyPage: DocumentPageData = {
  slug: 'privacy-policy',
  path: '/privacy-policy',
  title: 'Privacy Policy',
  updatedAt: '16 December 2026',
  lead: 'This policy explains what personal data B2bar collects, why we use it, who we share it with and what choices you have.',
  seo: {
    title: 'Privacy Policy | B2bar',
    description:
      'How B2bar collects, uses, shares, stores and protects personal data, and the rights you have over it.',
  },
  sections: [
    {
      h2: '1. Overview',
      paragraphs: [
        'B2bar is a B2B wholesale marketplace. We collect only the data we need to run the platform: to create your account, to process orders, to keep the service secure and to help you when you contact us. This policy applies to the website and the services we provide through it.',
      ],
    },
    {
      h2: '2. Who is responsible for your data',
      paragraphs: [
        'In this policy, we, us and B2bar mean the operator of the service at {{SITE_DOMAIN}}. We are responsible for the personal data we collect for the purposes described here. You can reach us at {{SUPPORT_EMAIL}}.',
      ],
    },
    {
      h2: '3. Data we collect',
      paragraphs: ['The data we collect depends on how you use B2bar.'],
      list: [
        'Account data: your name, email address, phone number, role (buyer or seller) and password, which is stored in a protected form.',
        'Company data: company name, registration number, tax ID, VAT number, bank name, IBAN, BIC, liquor licence number and the licence document, legal address, company logo and delivery addresses that you add to your profile.',
        'Order data: products, quantities, prices, tax, delivery details, comments, order status, tracking details and generated documents, including the buyer and seller details shown on them.',
        'Seller data: product listings, photos, price tiers, stock, finance records, platform fees and payout requests, including the bank details copied from your profile.',
        'Favorites and cart: products you save or add to your cart.',
        'Support data: the email address, message and images you send through the Support Center, the page you were on, your browser type and a protected hash of your IP address.',
        'Technical data: IP address, browser information and logs that help us keep the service secure, for example when limiting repeated sign-in attempts.',
      ],
    },
    {
      h2: '4. Where the data comes from',
      paragraphs: [
        'Most data comes from you, when you register, fill in your profile, place or fulfil orders and contact us. Some data is created automatically when you use the service, such as technical data and order status changes. Buyers and sellers also see information about each other that is needed to complete an order.',
      ],
    },
    {
      h2: '5. Why we use your data',
      paragraphs: [
        'We use personal data for the following purposes, on the following grounds:',
      ],
      list: [
        'To provide the service you asked for: registration, company verification, orders, documents, finances and support. We do this to fulfil our agreement with you.',
        'To verify companies and protect buyers and sellers, prevent fraud and misuse, and enforce our terms. We do this to protect our legitimate interests and those of our users.',
        'To send you service emails about your account and orders, such as email confirmation, password reset, verification results, order updates and payout decisions.',
        'To answer your support requests.',
        'To improve the platform and fix problems, in a way that does not identify you where possible.',
        'To meet legal and accounting obligations.',
      ],
    },
    {
      h2: '6. Who we share data with',
      paragraphs: [
        'We do not sell your personal data. We share it only as follows:',
      ],
      list: [
        "With other users: buyers and sellers see the details needed to complete an order, such as names, company details, delivery information and order contents. A seller's company name, email, phone number, logo, city and country are visible to buyers on products and on the seller page, without signing in.",
        'With service providers who help us run B2bar: hosting, database, file and image storage and email delivery. They may process data only to provide their service to us.',
        'With authorities or advisers when the law requires it, or to protect our rights or the safety of users.',
        'With a successor, if the business is reorganised or transferred. We would tell you about any change that affects your data.',
      ],
    },
    {
      h2: '7. International data transfers',
      paragraphs: [
        'Our service providers may process data in countries other than your own. When that happens, we take steps to make sure your data is handled with an appropriate level of protection.',
      ],
    },
    {
      h2: '8. Cookies and local storage',
      paragraphs: [
        "B2bar's servers do not set cookies. The website stores a few items in your browser so that it can work.",
      ],
      list: [
        'Sign-in: tokens that keep you signed in until you sign out or they expire.',
        'Cart and preferences: information that remembers your cart and basic settings.',
      ],
    },
    {
      h2: '9. How long we keep data',
      paragraphs: [
        'We keep your data while your account is active and as long as needed for orders, accounting, dispute handling and legal obligations. Order, document and finance records are kept for longer, because they are needed for accounting and may be needed to resolve disputes. Support messages are kept as long as needed to handle your request and for our records. Sign-in and reset links expire quickly. If you want your data deleted, write to us, and we will delete what we are not required to keep.',
      ],
    },
    {
      h2: '10. Security',
      paragraphs: [
        'We protect data with encrypted connections, protected password storage, rate limits on sign-in and restricted administrator access. No online service can be completely secure, so please use a strong, unique password, do not share it and sign out on shared devices. Verification documents, such as your liquor licence, are stored privately and are visible only to you and to B2bar administrators who review them. Your company logo is public. Only upload what is needed for verification. If you notice anything suspicious, contact us at once.',
      ],
    },
    {
      h2: '11. Your rights',
      paragraphs: ['Depending on where you live, you may have the right to:'],
      list: [
        'Access the personal data we hold about you.',
        'Correct data that is wrong or incomplete.',
        'Ask us to delete your data, where we no longer need it.',
        'Restrict or object to certain uses of your data.',
        'Receive your data in a portable format.',
        'Complain to your local data protection authority.',
      ],
    },
    {
      h2: '12. How to use your rights',
      paragraphs: [
        'You can view and update your profile and company details in your account. There is no self-service deletion or export yet. For those requests, and for any other request, write to {{SUPPORT_EMAIL}} from the email address of your account, so that we can confirm that the request is yours. We will handle it as soon as we can. Some data we must keep for legal or accounting reasons, and we will explain if that applies.',
      ],
    },
    {
      h2: '13. Messages we send',
      paragraphs: [
        'We send service messages, such as order updates, verification results and password resets, because they are part of the service. We do not send marketing newsletters at the moment. If that changes, we will ask for your agreement first.',
      ],
    },
    {
      h2: '14. Children',
      paragraphs: [
        'B2bar is for business use by adults and is not intended for children. We do not knowingly collect data from children.',
      ],
    },
    {
      h2: '15. Links to other sites',
      paragraphs: [
        'B2bar may contain links to other websites. We are not responsible for their privacy practices, so please read their policies.',
      ],
    },
    {
      h2: '16. Changes to this policy',
      paragraphs: [
        'We may update this policy as the service changes. The date at the top shows when it was last updated. If the changes are important, we will tell you.',
      ],
    },
    {
      h2: '17. Contact',
      paragraphs: [
        'If you have questions about this policy or about your data, write to {{SUPPORT_EMAIL}}.',
      ],
    },
  ],
};

export const termsPage: DocumentPageData = {
  slug: 'terms-of-use',
  path: '/terms',
  title: 'Terms of Use',
  updatedAt: '16 December 2026',
  lead: 'By using B2bar you agree to these terms. Please read them before you create an account or place an order.',
  seo: {
    title: 'Terms of Use | B2bar',
    description:
      'Terms for using B2bar: accounts, buying and selling, orders, fees, acceptable use, suspension and liability.',
  },
  sections: [
    {
      h2: '1. About B2bar',
      paragraphs: [
        'B2bar is an online marketplace where suppliers (sellers) offer goods to business buyers. B2bar provides the platform on which they find each other, place and fulfil orders and manage documents. A sale is an agreement between the buyer and the seller, not with B2bar, unless we say otherwise.',
      ],
    },
    {
      h2: '2. Definitions',
      list: [
        'Buyer: a user who orders goods through the platform.',
        'Seller: a user who lists and sells goods through the platform.',
        'Order: a request by a buyer to purchase goods from a seller. Each order is for one seller.',
        'Platform fee: the fee that B2bar charges sellers on completed sales.',
        'We, us, B2bar: the operator of the service at {{SITE_DOMAIN}}.',
      ],
    },
    {
      h2: '3. Eligibility and acceptance',
      paragraphs: [
        'You may use B2bar only for business purposes and if you can enter a binding agreement for your business. By creating an account, placing an order or listing a product, you accept these terms, the Rules for Sellers where they apply, and our Privacy Policy.',
      ],
    },
    {
      h2: '4. Your account and company verification',
      paragraphs: [
        'You must give accurate information and keep it up to date. Each account has one role, buyer or seller. You must confirm your email address before you sign in.',
        'To place orders or to sell, your company must be verified by B2bar. We ask for company, tax, bank and liquor licence details and the licence document. If you change these details, your account goes back to review. We may reject or suspend verification if the information is incomplete or wrong.',
        'Keep your password confidential and tell us if you think someone else has used your account. You are responsible for what happens under your account.',
      ],
    },
    {
      h2: '5. Buying on B2bar',
      paragraphs: ['As a buyer, you agree to the following.'],
      list: [
        'Check the product information, price, minimum order quantity and availability before you order. Prices are in US dollars and do not include tax, which is added to the order total.',
        'Your cart is split into one order per seller. Each order has its own status, documents and delivery.',
        'When you confirm an order, you offer to buy the goods on the terms shown. Stock is taken when the order is placed.',
        'Choose a payment option offered at checkout. Where payment is arranged directly with the seller, the terms are agreed between you and the seller.',
        'Provide correct delivery and business details. Wrong details can delay an order.',
        'Delivery is not included. Its cost and timing are arranged between you and the seller.',
        'Check the delivery when it arrives and report missing, damaged or wrong goods to the seller and to us as soon as you notice them.',
        'You are responsible for holding any licences or permissions that you need to buy and resell the goods, and for using them lawfully.',
      ],
    },
    {
      h2: '6. Order status, cancellations and refunds',
      paragraphs: [
        'Orders move through the statuses New, Processing, Shipped, Delivered and Completed. Buyers cannot cancel an order in the platform: contact the seller or us. A seller or B2bar can cancel an unpaid order, and the stock returns to the seller. A paid order is not cancelled: B2bar can review a refund and decide it, and in that case both parties are informed. Other returns are agreed between the buyer and the seller.',
      ],
    },
    {
      h2: '7. Selling on B2bar',
      paragraphs: [
        "Sellers must follow the Rules for Sellers, list accurate products, keep prices and stock current and fulfil the orders they accept. New products and every edit are reviewed before they appear. Sellers are responsible for the goods they supply, their licences and permissions, packing, shipping, delivery and taxes. A seller's company name, email, phone number and logo are visible to buyers.",
      ],
    },
    {
      h2: '8. Fees and payouts',
      paragraphs: [
        'A platform fee of 5% of the order amount before tax applies to sales, and the seller pays it. When payment goes through the platform, the fee is deducted when payment is confirmed. For orders settled directly between buyer and seller, the fee is recorded when the seller marks the order complete, and the seller settles it with B2bar. Sellers can request payouts from their available balance. B2bar reviews each request, may ask for additional information, and may decline it, for example if information is missing or an order is in dispute.',
      ],
    },
    {
      h2: '9. Product information and availability',
      paragraphs: [
        'Product information, photos and prices are provided by sellers. We work to keep the catalog accurate, but we do not guarantee that every listing is free of errors. Availability can change at any moment, and an order is subject to the seller being able to fulfil it.',
      ],
    },
    {
      h2: '10. Acceptable use',
      paragraphs: ['Do not misuse the service. This includes:'],
      list: [
        'Breaking the law or helping others to do so.',
        'Posting false or misleading information.',
        'Attempting to access other accounts or parts of the platform that you are not allowed to use.',
        'Disrupting the platform, for example through automated scraping or attacks.',
        'Uploading harmful or infringing content.',
        'Selling goods you are not allowed to sell.',
        'Taking trade outside the platform to avoid fees.',
      ],
    },
    {
      h2: '11. Content and intellectual property',
      paragraphs: [
        'You keep the rights to the content you upload, such as product photos and descriptions. You allow B2bar to store and display it on the platform in order to provide the service. You confirm that you have the right to upload it. B2bar, its logo and the design of the platform belong to us, and brand names of products belong to their owners.',
      ],
    },
    {
      h2: '12. Communications',
      paragraphs: [
        'We communicate with you by email and through the platform about your account, orders and changes to the service. Make sure the email address in your profile is correct and that you can receive our messages.',
      ],
    },
    {
      h2: '13. Availability and changes to the service',
      paragraphs: [
        'We work to keep B2bar available, but we cannot promise that it will always be uninterrupted or error free. We may perform maintenance, and we may change, add or remove features at any time.',
      ],
    },
    {
      h2: '14. Suspension and termination',
      paragraphs: [
        'We may limit or suspend an account that breaks these terms or the seller rules, or that puts other users or the platform at risk. In serious cases we may act without notice. You may stop using B2bar at any time and can ask us to close your account. Closing an account does not affect orders that are already in progress.',
      ],
    },
    {
      h2: '15. Disclaimers and liability',
      paragraphs: [
        'B2bar is a platform. We are not a party to the sales between buyers and sellers, and we are not responsible for the goods sold by sellers or for disputes between users, although we will try to help resolve them. The service is provided as it is. To the extent the law allows, our liability to you for the use of the service is limited, and we are not liable for indirect or consequential losses.',
      ],
    },
    {
      h2: '16. Changes to these terms',
      paragraphs: [
        'We may update these terms. The date at the top shows the latest version. If the changes are important, we will tell you. If you keep using B2bar after a change, you accept the updated terms.',
      ],
    },
    {
      h2: '17. General',
      paragraphs: [
        'If any part of these terms cannot be applied, the rest still applies. If we do not enforce a right immediately, we do not give it up. These terms, together with the Rules for Sellers and the Privacy Policy, are the whole agreement between you and B2bar about the use of the service.',
      ],
    },
    {
      h2: '18. Contact',
      paragraphs: ['Questions about these terms? Write to {{SUPPORT_EMAIL}}.'],
    },
  ],
};

export const faqPage: FaqPageData = {
  slug: 'faq',
  path: '/faq',
  title: 'Frequently asked questions',
  lead: 'Quick answers about buying, orders, selling and your account. Cannot find what you need? Contact support.',
  seo: {
    title: 'FAQ | B2bar',
    description:
      'Answers to common questions about ordering, minimum order quantities, price tiers, order tracking, documents, selling and your B2bar account.',
  },
  groups: [
    {
      title: 'Buying',
      items: [
        {
          q: 'What do I need to place my first order?',
          a: 'Register as a buyer and confirm your email, complete your company profile, and wait until B2bar verifies your company. You can browse the catalog and see prices at any time, but you can check out only with a verified company.',
        },
        {
          q: 'How do I place an order?',
          a: 'Add products to your cart, open the cart and follow the checkout steps: delivery details and payment method. You can review quantities, prices, tax and totals before you confirm. After you confirm, the order appears in your account under Orders.',
        },
        {
          q: 'Why was my cart split into several orders?',
          a: 'Every supplier fulfils its own goods. When your cart contains products from more than one supplier, B2bar creates one order per supplier. Each order has its own status, tracking and documents. Orders from one checkout can be handled together for payment.',
        },
        {
          q: 'What is a minimum order quantity?',
          a: 'Some products can only be ordered in a minimum number of units, for example a full case. It is shown on the product page and in the cart. You cannot add fewer units than the minimum, so increase the quantity or choose another product.',
        },
        {
          q: 'What are wholesale price tiers?',
          a: 'Suppliers can set lower unit prices for larger quantities. The price you see updates when your quantity reaches the next tier. If a supplier sets a discount price on a product, that price applies instead of the tier price.',
        },
        {
          q: 'Which payment methods are available?',
          a: 'The payment options for your order are shown at checkout. Where payment is arranged directly with the seller, the terms are agreed between you and the seller.',
        },
        {
          q: 'Can I change or cancel an order after I place it?',
          a: 'You cannot cancel an order yourself. Contact the seller or support as soon as possible. A seller or B2bar can cancel an unpaid order, and the stock goes back to the seller. A paid order cannot be cancelled: B2bar can review a refund.',
        },
        {
          q: 'Is my stock reserved when I add products to the cart?',
          a: 'No. Stock is taken when you place the order and returned if the order is cancelled. If a product sells out before you check out, you will see a message and nothing is ordered.',
        },
        {
          q: 'Are the prices final?',
          a: 'Prices are in US dollars per unit and do not include tax. Tax is set per product and is added to the order total, which you see before you confirm. Delivery is not included in the price: it is arranged between you and the seller.',
        },
        {
          q: 'How do I find a specific product?',
          a: 'Use the search at the top of the page. You can search by name, producer or SKU, and filter by category, price, volume, strength and country in the catalog.',
        },
        {
          q: 'Can I save products for later?',
          a: 'Yes. Add products to Favorites with the heart icon and find them again in your account.',
        },
      ],
    },
    {
      title: 'Orders and documents',
      items: [
        {
          q: 'How do I track my order?',
          a: 'Open your account, go to Orders and select the order. You see its current status and, once the seller adds them, the tracking details. You also receive an email when the status changes.',
        },
        {
          q: 'What do the order statuses mean?',
          a: 'New: the supplier has received the order. Processing: the supplier is preparing it. Shipped: it is on its way. Delivered: it has arrived. Completed: the order is closed. Cancelled: the order will not be fulfilled.',
        },
        {
          q: 'Is delivery included?',
          a: 'No. B2bar does not set delivery prices or delivery times. At checkout you enter your delivery details (courier or warehouse delivery), the seller ships the goods and adds tracking details. Delivery arrangements are between you and the seller.',
        },
        {
          q: 'Which documents can I download?',
          a: 'The purchase order is created when you place the order. The delivery note appears when the seller adds tracking details. The seller can also generate a proforma invoice and an invoice on request. All are PDF files on the order page.',
        },
        {
          q: 'What should I do if something is wrong with my delivery?',
          a: 'Check the delivery against the delivery note and report any difference, such as missing, damaged or wrong goods, as soon as you notice it. Contact the seller first and write to support if you cannot agree on a solution. For a paid order, B2bar can review a refund.',
        },
        {
          q: 'Where can I see my past orders?',
          a: 'All your orders are in your account under Orders, with their statuses and documents. You can export them to a spreadsheet.',
        },
      ],
    },
    {
      title: 'Selling',
      items: [
        {
          q: 'How do I become a seller?',
          a: 'Register with the seller role, confirm your email, complete your company profile and wait for B2bar to verify your company. Then you can add products. The page [How to Become a Seller](/become-a-seller) lists every step.',
        },
        {
          q: 'What can I sell on B2bar?',
          a: 'Drinks and barware for hospitality buyers: wine, beer, strong drinks, low and no alcohol drinks, soft drinks and bar accessories. You must be allowed to sell the goods you list. See [Rules for Sellers](/seller-rules).',
        },
        {
          q: 'Are products reviewed before they go live?',
          a: 'Yes. Every new product is reviewed before it appears in the catalog. When you edit a product or change its wholesale prices, it goes back to review. You receive an email when a product is approved or needs changes.',
        },
        {
          q: 'How do I get paid?',
          a: 'When a payment is confirmed, your revenue is added to your balance in Finances. You can request a payout from your available balance, and B2bar uses the bank details from your profile. B2bar reviews each request and approves or rejects it. If a request is rejected, the amount returns to your balance and you receive the reason by email.',
        },
        {
          q: 'Is there a platform fee?',
          a: 'Yes: 5% of the order amount before tax, paid by the seller. When payment goes through the platform, the fee is deducted automatically. For orders you settle directly with the buyer, the fee is recorded when you mark the order complete, and you settle it with B2bar.',
        },
        {
          q: 'Which tax rate do I set?',
          a: 'Each product has a tax rate that you choose (20% if you leave it unset). Prices are shown without tax and tax is added to the order total. Check which rate applies to your goods.',
        },
        {
          q: 'Can I export my orders?',
          a: 'Yes. Sellers can export all their orders to a spreadsheet from the Orders page, which is useful for accounting and packing.',
        },
        {
          q: 'Where can I read the seller requirements?',
          a: 'In [Rules for Sellers](/seller-rules). They cover verification, listings, prices, stock, order handling, fees and conduct.',
        },
      ],
    },
    {
      title: 'Account and security',
      items: [
        {
          q: 'How does company verification work?',
          a: 'Buyers and sellers complete a company profile: company name, registration number, tax ID, VAT number, bank name, IBAN, BIC, liquor licence number and document, and legal address. B2bar reviews it and emails you the result. If something is wrong, you receive the reason and can fix it. Until your company is verified you can browse, but you cannot check out or sell.',
        },
        {
          q: 'What happens if I change my company details?',
          a: 'If you change the company name, registration, tax or VAT number, licence, bank details or legal address, your account goes back to review. Sellers cannot use seller functions until it is approved again.',
        },
        {
          q: 'How do I register?',
          a: 'Choose buyer or seller, enter your name, company, phone, email and a password, and confirm your email with the link we send. The link is valid for 30 minutes, and we send a new one if you try to sign in before confirming.',
        },
        {
          q: 'What are the password rules?',
          a: 'At least 8 characters, with at least one capital letter and one digit. After several wrong attempts, sign-in is temporarily locked.',
        },
        {
          q: 'I forgot my password. What should I do?',
          a: 'Use Forgot password on the sign-in page and follow the link we send to your email. The link is valid for 1 hour and works once. If the email does not arrive, check your spam folder or contact support.',
        },
        {
          q: 'Can I be both a buyer and a seller?',
          a: 'Each account has one role, but a seller account can also order from other sellers (not its own products).',
        },
        {
          q: 'How do I change my profile details?',
          a: 'Open your account and select Profile. Keep your business details up to date, because they appear on order documents.',
        },
        {
          q: 'How do I close my account or ask for my data?',
          a: 'There is no self-service deletion or data export yet. Write to {{SUPPORT_EMAIL}} from the email address of your account and we will handle your request. See also our [Privacy Policy](/privacy-policy).',
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          q: 'How do I contact support?',
          a: 'Use the [Support Center](/support) or write to {{SUPPORT_EMAIL}}. Include your order number if your question is about an order, and attach a screenshot if something does not work.',
        },
        {
          q: 'How quickly will I get an answer?',
          a: 'We reply as soon as we can. If your question is urgent, mention the order number and what is blocked.',
        },
        {
          q: 'Where can I find the terms and the privacy policy?',
          a: 'In the footer of every page: [Terms of Use](/terms) and [Privacy Policy](/privacy-policy).',
        },
      ],
    },
  ],
  cta: [
    {
      label: 'Contact support',
      href: '/support?from=/faq',
    },
  ],
};
