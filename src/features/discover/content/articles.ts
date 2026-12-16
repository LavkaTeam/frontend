import type { Article } from '@/features/discover/model/types';

// Source: docs/discover-articles.json. The article text is final copy, do not
// edit it here without the content owner. Callout links point at the real
// catalog filters (`/products?category=...`).
const articles: Article[] = [
  {
    slug: 'spritz-season',
    category: 'Menu ideas',
    title: 'Spritz season: three serves from one shelf',
    standfirst:
      'Aperol, prosecco and soda water are enough for a spritz list that guests understand at a glance. Here is how to build it, what a serve costs and what to stock. The classic and its two variations share the same glass, ice and garnish, so prep stays the same.',
    publishedAt: '2026-12-10',
    readMinutes: 4,
    hero: {
      image: 'spritz-season-hero',
      alt: 'Two glasses of orange spritz with ice and orange slices on a terrace table',
      src: '/discover/spritz-season-hero.webp',
    },
    takeaways: [
      {
        title: 'Three bottles, one list',
        text: 'Aperol, prosecco and soda cover the classic and two variations, so prep stays the same.',
      },
      {
        title: 'About $2.71 a serve',
        text: 'The classic 3-2-1 spritz costs roughly this at catalog prices, before ice and garnish.',
      },
      {
        title: 'A low-ABV option sells',
        text: 'A long Aperol and soda stays under 4% ABV and suits guests who want a lighter order.',
      },
    ],
    sections: [
      {
        h2: 'Why a spritz list works',
        paragraphs: [
          'A spritz is the easiest aperitif to explain: bitter, bubbly and served long over ice. Guests order it before dinner, on terraces and at weekend lunches, and the build takes under a minute.',
          'Because the base is two ingredients plus soda, one prep station and one glass type serve the whole list. That keeps ticket times short in the busy hour.',
          'For independent bars and cafes the appeal is also commercial: at catalog prices a classic serve costs about $2.71 and a long Aperol and soda about $1.27, before ice and garnish.',
        ],
      },
    ],
    servesHeading: 'Four serves to put on the list',
    servesIntro: 'Built in one glass, with ingredients from a single shelf.',
    serves: [
      {
        name: 'Classic spritz (3-2-1)',
        text: '90 ml prosecco, 60 ml Aperol and 30 ml soda over ice, with an orange slice.',
        glass: 'Wine glass · 180 ml',
        costPerServe: '$2.71',
      },
      {
        name: 'Bianco spritz',
        text: '60 ml Martini Bianco, 90 ml prosecco and 30 ml soda. A paler, softer take.',
        glass: 'Wine glass · 180 ml',
        costPerServe: '$2.34',
      },
      {
        name: 'Long Aperol and soda',
        text: '60 ml Aperol topped with 120 ml soda. Lighter, under 4% ABV.',
        glass: 'Highball · 180 ml',
        costPerServe: '$1.27',
      },
      {
        name: 'Table pitcher',
        text: 'Four classic serves built in a jug with plenty of ice, for groups.',
        glass: 'Jug · 720 ml',
        costPerServe: '$10.84',
      },
    ],
    notes: {
      h2: 'Notes for buyers',
      paragraphs: [
        'Prosecco goes flat quickly: open one bottle at a time and use a stopper. A 0.7 L bottle of Aperol gives about eleven 60 ml pours, and a 0.75 L bottle of prosecco about eight 90 ml pours.',
        'Large wine glasses make the drink look generous, and an ice bucket at the station keeps service quick. Add ice first, then the liquids.',
      ],
    },
    callout: {
      title: 'Stocking an aperitif shelf?',
      text: 'Browse aperitifs on B2bar and compare sparkling wine and mixers across suppliers.',
      button: 'Browse aperitifs',
      href: '/products?category=LOW_ALCOHOL_DRINKS&subcategory=APERITIFS',
    },
    products: [
      {
        sku: 'K9255',
      },
      {
        sku: 'R1816',
      },
      {
        sku: 'T2691',
      },
    ],
    related: [
      'gin-and-tonic-three-ways',
      'low-and-no-zero-proof-list',
      'bar-basics-style-in-the-details',
    ],
    seo: {
      title: 'Spritz season: three serves from one shelf | B2bar',
      description:
        'Build a spritz list from Aperol, prosecco and soda: four serves, cost per serve and what to stock.',
    },
    disclaimer:
      'Product photos and brand names are shown for illustration and belong to their respective owners. Please drink responsibly.',
  },
  {
    slug: 'gin-and-tonic-three-ways',
    category: 'Menu ideas',
    title: 'Gin & tonic, three ways',
    standfirst:
      'Two gins, two tonics and a can for the grab-and-go fridge. A short G&T list with the cost of every serve, so you can price it with confidence. The house, premium and strong serves all use the same glass, ice and garnish.',
    publishedAt: '2026-12-05',
    readMinutes: 5,
    hero: {
      image: 'gin-and-tonic-hero',
      alt: 'Two gin and tonic glasses with ice, lime and herbs on a wooden bar',
      src: '/discover/gin-and-tonic-hero.webp',
    },
    takeaways: [
      {
        title: 'One base, three price points',
        text: 'A house serve, a premium serve and a strong serve all use the same glass, ice and garnish.',
      },
      {
        title: 'Under $1.50 for the house G&T',
        text: '50 ml Bombay Sapphire with Royal Club tonic costs about $1.48 at catalog prices.',
      },
      {
        title: 'Cans cover the quiet hours',
        text: 'A ready-to-drink G&T can needs no prep and costs $3.00 a unit.',
      },
    ],
    sections: [
      {
        h2: 'Why G&T is worth a section on the menu',
        paragraphs: [
          'A gin and tonic needs no explanation and no special skill, which makes it one of the safest drinks to put on a list. The build is two ingredients and ice, so the quality of both matters.',
          'Changing the gin or the tonic changes the price and the story without changing the workflow. That is how one drink becomes a house serve, a premium serve and a strong serve.',
          'A 0.7 L bottle gives fourteen 50 ml pours. At the Bombay Sapphire catalog price of $18.63 that is about $1.33 of gin per serve.',
        ],
      },
    ],
    servesHeading: 'Three serves and one can',
    servesIntro: 'Same glass, same ice, different bottles.',
    serves: [
      {
        name: 'House G&T',
        text: '50 ml Bombay Sapphire and 150 ml Royal Club tonic over ice, with a lime wedge.',
        glass: 'Highball · 200 ml',
        costPerServe: '$1.48',
      },
      {
        name: 'Elderflower G&T',
        text: '50 ml Bombay Sapphire and one 0.2 L bottle of Fever-Tree Elderflower Tonic, with a slice of orange.',
        glass: 'Copa glass · 250 ml',
        costPerServe: '$3.53',
      },
      {
        name: 'Navy strength G&T',
        text: '40 ml Plymouth Navy Strength with 150 ml Royal Club tonic. At 57% ABV the gin stays bold in the glass.',
        glass: 'Highball · 190 ml',
        costPerServe: '$2.55',
      },
      {
        name: 'Canned G&T',
        text: "Gordon's Gin & Tonic, 0.25 L, 5% ABV. Serve cold over ice or straight from the fridge.",
        glass: 'Can · 250 ml',
        costPerServe: '$3.00',
      },
    ],
    notes: {
      h2: 'Notes for buyers',
      paragraphs: [
        'Keep tonic cold and open it at the station: warm or flat tonic ruins the serve faster than a cheaper gin does. Pour the tonic down a bar spoon or the side of the glass to keep the bubbles.',
        'Plymouth Navy Strength has a minimum order of 6 bottles, while Bombay Sapphire can be ordered by the single bottle, so start with Bombay for the house serve.',
      ],
    },
    callout: {
      title: 'Building a gin shelf?',
      text: 'Compare gins and tonics from several suppliers in one place.',
      button: 'Browse gin',
      href: '/products?category=STRONG_DRINKS&subcategory=GIN',
    },
    products: [
      {
        sku: 'W5093',
      },
      {
        sku: 'J3736',
      },
      {
        sku: 'S6084',
      },
    ],
    related: [
      'spritz-season',
      'grab-and-go-cans-and-bottles',
      'bar-basics-style-in-the-details',
    ],
    seo: {
      title: 'Gin & tonic, three ways | B2bar',
      description:
        'A short G&T list: house, premium and navy strength serves with cost per serve and what to stock.',
    },
    disclaimer:
      'Product photos and brand names are shown for illustration and belong to their respective owners. Please drink responsibly.',
  },
  {
    slug: 'irish-evening-whiskey-cream-stout',
    category: 'Menu ideas',
    title: 'Irish evening: whiskey, cream and stout',
    standfirst:
      'Jameson, Baileys and Guinness make a compact Irish list that works from an after-work pour to the last order of the night. Whiskey, cream liqueur and stout suit different guests, so one short list serves a mixed table, and the stout is the volume line to plan around.',
    publishedAt: '2026-12-02',
    readMinutes: 4,
    hero: {
      image: 'irish-evening-hero',
      alt: 'A tumbler of Irish whiskey, a glass of cream liqueur and a pint of stout on a dark pub table',
      src: '/discover/irish-evening-hero.webp',
    },
    takeaways: [
      {
        title: 'Three bottles cover the night',
        text: 'Whiskey, cream liqueur and stout suit different guests, so the list works for a mixed table.',
      },
      {
        title: 'About $1.70 a whiskey pour',
        text: 'A 50 ml pour of Jameson costs about $1.71 at the catalog price of $24.00.',
      },
      {
        title: 'Stout is the volume line',
        text: 'Guinness Original is sold in cases of 24 bottles, so plan the cooler space before the order.',
      },
    ],
    sections: [
      {
        h2: 'A short list that does not need a specialist',
        paragraphs: [
          'Irish list is easy to run because most orders are poured straight: whiskey over ice or neat, cream liqueur on the rocks and stout from the bottle. There is little prep and little to learn for new staff.',
          'Pairing the three also gives a natural upsell. A guest who starts with a stout can finish with a measure of whiskey, and a guest who wants a dessert pour can take the cream liqueur.',
          'Bottle sizes matter for planning: Jameson and Baileys come in 0.7 L bottles, about fourteen 50 ml pours each, and Guinness Original comes in 0.33 L bottles.',
        ],
      },
    ],
    servesHeading: 'Four serves for the evening',
    servesIntro: 'Straightforward pours that need no special equipment.',
    serves: [
      {
        name: 'Jameson on the rocks',
        text: '50 ml Jameson Irish Whiskey over a large cube. Add a splash of water on request.',
        glass: 'Tumbler · 50 ml',
        costPerServe: '$1.71',
      },
      {
        name: 'Baileys over ice',
        text: '50 ml Baileys Original Irish Cream served over ice, a simple after-dinner pour.',
        glass: 'Rocks glass · 50 ml',
        costPerServe: '$1.57',
      },
      {
        name: 'Irish nightcap',
        text: '30 ml Jameson and 30 ml Baileys stirred over ice for guests who want both.',
        glass: 'Rocks glass · 60 ml',
        costPerServe: '$1.97',
      },
      {
        name: 'Stout and a measure',
        text: 'A bottle of Guinness Original served with a 35 ml pour of Jameson on the side.',
        glass: 'Bottle and shot glass',
        costPerServe: '$9.20',
      },
    ],
    notes: {
      h2: 'Notes for buyers',
      paragraphs: [
        'Guinness Original has a minimum order of 24 bottles at $8.00 each, which is $192.00 for the first case. Jameson and Baileys can be ordered by the single bottle.',
        'Crystal whiskey tumblers lift the serve at no extra prep. The catalog set of two costs $15.00, so $7.50 a glass.',
      ],
    },
    callout: {
      title: 'Planning a whiskey and liqueur shelf?',
      text: 'Compare whiskey and liqueurs from several suppliers.',
      button: 'Browse whiskey',
      href: '/products?category=STRONG_DRINKS&subcategory=WHISKEY',
    },
    products: [
      {
        sku: 'L4289',
      },
      {
        sku: 'D1666',
      },
      {
        sku: 'J7507',
      },
    ],
    related: [
      'gin-and-tonic-three-ways',
      'grab-and-go-cans-and-bottles',
      'bar-basics-style-in-the-details',
    ],
    seo: {
      title: 'Irish evening: whiskey, cream and stout | B2bar',
      description:
        'Jameson, Baileys and Guinness: four Irish serves with cost per pour and the minimum order for stout.',
    },
    disclaimer:
      'Product photos and brand names are shown for illustration and belong to their respective owners. Please drink responsibly.',
  },
  {
    slug: 'low-and-no-zero-proof-list',
    category: 'Zero-proof',
    title: 'Low and no: the zero-proof list',
    standfirst:
      'Alcohol-free and low-ABV bottles that earn their place on the menu, with serves, costs and the order sizes to expect. They use the same glasses as the rest of the list and keep healthy margins, and low-ABV options bridge the gap for guests who want something lighter.',
    publishedAt: '2026-11-28',
    readMinutes: 4,
    hero: {
      image: 'low-and-no-hero',
      alt: 'Two gin and tonic style glasses with lime and orange on a bar counter',
      src: '/discover/low-and-no-hero.webp',
    },
    takeaways: [
      {
        title: 'Zero-proof is a real category',
        text: 'Alcohol-free beer and spirit alternatives sit next to the normal list and use the same glasses.',
      },
      {
        title: 'Margins stay healthy',
        text: 'An alcohol-free gin and tonic costs about $1.43 a serve and sells at a normal G&T price.',
      },
      {
        title: 'Low-ABV bridges the gap',
        text: 'A Bianco and tonic stays around 5% ABV and costs under a dollar to make.',
      },
    ],
    sections: [
      {
        h2: 'Why every list needs a no-alcohol section',
        paragraphs: [
          'Drivers, guests who do not drink and teams on shift all need something better than a soft drink from the fridge. A short zero-proof list keeps them at the table and keeps the order value up.',
          'Low-ABV serves help in the same way. They let a guest stay for another round without moving to heavier drinks, and they are quick to build because they use bottles already on the shelf.',
        ],
      },
    ],
    servesHeading: 'Five serves, none above 5% ABV',
    servesIntro: 'Built with bottles from the catalog.',
    serves: [
      {
        name: 'Tanqueray 0.0 and tonic',
        text: '50 ml Tanqueray 0.0% with 150 ml Royal Club tonic over ice and a lime wedge.',
        glass: 'Highball · 200 ml',
        costPerServe: '$1.43',
      },
      {
        name: 'Elderflower tonic over ice',
        text: 'One 0.2 L bottle of Fever-Tree Elderflower Tonic with a slice of lemon. Floral and dry.',
        glass: 'Rocks glass · 200 ml',
        costPerServe: '$2.20',
      },
      {
        name: 'Bianco and tonic',
        text: '60 ml Martini Bianco with 120 ml tonic, about 5% ABV.',
        glass: 'Wine glass · 180 ml',
        costPerServe: '$0.78',
      },
      {
        name: 'Long Aperol and soda',
        text: '60 ml Aperol topped with 120 ml soda, under 4% ABV.',
        glass: 'Highball · 180 ml',
        costPerServe: '$1.27',
      },
      {
        name: 'Guinness 0%',
        text: 'A 0.44 L serve of Guinness Draught 0% for guests who want a stout without alcohol.',
        glass: 'Pint glass · 440 ml',
        costPerServe: '$3.09',
      },
    ],
    notes: {
      h2: 'Notes for buyers',
      paragraphs: [
        'Tanqueray 0.0% has a minimum order of 6 bottles at $17.88 each. A 0.7 L bottle gives about fourteen 50 ml serves.',
        "Ready-made options are also available: King's Bridge Gin & Basil (7% ABV, $0.78 for 0.5 L) and Smirnoff Ice Original (4% ABV, $2.50 for 0.275 L).",
      ],
    },
    callout: {
      title: 'Looking for alcohol-free options?',
      text: 'Browse non-alcoholic drinks and low-ABV bottles on B2bar.',
      button: 'Browse low and no alcohol',
      href: '/products?category=LOW_ALCOHOL_DRINKS',
    },
    products: [
      {
        sku: 'J6293',
      },
      {
        sku: 'R5342',
      },
      {
        sku: 'S6084',
      },
    ],
    related: [
      'spritz-season',
      'gin-and-tonic-three-ways',
      'grab-and-go-cans-and-bottles',
    ],
    seo: {
      title: 'Low and no: the zero-proof list | B2bar',
      description:
        'Five zero-proof and low-ABV serves with cost per serve, built from bottles in the B2bar catalog.',
    },
    disclaimer:
      'Product photos and brand names are shown for illustration and belong to their respective owners. Please drink responsibly.',
  },
  {
    slug: 'bar-basics-style-in-the-details',
    category: 'Barware guide',
    title: 'Style in the Details: bar basics',
    standfirst:
      'A shaker, a muddler, an ice bucket and a tray cost about $61 together. Here is what each one does and how glassware changes the drink. The same drink served in a good glass is easier to charge for and easier to photograph, so start with the tools at the station where drinks are made and add glassware as the menu grows. Every item below is in the catalog today.',
    publishedAt: '2026-11-20',
    readMinutes: 4,
    hero: {
      image: 'bar-basics-hero',
      alt: 'A shaker, muddler, ice bucket and crystal glasses laid out on a dark surface',
      src: '/discover/bar-basics-hero.webp',
    },
    takeaways: [
      {
        title: 'A starter kit for about $61',
        text: 'Shaker, muddler, ice bucket and tray together cost $61.21 at catalog prices.',
      },
      {
        title: 'Glassware changes the order',
        text: 'The same drink served in a good glass is easier to charge for and easier to photograph.',
      },
      {
        title: 'Buy for the station, not the shelf',
        text: 'Put the tools where the drinks are made so that service stays quick.',
      },
    ],
    sections: [
      {
        h2: 'The tools that do the work',
        paragraphs: [
          'A Boston shaker, a wooden muddler and an ice bucket cover most of the prep on a bar. The shaker handles anything that needs chilling and mixing, the muddler releases mint, lime and sugar, and the bucket keeps ice within reach.',
          'A non-slip serving tray is the least glamorous item on the list and one of the most useful: it carries a full round of drinks without spills.',
        ],
      },
    ],
    servesHeading: 'What to buy first',
    servesIntro: 'Every item below is in the catalog today.',
    serves: [
      {
        name: 'Professional Boston Shaker',
        text: 'The two-part shaker for chilling and mixing. $18.85.',
        glass: 'Bar tool',
        costPerServe: '$18.85',
      },
      {
        name: 'Wooden Muddler',
        text: 'For herbs, citrus and sugar in the glass. $8.00.',
        glass: 'Bar tool',
        costPerServe: '$8.00',
      },
      {
        name: 'Stainless Steel Ice Bucket',
        text: 'Keeps ice at the station through service. $25.00.',
        glass: 'Chiller',
        costPerServe: '$25.00',
      },
      {
        name: 'Non-Slip Serving Tray, black',
        text: 'Carries a round of drinks without sliding. $9.36.',
        glass: 'Serving gear',
        costPerServe: '$9.36',
      },
    ],
    notes: {
      h2: 'Notes for buyers',
      paragraphs: [
        'For glassware, the catalog has Crystal Whiskey Glasses (set of 2, $15.00) and Bordeaux Wine Glasses ($30.00). A large wine glass is also the natural home for a spritz.',
        "For decoration, the Neon Bar Sign 'Cheers' costs $39.69 and works as a back-bar accent. Stock is limited, so check availability before you plan around it.",
      ],
    },
    callout: {
      title: 'Equipping the bar?',
      text: 'Browse bar tools, glassware and serving gear on B2bar.',
      button: 'Browse barware',
      href: '/products?category=BARWARE_ACCESSORIES',
    },
    products: [
      {
        sku: 'H9488',
      },
      {
        sku: 'U2054',
      },
      {
        sku: 'T2792',
      },
      {
        sku: 'W1432',
      },
      {
        sku: 'C4489',
      },
      {
        sku: 'S3919',
      },
    ],
    related: [
      'spritz-season',
      'irish-evening-whiskey-cream-stout',
      'gin-and-tonic-three-ways',
    ],
    seo: {
      title: 'Style in the Details: bar basics | B2bar',
      description:
        'Shaker, muddler, ice bucket, tray and glassware: a bar starter kit with prices from the B2bar catalog.',
    },
    disclaimer:
      'Product photos and brand names are shown for illustration and belong to their respective owners.',
  },
  {
    slug: 'grab-and-go-cans-and-bottles',
    category: 'Menu ideas',
    title: 'Grab-and-go: cans and bottles',
    standfirst:
      'Ready-to-drink cans and bottled beer need no prep and no glassware. Here is what to stock, what a unit costs and what the first order looks like. Cans and bottles go straight from the fridge to the guest, which helps in the busy hour, and beer is ordered by the case, so plan cooler space first.',
    publishedAt: '2026-11-12',
    readMinutes: 4,
    hero: {
      image: 'grab-and-go-hero',
      alt: 'Beer bottles and cans chilling in ice on a bar counter',
      src: '/discover/grab-and-go-hero.webp',
    },
    takeaways: [
      {
        title: 'No prep, no glass',
        text: 'Cans and bottles go straight from the fridge to the guest, which helps in the busy hour.',
      },
      {
        title: 'Cans start from $0.78',
        text: "King's Bridge Gin & Basil is $0.78, while Gordon's G&T and Jack Daniel's & Cola are $3.00 and $3.50.",
      },
      {
        title: 'Beer is ordered by the case',
        text: 'Corona Extra and Guinness Original have a 24-bottle minimum, so plan cooler space.',
      },
    ],
    sections: [
      {
        h2: 'Where cans earn their place',
        paragraphs: [
          'Cans work at events, terraces and quiet shifts, where a full cocktail does not make sense. A guest can order in seconds, and the serve is the same every time.',
          'A mixed fridge of one gin serve, one whiskey and cola, one alcopop and one lager covers most tastes with four SKUs.',
        ],
      },
    ],
    servesHeading: 'What to put in the fridge',
    servesIntro: 'Catalog prices per unit.',
    serves: [
      {
        name: "Jack Daniel's & Coca-Cola",
        text: 'Whiskey and cola, 0.33 L, 5% ABV. No minimum order.',
        glass: 'Can · 330 ml',
        costPerServe: '$3.50',
      },
      {
        name: "Gordon's Gin & Tonic",
        text: 'Gin and tonic, 0.25 L, 5% ABV. No minimum order.',
        glass: 'Can · 250 ml',
        costPerServe: '$3.00',
      },
      {
        name: 'Smirnoff Ice Original',
        text: 'Citrus alcopop, 0.275 L, 4% ABV.',
        glass: 'Bottle · 275 ml',
        costPerServe: '$2.50',
      },
      {
        name: "King's Bridge Gin & Basil",
        text: 'A gin and basil ready drink, 0.5 L, 7% ABV.',
        glass: 'Bottle · 500 ml',
        costPerServe: '$0.78',
      },
      {
        name: 'Corona Extra',
        text: 'Light lager, 0.33 L, 4.5% ABV. Minimum order 24 bottles.',
        glass: 'Bottle · 330 ml',
        costPerServe: '$7.00',
      },
      {
        name: 'Guinness Original',
        text: 'Dark beer, 0.33 L, 5% ABV. Minimum order 24 bottles.',
        glass: 'Bottle · 330 ml',
        costPerServe: '$8.00',
      },
    ],
    notes: {
      h2: 'Notes for buyers',
      paragraphs: [
        'The first case of Corona Extra is $168.00 (24 bottles at $7.00) and the first case of Guinness Original is $192.00 (24 bottles at $8.00). The cans have no minimum order, so they are the easy way to test demand.',
        'Check the stock figure on each product before you order: cans are in good supply, while some lines run lower.',
      ],
    },
    callout: {
      title: 'Stocking the fridge?',
      text: 'Browse low-alcohol drinks, cocktails in cans and beer on B2bar.',
      button: 'Browse ready-to-drink',
      href: '/products?category=LOW_ALCOHOL_DRINKS',
    },
    products: [
      {
        sku: 'E8933',
      },
      {
        sku: 'L2527',
      },
      {
        sku: 'X4240',
      },
      {
        sku: 'D6945',
      },
      {
        sku: 'A5704',
      },
      {
        sku: 'J7507',
      },
    ],
    related: [
      'gin-and-tonic-three-ways',
      'low-and-no-zero-proof-list',
      'irish-evening-whiskey-cream-stout',
    ],
    seo: {
      title: 'Grab-and-go: cans and bottles | B2bar',
      description:
        'Ready-to-drink cans and bottled beer: unit prices, minimum orders and what a first order costs.',
    },
    disclaimer:
      'Product photos and brand names are shown for illustration and belong to their respective owners. Please drink responsibly.',
  },
];

export { articles };
