export const shortStudies = {
  qshelter: {
    title: 'A clearer path to', emphasis: 'owning a home.',
    intro: 'I designed the web experience for Quickshelter Limited’s Nigerian mortgage platform, from checking a monthly payment to tracking a loan.',
    cover: 'QShelter property listing with photographs, ownership details and payment options',
    role: 'Product Designer · Web co-lead',
    credit: 'I co-led design with Iluezi-Ogbaudu Onowomano, who owned mobile. We shared components across platforms. I owned the website and web app, including the buyer dashboard, and contributed to the other four dashboards.',
    chapters: [
      {
        id: 'eligibility', label: 'Affordability', title: 'Can I afford this home?',
        intro: 'A listing price tells a buyer very little about the monthly commitment. I designed the calculator to explain each input and show eligibility alongside the estimated payment.',
        screens: [['calculator', 'Buyers could include several income sources, a useful option for people earning outside a regular payroll.']],
      },
      {
        id: 'listing', label: 'Listing details', title: 'What can I verify?',
        intro: 'A buyer comparing homes needs to know who posted the property and which documents it has. I put those details beside the decision to pay outright, apply for a mortgage or use a contribution plan.',
        screens: [['property', 'The listing groups completion status, Certificate of Occupancy and developer details with the property photographs.']],
      },
      {
        id: 'tracker', label: 'Loan progress', title: 'Who has the application now?',
        intro: 'The developer, lender, pension administrator and legal team each handle part of the purchase. I brought their handoffs into a single timeline so buyers could see what had happened and what they were waiting for.',
        screens: [['dashboard', 'Dates and typical waiting times distinguish completed steps from pending disbursement. The property list separates homes being financed from homes already owned.']],
      },
      {
        id: 'delivery', label: 'What shipped', title: 'From estimate to application',
        intro: 'QShelter launched with the application tracker and support for multiple income sources. Those features carried two questions through the web experience — what can I pay, and what happens next?',
        reflection: 'I worked from client and stakeholder requirements. I’d ask first-time buyers to walk through a pending application with a lender and listen for where their expectations differ.',
      },
    ],
  },
  naijafxrates: {
    title: 'The naira,', emphasis: 'at a glance.',
    intro: 'I redesigned a currency dashboard so people could check today’s exchange rate and see which way it was moving.',
    cover: 'Cash and wire rate controls above the naira rate table in dark and light themes',
    role: 'Product Designer · Website redesign',
    credit: 'I redesigned the desktop and mobile site for Canary Point, including both themes and the alert subscription flow. Kalu handled backend development.',
    chapters: [
      {
        id: 'comparison', label: 'Before & after', title: 'Two questions, one view',
        intro: 'On the original site, readers had to scroll between the table and a chart covering almost a year. I put them side by side on desktop and shortened the default range to seven days.',
        screens: [['before-after', 'The original chart on the left drops to zero at one point. On the right, the shorter window makes daily changes easier to distinguish.']],
      },
      {
        id: 'markets', label: 'Cash & wire', title: 'The rate depends on the transfer',
        intro: 'Cash and wire rates can differ considerably. I made the market a choice at the top of the table, with separate lines for buying and selling on the chart.',
        screens: [
          ['themes', 'The dashboard keeps the same order in both themes. A range menu lets readers look further back.'],
          ['mobile', 'On a phone, I prioritised the numbers first and the trend immediately below.'],
        ],
      },
      {
        id: 'alerts', label: 'Rate alerts', title: 'Ask for details at the right moment',
        intro: 'A large form at the bottom of the old page competed with the rates. I replaced it with a short invitation. Only readers who choose to subscribe see the three fields.',
        screens: [['subscribe', 'The form opens over the rates dashboard, keeping the market view in place.']],
      },
      {
        id: 'feedback', label: 'Trader feedback', title: 'What traders reported',
        intro: 'The redesign shipped with cash and wire tabs, both themes and rate alerts. In the reported feedback, 75% of traders said the alerts helped them make better-informed decisions.',
        reflection: 'I based the redesign on the existing site and client requirements. I’d compare how a trader and someone making an occasional transfer check the same rate on a phone.',
      },
    ],
  },
  zygomed: {
    title: 'From a favourite brand', emphasis: 'to the final total.',
    intro: 'I designed a storefront and mobile app for shopping across African fashion, beauty and lifestyle brands.',
    cover: 'Zygomed checkout on a laptop beside the mobile app welcome screen',
    role: 'Sole Product Designer · Web and app',
    credit: 'I designed shopping, accounts and beauty appointment booking for Dr. Emilia’s store. Tolu Araba represented the client as product manager. Allen worked on the frontend and Michael on the backend.',
    chapters: [
      {
        id: 'discovery', label: 'Discovery', title: 'Start with a label or a category',
        intro: 'Some shoppers already know the brand they trust. Others arrive looking for a type of product. I gave both a way into the catalogue and offered alternatives when a search came up empty.',
        screens: [
          ['landing', 'The storefront brings featured brands, sales and categories together.'],
          ['empty-search', 'An unsuccessful search leads into recommended products.'],
        ],
      },
      {
        id: 'payment', label: 'Checkout', title: 'What will it cost to get this home?',
        intro: 'I showed the price and delivery terms on the product page. At checkout, shoppers could choose their delivery partner and see the fee alongside tax and discounts before paying.',
        screens: [['checkout', 'Each line of the order summary explains how the total was calculated.']],
      },
      {
        id: 'loyalty', label: 'Mobile loyalty', title: 'What are my points worth?',
        intro: 'A points balance alone leaves shoppers guessing. I paired ZY Points with their naira value and expiry date so someone returning to the app could decide when to use them.',
        screens: [['mobile', 'The original app board follows the shopper from a category introduction through checkout to ZY Points.']],
      },
      {
        id: 'store', label: 'Store launch', title: 'A live store and a measurement gap',
        intro: 'The store launched. The clearest feedback I received was from the product manager, who had worked with me on the client requirements.',
        quote: true,
        reflection: 'I didn’t have sales or engagement figures after launch. I’d agree on how to measure checkout completion and repeat purchases with the client before the next release.',
      },
    ],
  },
  'sociall-ai': {
    title: 'A little more than', emphasis: 'a first impression.',
    intro: 'A dating concept built around personality raised a design question. How much should someone have to share before they can get started?',
    cover: 'Sociall.ai’s dark landing page introducing a personality-led dating concept',
    role: 'Sole Product Designer · Responsive web',
    credit: 'I designed the landing page and web app from founder Thibaut Segeral’s brief, working with Ralph François on product management and Kalu on full-stack development.',
    chapters: [
      {
        id: 'promise', label: 'The invitation', title: 'Explain the extra questions',
        intro: 'The founder’s idea was to use AI and behavioural science to suggest matches based on personality. Before asking for personal details, I used the landing page to explain why interests and values would matter.',
        screens: [['landing', 'One sign-up action sits alongside the concept’s promises around compatibility, privacy and respect.']],
      },
      {
        id: 'onboarding', label: 'Profile setup', title: 'What can wait until later?',
        intro: 'I split onboarding into one question per screen and limited interests to five. A progress bar shows where the step sits. People can return to their profile for longer tasks such as the personality test.',
        screens: [['app', 'The left screen shows five selected interests. The completion ring on the right shows how much of the profile is finished.']],
      },
      {
        id: 'handoff', label: 'Design handoff', title: 'The question left to test',
        intro: 'I handed the responsive designs to development. The concept remains unlaunched, so the feedback here comes from the founder.',
        quote: true,
        reflection: 'I’d prototype the first few questions with a small group of daters. Would they choose to spend more time on a profile before seeing a potential match?',
      },
    ],
  },
}
