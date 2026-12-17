export type PillarSlug =
  | 'express-checkout'
  | 'yue-coins'
  | 'yue-audiences'
  | 'yue-campaigns'
  | 'payment-gateway'
  | 'yue-banners'
  | 'yue-cart-drawer'
  | 'revenue-triggers'
  | 'spending-rewards'
  | 'product-bundling'
  | 'yue-logins';

export type PillarTheme =
  | 'violet'
  | 'amber'
  | 'teal'
  | 'rose'
  | 'sky'
  | 'blue'
  | 'orange'
  | 'purple'
  | 'indigo'
  | 'emerald'
  | 'cyan';

export interface PillarCapability {
  title: string;
  desc: string;
  merchantBenefit: string;
}

export interface PillarStep {
  stepTitle: string;
  stepDetail: string;
}

export interface PillarUseCase {
  scenario: string;
  targetAudience: string;
  execution: string;
}

export interface PillarFact {
  attribute: string;
  specification: string;
}

export interface PillarFaq {
  question: string;
  answer: string;
}

export interface PillarData {
  id: string;
  slug: PillarSlug;
  order: number;
  name: string;
  tagline: string;
  theme: PillarTheme;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  heroHeadline: string;
  heroSubheadline: string;
  hidePlanLink?: boolean;
  customOfferDescription?: string;
  whatIsHeading?: string;
  geoDirectAnswer: string;
  whyItMattersHeading?: string;
  whyItMatters: string;
  howItWorksHeading?: string;
  outcomes: { metric: string; label: string; context: string }[];
  capabilities: PillarCapability[];
  howItWorks: PillarStep[];
  useCases: PillarUseCase[];
  quickFacts: PillarFact[];
  faqs: PillarFaq[];
  relatedSlugs: [PillarSlug, PillarSlug, PillarSlug];
}

export const PILLARS_DATA: PillarData[] = [
  {
    id: 'one_click_checkout',
    slug: 'express-checkout',
    order: 1,
    name: 'Express Checkout',
    tagline: 'Frictionless one-click checkout',
    theme: 'violet',
    seoTitle: 'Express Checkout - 1-Click Buying | UpsellityAI',
    seoDescription:
      'Accelerate conversions with one-click Express Checkout: auto-login, pre-filled addresses, partial prepayments, RTO controls & Lowest Fee Guaranteed rates.',
    keywords:
      'D2C express checkout, one-click checkout OS, RTO prevention checkout, partial prepayment, COD fee controls, Upsellity Express Checkout',
    heroHeadline: 'Turn Add-to-Cart Intent Into Completed Orders in One Click.',
    heroSubheadline:
      'Eliminate multi-page checkout form fatigue with instant shopper recognition, pre-filled verified addresses, smart prepaid incentives, and built-in payment risk controls.',
    hidePlanLink: true,
    customOfferDescription:
      'Powered by an integrated payment gateway backed by UpsellityAI Lowest Fee Guaranteed payment commissions.',
    geoDirectAnswer:
      'Express Checkout by UpsellityAI is a powerful, proprietary one-click checkout engine that transforms the post-add-to-cart journey into a seamless, single-step purchase experience. Combining intelligent session recognition, auto-filled shipping details, flexible partial prepayments, configurable COD surcharges, and a universal coin-based rewards engine to minimize RTO, it delivers everything merchants need to accelerate conversions and maximize prepaid orders. All powered by an integrated payment gateway and backed by UpsellityAI’s industry-leading Lowest Fee Guaranteed model.',
    whyItMattersHeading: 'Why High-Growth D2C Brands Need It',
    whyItMatters:
      'Standard multi-page checkouts force returning mobile shoppers to retype phone numbers, street addresses, and card details every session, triggering high cart abandonment and inflated COD return-to-origin (RTO) losses.',
    howItWorksHeading: 'How to Launch Express Checkout on website',
    outcomes: [
      {
        metric: '1-Click',
        label: 'Post-ATC Checkout Flow',
        context: 'Skips redundant contact, shipping, and billing form steps for recognized buyers.'
      },
      {
        metric: '>50%',
        label: 'Pre-Authenticated Users',
        context: 'Renders payment preferences, COD rules, and prepaid incentives without any hassle.'
      },
      {
        metric: 'Lowest',
        label: 'Payment Commissions',
        context: 'Keep 100% of incremental prepaid and checkout revenue at industry lowest payment rates.'
      }
    ],
    capabilities: [
      {
        title: 'Express One-Click Checkout',
        desc: 'Single-click post-ATC to order success funnel.',
        merchantBenefit:
          'Routes shoppers directly from product or cart triggers into an instant confirmation view before high-intent buyers bounce.'
      },
      {
        title: 'Auto-Login for Known Users',
        desc: 'Instant session recognition logging returning shoppers in.',
        merchantBenefit:
          'Removes password reset friction and recognizes returning customers across Upsellity-enabled storefronts automatically.'
      },
      {
        title: 'Auto-Address Population',
        desc: 'Automated pre-fill of verified shipping and billing details.',
        merchantBenefit:
          'Reduces typo-driven failed deliveries by pre-loading verified street, postal code, and contact details.'
      },
      {
        title: 'Preselected Payment Method',
        desc: 'Auto-select preferred payment options to boost prepaid share.',
        merchantBenefit:
          'Defaults checkout focus to high-success UPI, wallet, or card rails rather than risky Cash-on-Delivery.'
      },
      {
        title: 'Partial Prepayments',
        desc: 'Pay partially upfront for instant discounts, balance on delivery.',
        merchantBenefit:
          'Captures buyer commitment with an upfront partial token payment while letting cautious shoppers pay the remainder upon delivery.'
      },
      {
        title: 'COD Fee Mechanisms',
        desc: 'Configurable COD surcharges lifting AOV and prepaid orders.',
        merchantBenefit:
          'Recovers courier COD handling costs and nudges price-sensitive buyers to switch to instant prepaid checkout.'
      },
      {
        title: 'RTO Prevention Engine',
        desc: 'Proactive risk controls reducing return-to-origin orders.',
        merchantBenefit:
          'Flags suspicious addresses or repeat-RTO patterns prior to dispatch so fulfillment teams avoid wasted reverse-logistics fees.'
      },
      {
        title: 'Inbuilt Payment Gateway',
        desc: 'Competitive-rate gateway integration built directly into checkout.',
        merchantBenefit:
          'Connects checkout UI and payment processing natively without stitching fragile third-party scripts.'
      }
    ],
    howItWorks: [
      {
        stepTitle: 'Connect Your Store & Payment Gateway',
        stepDetail:
          'Seamlessly integrate UpsellityAI with your Shopify storefront, activate the Express Checkout trigger within your theme or cart drawer, and connect your payment gateway to get started.'
      },
      {
        stepTitle: 'Customize Your Checkout & RTO Strategy',
        stepDetail:
          'Set up COD charges, partial prepayment rules, instant prepaid discounts, and cohort-based checkout experiences from a centralized Control Center.'
      },
      {
        stepTitle: 'Automate Recognition & Drive One-Click Conversions',
        stepDetail:
          'Automatically recognize returning shoppers, retrieve verified customer details, pre-fill shipping addresses, and surface preferred payment options for a frictionless, one-click purchase experience.'
      }
    ],
    useCases: [
      {
        scenario: 'Converting Paid Social Mobile Traffic',
        targetAudience: 'First-time mobile ad clicks on Instagram or Meta',
        execution:
          'Auto-populates saved network profiles where matched, applies instant prepaid perks, and skips manual address typing across every browser (including in-app browsers).'
      },
      {
        scenario: 'Shifting Heavy-COD Regions to Prepaid',
        targetAudience: 'High-RTO postal zones and Cash-on-Delivery repeaters',
        execution:
          'Displays a transparent COD surcharge alongside an instant prepaid or partial-prepayment incentive to secure upfront commitment.'
      },
      {
        scenario: 'VIP Flash Drop Checkouts',
        targetAudience: 'Returning loyalists from Yue Audiences',
        execution:
          'Combines instant auto-login, preselected payment method, and one-click order confirmation during peak traffic.'
      }
    ],
    quickFacts: [
      { attribute: 'Platform Compatibility', specification: 'Any Shopify storefronts' },
      { attribute: 'Primary Conversion Goal', specification: 'Faster checkout completion & higher prepaid order share' },
      { attribute: 'RTO Controls', specification: 'Preselected prepaid rails, COD fees, partial prepayments & risk checks' },
      { attribute: 'Testing & Rollouts', specification: 'A/B test checkout versions & percentage rollouts by audience cohort' },
      { attribute: 'Revenue Commission', specification: 'Lowest Fee Guaranteed' }
    ],
    faqs: [
      {
        question: 'Does Express Checkout work alongside the Yue Cart Drawer?',
        answer:
          'Yes. Express Checkout connects directly to the Yue Cart Drawer so shoppers can stack bundles, unlock milestone gifts, apply coupons, and launch into one-click checkout seamlessly.'
      },
      {
        question: 'How does Upsellity Express Checkout reduce Return-to-Origin (RTO)?',
        answer:
          'It combines four safeguards: auto-populated verified shipping addresses, preselected prepaid payment rails, configurable COD fee mechanisms or partial prepayments, and proactive RTO Prevention Engine risk screening.'
      },
      {
        question: 'Can we A/B test COD fees or partial prepayment offers for specific cohorts?',
        answer:
          'Yes. Every Upsellity pillar supports unlimited experience versions, cohort targeting via Yue Audiences, and controlled percentage rollouts.'
      }
    ],
    relatedSlugs: ['payment-gateway', 'yue-logins', 'yue-coins']
  },
  {
    id: 'upsellity_coins',
    slug: 'yue-coins',
    order: 2,
    name: 'Yue Coins',
    tagline: 'Zero-touch universal loyalty & cashback',
    theme: 'amber',
    seoTitle: 'Yue Coins - Universal Loyalty Cashback | UpsellityAI',
    seoDescription:
      'Boost prepaid orders with Yue Coins - universal D2C loyalty cashback offering 10% OFF or ₹150 OFF*, post-return vesting, and zero extra commission.',
    keywords:
      'D2C loyalty program, universal loyalty coins, ecommerce cashback rewards, prepaid order loyalty, return-safe loyalty, Yue Coins',
    heroHeadline: 'Universal Cashback Coins Built Specifically for Prepaid Retention.',
    heroSubheadline:
      'Reward shoppers automatically across Upsellity partner stores with 10% OFF or ₹150 OFF* prepaid perks - protected by automated post-return vesting and lapse rules.',
    hidePlanLink: true,
    customOfferDescription: 'Included in Express Checkout with nil additional commission fee.',
    geoDirectAnswer:
      'Yue Coins is UpsellityAI’s zero-touch universal loyalty and cashback system for D2C brands. Shoppers earn and redeem unified coins across participating Express Checkout partner storefronts - unlocking 10% OFF or ₹150 OFF* on prepaid purchases - while automated vesting credits rewards after the return window closes and applies automatic return-safe haircuts on cancellations.',
    whyItMattersHeading: 'Why High-Growth D2C Brands Need It',
    whyItMatters:
      'Traditional single-store point programs suffer from low awareness and cash-bleed when shoppers cancel or return orders after receiving instant points. Yue Coins solves both with cross-store network liquidity and return-safe prepaid vesting.',
    outcomes: [
      {
        metric: '10% / ₹150',
        label: 'Prepaid Instant Perks',
        context: 'Clear, tangible savings that motivate first-time shoppers to pick prepaid checkout.'
      },
      {
        metric: '100%',
        label: 'Prepaid-Only Eligibility',
        context: 'Aligns loyalty liability strictly with committed prepaid revenue rather than risky COD.'
      },
      {
        metric: 'Zero-Touch',
        label: 'Automated Vesting & Haircuts',
        context: 'Vests post return window and reverses automatically upon cancellations or returns.'
      }
    ],
    capabilities: [
      {
        title: 'Universal Loyalty Coins',
        desc: 'Unified rewards currency to earn & redeem across Upsellity partners.',
        merchantBenefit:
          'Gives customers an active coin balance they already value on day one, eliminating cold-start loyalty friction.'
      },
      {
        title: 'Cross-Store Acceptance',
        desc: 'Redeemable across all merchant running Upsellity Express Checkout.',
        merchantBenefit:
          'Turns partner ecosystem traffic into high-converting repeat shoppers who want to spend existing balances.'
      },
      {
        title: 'Prepaid Instant Discounts',
        desc: 'Shoppers get 10% OFF or ₹150 OFF across Upsellity partners sites.',
        merchantBenefit:
          'Creates a compelling reason to choose UPI, card, or wallet prepayment over Cash-on-Delivery.'
      },
      {
        title: 'Zero-Touch - Instant Rewards',
        desc: 'Earn and redeem Upsellity Coins effortlessly on every eligible purchase.',
        merchantBenefit:
          'Requires no coupon hunting, manual tier administration, or support tickets from customers.'
      },
      {
        title: 'Automated Vesting',
        desc: '10% or ₹150 coins credited automatically post return window.',
        merchantBenefit:
          'Protects store margins by holding earned coins until the order’s eligible return period safely clears.'
      },
      {
        title: 'Automated Prepaid Growth',
        desc: '100% prepaid orders, reduces RTO, no manual effort needed.',
        merchantBenefit:
          'Systematically shifts store order mix toward prepaid payments while lowering operational overhead.'
      },
      {
        title: 'Return-Safe Lapsing',
        desc: 'Prepaid-only coins with automatic haircut on returns or cancels.',
        merchantBenefit:
          'Prevents reward abuse or margin leakage whenever a shopper cancels or initiates a return.'
      }
    ],
    howItWorks: [
      {
        stepTitle: 'Activate Yue Coins With Express Checkout',
        stepDetail:
          'Enable Yue Coins inside Upsellity Control Center so prepaid checkout and Yue Logins display live coin eligibility.'
      },
      {
        stepTitle: 'Shoppers Redeem or Earn Prepaid Incentives',
        stepDetail:
          'Eligible buyers redeem existing balances or claim 10% OFF / ₹150 OFF* prepaid perks right inside Express Checkout.'
      },
      {
        stepTitle: 'Automated Post-Return Vesting & Protection',
        stepDetail:
          'Coins stay pending during your return window and automatically vest upon completion or undergo automatic haircut if returned.'
      }
    ],
    useCases: [
      {
        scenario: 'Converting First-Time Visitors to Prepaid Buyers',
        targetAudience: 'Shoppers hesitating between COD and prepaid checkout',
        execution:
          'Highlights instant prepaid coin redemption and post-order coin earnings inside Express Checkout.'
      },
      {
        scenario: 'Acquiring Cross-Brand Network Shoppers',
        targetAudience: 'High-frequency D2C buyers holding balances from partner brands',
        execution:
          'Auto-login via Yue Logins surfaces redeemable coin balances immediately on storefront arrival.'
      },
      {
        scenario: 'Post-Purchase Retention Without Margin Leakage',
        targetAudience: 'Apparel, beauty, and lifestyle stores managing frequent size returns',
        execution:
          'Automated vesting holds coins until the return window clears and trims credits on returned SKUs.'
      }
    ],
    quickFacts: [
      { attribute: 'Reward Scope', specification: 'Universal network across participating Express Checkout stores' },
      { attribute: 'Prepaid Incentive Mechanics', specification: '10% OFF or ₹150 OFF* instant prepaid perks & post-order credits' },
      { attribute: 'Margin Safeguards', specification: 'Prepaid-only rules, post-return vesting & automatic return haircuts' },
      { attribute: 'Shopper Visibility', specification: 'Real-time balance & history inside Yue Logins Consolidated Order Hub' },
      { attribute: 'Commission Fee', specification: 'Nil, included in Express Checkout' }
    ],
    faqs: [
      {
        question: 'How do Yue Coins protect margins if a customer returns an order?',
        answer:
          'Yue Coins uses Automated Vesting and Return-Safe Lapsing: coins credit automatically only after your store’s return window expires, and an automatic haircut removes rewards on cancelled or returned items.'
      },
      {
        question: 'Do customers need to manage loyalty coupon codes manually?',
        answer:
          'No. Yue Coins delivers Zero-Touch instant rewards directly inside Express Checkout and syncs balances automatically inside the Yue Logins hub.'
      },
      {
        question: 'Where can buyers track their Yue Coins balance?',
        answer:
          'Shoppers can inspect real-time balances, credit history, and redemptions anytime through the Unified Coin & Rewards View in Yue Logins.'
      }
    ],
    relatedSlugs: ['express-checkout', 'yue-logins', 'spending-rewards']
  },
  {
    id: 'upsellity_audiences',
    slug: 'yue-audiences',
    order: 3,
    name: 'Yue Audiences',
    tagline: 'Create 600+ type customer cohorts',
    theme: 'teal',
    seoTitle: 'Yue Audiences - 600+ Customer Cohorts | UpsellityAI',
    seoDescription:
      'Build 600+ behavioral D2C customer cohorts with anonymous tracking, identity resolution, AI prompt segmentation, and live sync across your storefront OS.',
    keywords:
      'D2C customer segmentation, ecommerce customer cohorts, anonymous user tracking, identity resolution ecommerce, AI audience builder',
    heroHeadline: 'Segment 600+ Behavioral Cohorts - Even Before Shoppers Log In.',
    heroSubheadline:
      'Unify anonymous browsing signals, UTM parameters, cart values, and order history with AI prompt segmentation, then push cohorts straight into every Upsellity experience.',
    geoDirectAnswer:
      'Yue Audiences is UpsellityAI’s behavioral cohort engine capable of generating 600+ distinct ecommerce customer segments. It combines anonymous user tracking and cross-session identity resolution with unlimited attributes and parameters rule combinations (UTMs, cart value, session depth, order history and many more), an AI Prompt List Builder, automated pre-defined lists, segment-level conversion/AOV analytics, and direct synchronization across all storefront OS experiences and Yue Campaigns.',
    whyItMattersHeading: 'Why High-Growth D2C Brands Need It',
    whyItMatters:
      'Showing the exact same discount, banner, or checkout nudge to paid-ad browsers, loyal VIPs, and bargain hunters destroys margin and depresses conversion rates. Most stores lack real-time segmentation that binds storefront UX directly to behavioral intent.',
    howItWorksHeading: 'How Yue Audiences Launches on D2C Brand Sites',
    outcomes: [
      {
        metric: '600+',
        label: 'Supported Cohort Types',
        context: 'Combine UTMs, geography, cart thresholds, session signals, and order counts.'
      },
      {
        metric: '1-Prompt',
        label: 'AI List Creation',
        context: 'Describe the shopper group you want in plain English and generate ready-to-target rules.'
      },
      {
        metric: '100%',
        label: 'Cross-Pillar Sync',
        context: 'Attach any segment directly to banners, cart drawers, nudges, checkout, and campaigns.'
      }
    ],
    capabilities: [
      {
        title: 'Anonymous User Tracking',
        desc: 'Trackable audience lists for anonymous and known visitors.',
        merchantBenefit:
          'Personalizes banners, nudges, and cart incentives for the 90%+ of storefront traffic that has not logged in yet.'
      },
      {
        title: 'Identity Resolution',
        desc: 'Merge anonymous user behavior into user profiles regardless of login.',
        merchantBenefit:
          'Connects early anonymous browsing sessions with verified contacts the moment a shopper identifies at checkout or OTP login.'
      },
      {
        title: 'Unlimited Rule Configurations',
        desc: 'Combine UTMs, cart value, order, sessions, etc. into infinite segments.',
        merchantBenefit:
          'Targets nuanced scenarios - like Meta traffic from specific cities holding carts above $80 without prior orders.'
      },
      {
        title: 'AI Prompt List Builder',
        desc: 'Generate targeted audience lists from a single prompt.',
        merchantBenefit:
          'Saves marketing teams hours of nested boolean filter building when launching seasonal or flash drops.'
      },
      {
        title: 'Audience Performance Insights',
        desc: 'Track segment size, reachability, conversion rate, orders, and AOV.',
        merchantBenefit:
          'Reveals which segments actually generate net-new AOV and reachability across email, SMS, and WhatsApp.'
      },
      {
        title: 'Segment-to-Version Targeting',
        desc: 'Attach audience segments directly to every Upsellity products.',
        merchantBenefit:
          'Serves tailored cart drawers, spending milestones, and checkout offers per segment without duplicating Shopify themes.'
      },
      {
        title: 'Captured Contact Triggers',
        desc: 'Activate Discounts, SMS, WhatsApp, Email triggers from captured list.',
        merchantBenefit:
          'Routes newly captured segment entrants straight into automated recovery and retention messaging flows.'
      }
    ],
    howItWorks: [
      {
        stepTitle: 'Capture Real-Time Storefront & UTM Signals',
        stepDetail:
          'Yue Audiences tracks anonymous browsing depth, traffic source UTMs, cart composition, and repeat history natively on Shopify.'
      },
      {
        stepTitle: 'Build Cohorts Manually or via AI Prompt',
        stepDetail:
          'Select from 600+ cohort templates, stack unlimited AND/OR rules, or type an AI prompt to isolate your exact target buyers.'
      },
      {
        stepTitle: 'Bind Cohorts to Onsite UX & Offsite Campaigns',
        stepDetail:
          'Link any cohort to specific versions of Yue Cart Drawer, Yue Banners, Express Checkout, or trigger Yue Campaigns automatically.'
      }
    ],
    useCases: [
      {
        scenario: 'Channel-Specific Ad Landing Experiences',
        targetAudience: 'Shoppers arriving from specific Meta or Google UTM campaigns',
        execution:
          'Matches the ad promise inside Yue Banners and pre-loads matching bundle offers in the cart drawer.'
      },
      {
        scenario: 'VIP Repeat-Buyer Exclusives',
        targetAudience: 'Customers with 2+ completed prepaid orders',
        execution:
          'Hides generic first-order popups and surfaces priority restock bundles and accelerated gift milestones.'
      },
      {
        scenario: 'High-Intent Cart Abandonment Triggers',
        targetAudience: 'Resolved profiles exiting with cart values above threshold',
        execution:
          'Activates automated WhatsApp, SMS, or discount triggers via Captured Contact Triggers.'
      }
    ],
    quickFacts: [
      { attribute: 'Cohort Capacity', specification: '600+ cohort types with unlimited rule combinations' },
      { attribute: 'Identity Engine', specification: 'Anonymous visitor tracking + cross-session identity resolution' },
      { attribute: 'Builder Modes', specification: 'Rule configurator + natural-language AI Prompt List Builder' },
      { attribute: 'Analytics Tracked', specification: 'Segment size, channel reachability, conversion rate, orders & AOV' },
      { attribute: 'Downstream Destinations', specification: 'All Upsellity OS experiences + Yue Campaigns (WhatsApp/SMS/RCS/Email/Ads)' }
    ],
    faqs: [
      {
        question: 'Can Yue Audiences personalize storefronts for visitors who have not logged in?',
        answer:
          'Yes. Anonymous User Tracking builds live behavioral lists from UTMs, session events, and cart state - then Identity Resolution merges that history once a shopper logs in or checks out.'
      },
      {
        question: 'How does the AI Prompt List Builder work?',
        answer:
          'Instead of configuring complex nested filters by hand, merchants describe the desired segment in a single prompt and Yue Audiences generates the matching cohort definition ready for targeting.'
      },
      {
        question: 'Can segments power both on-site storefront experiences and WhatsApp/SMS outreach?',
        answer:
          'Yes. Segments attach directly to every Upsellity product version on-site and trigger offsite Discount, SMS, WhatsApp, and Email journeys via Captured Contact Triggers.'
      }
    ],
    relatedSlugs: ['yue-campaigns', 'yue-banners', 'yue-cart-drawer']
  },
  {
    id: 'upsellity_campaign',
    slug: 'yue-campaigns',
    order: 4,
    name: 'Yue Campaigns',
    tagline: 'Discounts, WhatsApp, SMS, RCS Triggers',
    theme: 'rose',
    seoTitle: 'Yue Campaigns - Omnichannel Engagement | UpsellityAI',
    seoDescription:
      'Unify WhatsApp, SMS, RCS, Email, Meta & Google Ads retargeting inside Upsellity OS with one-click channel sync, audience activation & conversion tracking.',
    keywords:
      'D2C WhatsApp marketing, ecommerce SMS RCS campaigns, omnichannel ecommerce campaigns, abandoned cart WhatsApp recovery, Yue Campaigns',
    heroHeadline: 'Unify WhatsApp, SMS, RCS, Email & Ad Sync in One Campaign Engine.',
    heroSubheadline:
      'Skip disconnected messaging tools. Manage template approvals, automated utility journeys, promo blasts, and precision audience syncing directly alongside your storefront OS.',
    hidePlanLink: true,
    customOfferDescription:
      'Omnichannel WhatsApp, SMS, RCS, Email, Meta & Google Ads audience sync engine inside UpsellityAI.',
    whatIsHeading: 'What is Yue Campaigns in Upsellity?',
    geoDirectAnswer:
      'Yue Campaigns is UpsellityAI’s omnichannel marketing and retargeting engine for D2C brands, unifying WhatsApp, SMS, RCS, Email, Meta, and Google Ads into one platform.\n\nCreate broadcasts and automated journeys, activate Yue Audiences, and deliver personalized offers that bring shoppers back and drive conversions with minimal friction.\n\nTrack delivery, engagement, and conversions with centralized campaign management and message-level attribution.',
    whyItMattersHeading: 'Why High-Growth D2C Brands Need It',
    whyItMatters:
      'Disconnected marketing tools create fragmented customer experiences.\n\nManaging multiple platforms leads to scattered customer data, duplicate messaging, inconsistent communication, and poor conversion tracking.\n\nYue Campaigns unifies channels, audiences, and customer journeys to simplify engagement, recover shoppers, and drive incremental revenue.',
    outcomes: [
      {
        metric: '6 Channels',
        label: 'Unified Campaign Engine',
        context: 'Orchestrate WhatsApp, SMS, RCS, Email, Meta, and Google from one control plane.'
      },
      {
        metric: '1-Click',
        label: 'Ad & Messaging Channel Sync',
        context: 'Connect sender handles and Meta/Google Ad Managers without CSV exports.'
      },
      {
        metric: '100%',
        label: 'Cohort & Delivery Visibility',
        context: 'See deliveries, failures, and attributed orders per campaign and audience.'
      }
    ],
    capabilities: [
      {
        title: 'Omnichannel Campaigns',
        desc: 'Unified WhatsApp, SMS, RCS, Email, Meta, Google engine.',
        merchantBenefit:
          'Coordinates transactional updates, cart recovery, and seasonal drops across the exact channels buyers actually read.'
      },
      {
        title: 'One-Click Channel Sync',
        desc: 'Connect handles and sync Meta or Google Ad Managers instantly.',
        merchantBenefit:
          'Keeps paid retargeting audiences aligned with live store buyers to reduce wasted ad spend.'
      },
      {
        title: 'End-to-End Management',
        desc: 'Handle setup, template approvals, automated journeys together.',
        merchantBenefit:
          'Removes multi-vendor friction by keeping message templates, approvals, and triggers inside one workspace.'
      },
      {
        title: 'Versatile Campaign Flows',
        desc: 'Launch one-time, automated, or recurring utility and promo flows.',
        merchantBenefit:
          'Supports everything from flash sale broadcasts to automated order updates and replenishment nudges.'
      },
      {
        title: 'Precision Audience Sync',
        desc: 'Target any Shopify list or Upsellity audience segment directly.',
        merchantBenefit:
          'Ensures promotional bursts reach high-intent segments rather than unengaged subscribers.'
      },
      {
        title: 'Granular Delivery Analytics',
        desc: 'Track deliveries, failures, and conversions across every campaign.',
        merchantBenefit:
          'Pinpoints carrier drop-offs or template bottlenecks and ties every send directly to completed revenue.'
      }
    ],
    howItWorks: [
      {
        stepTitle: 'Sync Messaging Handles & Ad Accounts in One Click',
        stepDetail:
          'Authorize WhatsApp, SMS, RCS, Email, Meta, and Google Ad Manager handles inside Yue Campaigns.'
      },
      {
        stepTitle: 'Approve Templates & Select Target Segments',
        stepDetail:
          'Submit compliant utility or promotional templates and bind any Shopify customer list or Yue Audiences cohort.'
      },
      {
        stepTitle: 'Launch & Measure Revenue Attribution',
        stepDetail:
          'Deploy one-time blasts or event-driven automated journeys while monitoring delivery rates, failures, and conversions live.'
      }
    ],
    useCases: [
      {
        scenario: 'Automated Abandoned Cart Recovery on WhatsApp & RCS',
        targetAudience: 'Resolved shoppers from Yue Audiences leaving unpurchased carts',
        execution:
          'Sends a rich media cart reminder with dynamic discount incentives linked straight back to Express Checkout.'
      },
      {
        scenario: 'Zero-Waste Paid Ad Suppression & Lookalike Sync',
        targetAudience: 'Recent buyers vs. high-AOV prospects synced to Meta & Google',
        execution:
          'Automatically refreshes Ad Manager audiences so budgets focus on profitable acquisition.'
      },
      {
        scenario: 'Proactive Post-Purchase Utility & Reorder Alerts',
        targetAudience: 'Buyers of consumable SKUs approaching replenishment cycles',
        execution:
          'Schedules recurring automated flows paired with pre-filled checkout links.'
      }
    ],
    quickFacts: [
      { attribute: 'Supported Channels', specification: 'WhatsApp, SMS, RCS, Email, Meta & Google Ad Managers' },
      { attribute: 'Campaign Types', specification: 'One-time promos, automated behavioral triggers & recurring utility flows' },
      { attribute: 'Audience Integration', specification: 'Native sync with Shopify lists & 600+ Yue Audiences cohorts' },
      { attribute: 'Operational Workflow', specification: 'Built-in handle connection & template approval management' },
      { attribute: 'Reporting Depth', specification: 'Message deliveries, failure diagnostics & order conversions' }
    ],
    faqs: [
      {
        question: 'Does Yue Campaigns require separate messaging tools for WhatsApp and SMS?',
        answer:
          'No. Yue Campaigns combines WhatsApp, SMS, RCS, Email, and Meta/Google Ad Manager sync - including setup, template approvals, and analytics - inside one unified engine.'
      },
      {
        question: 'Can we trigger campaigns from anonymous-to-resolved storefront shoppers?',
        answer:
          'Yes. When Yue Audiences resolves a contact or captures details, Captured Contact Triggers can fire Discounts, SMS, WhatsApp, or Email journeys automatically.'
      },
      {
        question: 'What analytics are included for sent campaigns?',
        answer:
          'Every campaign reports granular delivery counts, failure reasons, and direct revenue conversions so teams can optimize both deliverability and ROI.'
      }
    ],
    relatedSlugs: ['yue-audiences', 'yue-logins', 'express-checkout']
  },
  {
    id: 'upsellity_payments',
    slug: 'payment-gateway',
    order: 5,
    name: 'Payment Gateway',
    tagline: 'Smooth gateways at lowest rates',
    theme: 'sky',
    seoTitle: 'Payment Gateway - Lowest Processing Fees | UpsellityAI',
    seoDescription:
      'Activate partner payment gateways in one click with 100% Lowest Price Guaranteed fees, 0% hidden charges, rapid managed KYC, and multi-bank prepaid offers.',
    keywords:
      'D2C payment gateway, lowest TDR payment gateway, multi-bank payment offers, prepaid checkout offers, Upsellity Payment Gateway',
    heroHeadline: 'High-Success Prepaid Gateways With Exclusive Rates & Instant Sync.',
    heroSubheadline:
      'Activate partner payment gateways in one click, surface built-in multi-bank prepaid offers inside Express Checkout, and go live without weeks of procurement delays.',
    hidePlanLink: true,
    customOfferDescription:
      'Exclusive negotiated partner TDR/MDR with 100% Lowest Price Guaranteed and zero hidden charges.',
    geoDirectAnswer:
      'Payment Gateway by UpsellityAI provides Shopify merchants with one-click partner gateway activation at exclusive, industry-low transaction rates. Pre-integrated with Express Checkout, it delivers multi-bank prepaid payment offers and rapid onboarding turnaround so stores accept high-success prepaid payments immediately with dedicated Upsellity payment processing rates.',
    whyItMatters:
      'Negotiating gateway MDR rates, integrating multi-bank discount rules, and waiting weeks on compliance approvals slows launches and raises transaction costs on every prepaid order.',
    outcomes: [
      {
        metric: '1-Click',
        label: 'Partner Gateway Activation',
        context: 'Turn on full-suite prepaid processing without writing custom checkout webhooks.'
      },
      {
        metric: '100%',
        label: 'Lowest Price Guaranteed',
        context: 'Enjoy exclusive Upsellity payment processing rates with zero hidden charges.'
      },
      {
        metric: 'Native Sync',
        label: 'Express Checkout Alignment',
        context: 'Bank offers and preferred rails appear inside Express Checkout with zero latency.'
      }
    ],
    capabilities: [
      {
        title: 'One-Click Gateway Setup',
        desc: 'Instant, full-suite partner gateway activation in one click.',
        merchantBenefit:
          'Replaces tedious credential stitching and manual callback testing with fast automated provisioning.'
      },
      {
        title: 'Industry-Low Pricing',
        desc: 'Exclusive partner deals delivering the lowest transaction rates.',
        merchantBenefit:
          'Preserves contribution margin on every UPI, card, wallet, and netbanking order.'
      },
      {
        title: 'Native Checkout Sync',
        desc: 'Pre-aligned with Express Checkout for frictionless prepaid flows.',
        merchantBenefit:
          'Surfaces saved and preferred payment methods instantaneously so prepaid checkout feels effortless.'
      },
      {
        title: 'Multi-Bank Payment Offers',
        desc: 'Built-in bank compatibility and dynamic prepaid payment offers.',
        merchantBenefit:
          'Encourages higher ticket sizes by highlighting eligible bank cashbacks or instant prepaid deals right at pay time.'
      },
      {
        title: 'Rapid Activation TAT',
        desc: 'Fastest onboarding turnaround so you accept payments immediately.',
        merchantBenefit:
          'Gets new stores and seasonal campaigns processing live prepaid transactions ahead of strict launch deadlines.'
      }
    ],
    howItWorks: [
      {
        stepTitle: 'Select Partner Gateway Inside Control Center',
        stepDetail:
          'Choose your preferred Upsellity partner gateway integration and initiate one-click activation.'
      },
      {
        stepTitle: 'Fast-Track Merchant Verification',
        stepDetail:
          'Complete streamlined KYC with rapid turnaround TAT to unlock negotiated transaction rates.'
      },
      {
        stepTitle: 'Serve Dynamic Bank & Prepaid Offers in Checkout',
        stepDetail:
          'Express Checkout automatically renders preselected payment options and eligible bank offers to maximize prepaid conversions.'
      }
    ],
    useCases: [
      {
        scenario: 'High-AOV Electronics & Luxury Prepaid Conversion',
        targetAudience: 'Shoppers hesitant to pay high ticket amounts upfront',
        execution:
          'Highlights dynamic multi-bank prepaid offers natively inside Express Checkout.'
      },
      {
        scenario: 'Rapid Store Launch Without Gateway Bottlenecks',
        targetAudience: 'Growing D2C brands switching stacks or launching new storefronts',
        execution:
          'Uses one-click gateway setup and rapid activation TAT to start accepting prepaid orders swiftly.'
      },
      {
        scenario: 'Margin Optimization at Scale',
        targetAudience: 'High-volume Shopify merchants paying inflated gateway + upsell fees',
        execution:
          'Pairs industry-low partner rates with Upsellity’s lowest payment processing fees.'
      }
    ],
    quickFacts: [
      { attribute: 'Activation Workflow', specification: 'One-click partner gateway provisioning & rapid TAT onboarding' },
      { attribute: 'Rate Structure', specification: 'Exclusive negotiated partner TDR/MDR + 0% Hidden charges' },
      { attribute: 'Checkout Integration', specification: 'Natively synced with Express Checkout & preselected payment rails' },
      { attribute: 'Promotional Capabilities', specification: 'Built-in multi-bank compatibility & dynamic prepaid offers' },
      { attribute: 'RTO Impact', specification: 'Drives higher prepaid order share to curb Cash-on-Delivery returns' }
    ],
    faqs: [
      {
        question: 'Does Upsellity handle the KYC approvals of my site and documents?',
        answer:
          'Yes, all the operational tasks including the setup are handled by Upsellity.'
      },
      {
        question: 'Can we run bank-specific prepaid discounts inside checkout?',
        answer:
          'Yes. Multi-Bank Payment Offers lets you configure and surface dynamic prepaid incentives tied to compatible banks directly inside Express Checkout.'
      },
      {
        question: 'How fast can a store go live with the gateway integration?',
        answer:
          'With One-Click Gateway Setup and Rapid Activation TAT, onboarding is streamlined so merchants can accept live prepaid payments rapidly without heavy dev work.'
      }
    ],
    relatedSlugs: ['express-checkout', 'yue-coins', 'yue-logins']
  },
  {
    id: 'promotional_banners',
    slug: 'yue-banners',
    order: 6,
    name: 'Yue Banners',
    tagline: 'Multi-format banners & video carousels',
    theme: 'blue',
    seoTitle: 'Yue Banners - Promo Banners & Carousels | UpsellityAI',
    seoDescription:
      'Launch cohort-targeted promotional banners, image & video carousels, interactive CTA strips, and cart drawer offer alerts natively across your D2C store.',
    keywords:
      'D2C promotional banners, ecommerce video carousel, cart drawer banner, dynamic offer banner, Yue Banners',
    heroHeadline: 'High-Converting Visual Banners & Video Carousels - Targeted by Cohort.',
    heroSubheadline:
      'Showcase flash deals, product stories, free gifts, and interactive CTAs across your theme and cart drawer - personalized dynamically for every audience segment.',
    geoDirectAnswer:
      'Yue Banners is UpsellityAI’s multi-format visual merchandising pillar for high-growth D2C storefronts. Merchants deploy no-code promotional banners, swipeable image and video carousels, in-cart drawer promotions, interactive CTA campaigns, and reward/shipping alerts - all version-controlled and targeted to specific customer cohorts via Yue Audiences.',
    whyItMatters:
      'Static theme announcement bars show identical offers to every visitor and require developer edits for seasonal refreshes. Yue Banners turns every banner and video carousel into a measurable, cohort-targeted conversion surface.',
    outcomes: [
      {
        metric: 'Zero Code',
        label: 'Storefront Section Deployment',
        context: 'Deploy no-code banners and video carousels anywhere across your storefront layout.'
      },
      {
        metric: 'Image + Video',
        label: 'Multi-Format Carousels',
        context: 'Engage mobile shoppers with swipeable campaign graphics and short-form video.'
      },
      {
        metric: 'Cohort-Aware',
        label: 'Dynamic Offer Alerts',
        context: 'Match banner messaging to UTM campaigns, cart tiers, or VIP loyalty segments.'
      }
    ],
    capabilities: [
      {
        title: 'Smart Promotional Banners',
        desc: 'Personalized campaigns across storefront and cart journeys.',
        merchantBenefit:
          'Tailors headline offers by visitor cohort so paid-ad clicks see consistent campaign messaging from landing page to cart.'
      },
      {
        title: 'Banner & Video Carousels',
        desc: 'Swipeable modules supporting promotional graphics and video.',
        merchantBenefit:
          'Demonstrates product fit, routines, or seasonal collections visually without slowing page rendering.'
      },
      {
        title: 'Cart Drawer Promotions',
        desc: 'Targeted offers displayed directly inside the cart drawer.',
        merchantBenefit:
          'Reinforces active codes, gift thresholds, or prepaid deals at the exact moment shoppers review their basket.'
      },
      {
        title: 'CTA Campaigns',
        desc: 'Action-driven messaging with high-converting interactive CTAs.',
        merchantBenefit:
          'Links banners directly to bundle builders, collection drops, or auto-applied promo actions in a tap.'
      },
      {
        title: 'Offer & Reward Alerts',
        desc: 'Highlight discounts, free gifts, shipping perks, and rewards.',
        merchantBenefit:
          'Keeps shoppers aware of high-value perks that might otherwise go unnoticed before checkout.'
      }
    ],
    howItWorks: [
      {
        stepTitle: 'Place App Blocks on Theme Pages or Inside Cart Drawer',
        stepDetail:
          'Drag Upsellity banner blocks onto product pages, home sections, or enable the promotional strip inside Yue Cart Drawer.'
      },
      {
        stepTitle: 'Upload Graphics, Videos & Interactive CTAs',
        stepDetail:
          'Build multiple creative versions - pairing headlines, discount alerts, or video carousels with clear calls to action.'
      },
      {
        stepTitle: 'Target Cohorts & A/B Test Creatives',
        stepDetail:
          'Assign versions to Yue Audiences segments or percentage rollouts and track click-through and conversion lift.'
      }
    ],
    useCases: [
      {
        scenario: 'Landing-to-Cart Ad Message Match',
        targetAudience: 'Shoppers arriving from festival or influencer UTM links',
        execution:
          'Displays a creator-specific promo banner and video carousel across product pages and inside the cart drawer.'
      },
      {
        scenario: 'Product Education Video Strips',
        targetAudience: 'Skincare, wellness, or gadget shoppers evaluating efficacy',
        execution:
          'Embeds swipeable short-form video demonstrations with direct CTAs above the fold.'
      },
      {
        scenario: 'Flash Sale Urgency Inside the Slide Cart',
        targetAudience: 'Cart viewers unaware of prepaid or threshold deals',
        execution:
          'Surfaces high-contrast Offer & Reward Alerts above cart line items to drive higher spend.'
      }
    ],
    quickFacts: [
      { attribute: 'Media Formats', specification: 'Responsive graphic banners, swipeable carousels & video modules' },
      { attribute: 'Placement Surfaces', specification: 'Homepage, PDP, collection pages & inside Yue Cart Drawer' },
      { attribute: 'Personalization', specification: 'Unlimited versions targeted via Yue Audiences cohorts' },
      { attribute: 'Theme Impact', specification: 'Lightweight Online Store 2.0 theme sections; zero Liquid code edits' },
      { attribute: 'Experimentation', specification: 'Built-in A/B testing & gradual percentage rollouts' }
    ],
    faqs: [
      {
        question: 'Can Yue Banners display both images and videos inside the same carousel?',
        answer:
          'Yes. The Banner & Video Carousels module supports swipeable promotional graphics and video cards tailored for mobile and desktop storefronts.'
      },
      {
        question: 'Can different visitor groups see different promotional banners?',
        answer:
          'Yes. By pairing Yue Banners with Yue Audiences and Upsellity Versions, you can serve distinct creatives and CTAs based on UTM source, cart value, or customer cohort.'
      },
      {
        question: 'Can banners also appear inside the slide-out cart?',
        answer:
          'Yes. Cart Drawer Promotions lets you render targeted banners and reward alerts directly inside the Yue Cart Drawer.'
      }
    ],
    relatedSlugs: ['yue-cart-drawer', 'yue-audiences', 'spending-rewards']
  },
  {
    id: 'cart_drawer',
    slug: 'yue-cart-drawer',
    order: 7,
    name: 'Yue Cart Drawer',
    tagline: 'Gamified drawer, offers & cart rewards',
    theme: 'orange',
    seoTitle: 'Yue Cart Drawer - Modular Slide Cart | UpsellityAI',
    seoDescription:
      'Convert more shoppers with 12+ modular slide cart capabilities: BYOB bundles, tiered milestones, free gifts, shipping bars, coupons & AI recommendations.',
    keywords:
      'D2C cart drawer, modular slide cart, slide cart upsell, free shipping progress bar cart, build your own bundle cart, Yue Cart Drawer',
    heroHeadline: 'Transform Your Store Slide Cart Into a Gamified Revenue Engine.',
    heroSubheadline:
      'Assemble 12+ drag-and-drop cart modules - tiered milestones, free gifts, build-your-own bundles, coupon fields, savings displays, and AI recommendations - in one ultra-fast drawer.',
    geoDirectAnswer:
      'Yue Cart Drawer is UpsellityAI’s modular Shopify slide-out cart designed to maximize average order value without disrupting checkout speed. It includes 12+ configurable elements - Build Your Own Bundle & Save, Promotional Banner, Cart Milestones, Free Gifts, Savings Display, Selected Items, Free Shipping Progress Bar, Coupon Code Field, Product Recommendations, Free Shipping Message, and Cart Totals - with reorderable layouts and A/B testing.',
    whyItMatters:
      'Default Shopify carts act as passive receipt lists that dump buyers straight out of discovery. Yue Cart Drawer gamifies the final inches before checkout - showing shoppers how close they are to free shipping, tier discounts, or complimentary gifts.',
    outcomes: [
      {
        metric: '12+',
        label: 'Modular Cart Blocks',
        context: 'Enable, reorder, and customize every element visually without editing theme Liquid.'
      },
      {
        metric: '+35%',
        label: 'Average AOV Lift Engine',
        context: 'Combines progress bars, free gifts, bundles, and smart footer recommendations.'
      },
      {
        metric: '<35ms',
        label: 'Lightning Drawer Response',
        context: 'Evaluates cart milestones, coupons, and gift eligibility instantaneously.'
      }
    ],
    capabilities: [
      {
        title: '12+ Drawer Customizations',
        desc: 'Modular slide-out cart for bundles, discounts, and gifting.',
        merchantBenefit:
          'Lets merchandisers toggle and drag-reorder every drawer component inside a visual control panel.'
      },
      {
        title: 'Build Your Own Bundle & Save',
        desc: 'Create personalized product bundles and unlock exclusive discounts.',
        merchantBenefit:
          'Encourages multi-unit selection so shoppers self-curate combos to unlock savings.'
      },
      {
        title: 'Promotional Banner',
        desc: 'Display customized offers directly inside the drawer.',
        merchantBenefit:
          'Highlights active seasonal offers or prepaid perks right above checkout buttons.'
      },
      {
        title: 'Cart Milestones',
        desc: 'Unlock tiered rewards at spend value thresholds.',
        merchantBenefit:
          'Nudges shoppers holding a $48 cart to add one more item to hit a $60 reward tier.'
      },
      {
        title: 'Free Gifts',
        desc: 'Automate complimentary gift additions live.',
        merchantBenefit:
          'Auto-adds unlocked bonus gifts or samples into the basket as soon as thresholds are met.'
      },
      {
        title: 'Savings Display',
        desc: 'Encourage checkouts by totaling customer discounts.',
        merchantBenefit:
          'Quantifies total money saved across bundles and promos to reinforce checkout satisfaction.'
      },
      {
        title: 'Selected Items',
        desc: 'Bespoke checkout layouts rendering item details.',
        merchantBenefit:
          'Supports crisp variant clarity, quantity steppers, and clean pricing displays.'
      },
      {
        title: 'Free Shipping Progress Bar',
        desc: 'Gamify cart growth with real-time target bars.',
        merchantBenefit:
          'Visually closes the gap between current basket subtotal and free-shipping eligibility.'
      },
      {
        title: 'Coupon Code Field',
        desc: 'Apply active Shopify codes directly inside sliding cart.',
        merchantBenefit:
          'Lets buyers verify savings before clicking checkout so coupon uncertainty never causes exits.'
      },
      {
        title: 'Product Recommendations',
        desc: 'Contextual items recommended at the cart footer.',
        merchantBenefit:
          'Presents one-click add-ons matched directly to items already inside the cart.'
      },
      {
        title: 'Free Shipping Message',
        desc: 'Motivational dynamic alerts tracking eligibility.',
        merchantBenefit:
          'Updates copy dynamically as items are added - celebrating when free shipping unlocks.'
      },
      {
        title: 'Cart Totals',
        desc: 'Custom breakdowns of taxes, fees, and final sums.',
        merchantBenefit:
          'Eliminates surprise charges at checkout with clear pre-checkout subtotal transparency.'
      }
    ],
    howItWorks: [
      {
        stepTitle: 'Switch Store Cart Type & Enable Yue Cart Drawer',
        stepDetail:
          'Set your Shopify theme cart interaction smoothly and flip on the Yue Cart Drawer embed in one click.'
      },
      {
        stepTitle: 'Toggle & Reorder 12+ High-Impact Modules',
        stepDetail:
          'Arrange shipping bars, tiered milestones, free gifts, BYOB bundles, coupons, and footer recommendations in any order.'
      },
      {
        stepTitle: 'Route Straight to Express Checkout & Test Versions',
        stepDetail:
          'Connect checkout CTAs directly to Express Checkout or native Shopify checkout and A/B test drawer layouts per segment.'
      }
    ],
    useCases: [
      {
        scenario: 'Threshold-Driven AOV Expansion',
        targetAudience: 'Stores with free shipping at $75 and free gift at $100',
        execution:
          'Stacks Free Shipping Progress Bar + Cart Milestones + Product Recommendations so buyers top up their basket in one tap.'
      },
      {
        scenario: 'Custom Routine & Kit Creation',
        targetAudience: 'Beauty, supplements, food, and apparel brands',
        execution:
          'Uses Build Your Own Bundle & Save inside the drawer to turn single-SKU buyers into multi-item orders.'
      },
      {
        scenario: 'Segment-Specific Cart Experiences',
        targetAudience: 'New vs. returning buyers identified by Yue Audiences',
        execution:
          'Shows first-time coupon banners to new traffic while presenting VIP gift tiers to repeat buyers.'
      }
    ],
    quickFacts: [
      { attribute: 'Included Modules', specification: '12+ configurable drag-and-drop slide cart components' },
      { attribute: 'Custom Bundle Support', specification: 'Built-in Build Your Own Bundle & Save + Footer AI Recommendations' },
      { attribute: 'Gamification Engine', specification: 'Free Shipping Progress Bar, Dynamic Alerts & Multi-Tier Cart Milestones' },
      { attribute: 'Checkout Compatibility', specification: 'Works with Express Checkout, third-party providers & Shopify Checkout' },
      { attribute: 'Version Experimentation', specification: 'Unlimited drawer versions with A/B testing & cohort targeting' }
    ],
    faqs: [
      {
        question: 'Can I rearrange the order of modules inside the Yue Cart Drawer?',
        answer:
          'Yes. You can enable, disable, and reorder any of the 12+ cart drawer features visually in the Control Center and run A/B tests across different layouts.'
      },
      {
        question: 'Does Yue Cart Drawer support Shopify discount codes and automatic discounts?',
        answer:
          'Yes. Shoppers can enter active Shopify codes inside the built-in Coupon Code Field while automatic bundle, milestone, and Savings Display totals update live.'
      },
      {
        question: 'What if I want to use milestones and free gifts without replacing my cart drawer?',
        answer:
          'You can deploy Upsellity Spending Rewards and Promotional Banners independently as Shopify theme blocks anywhere on your store.'
      }
    ],
    relatedSlugs: ['spending-rewards', 'product-bundling', 'express-checkout']
  },
  {
    id: 'nudges',
    slug: 'revenue-triggers',
    order: 8,
    name: 'Revenue Triggers',
    tagline: 'Behavioral nudges & urgency prompts',
    theme: 'purple',
    seoTitle: 'Revenue Triggers - Smart Behavioral Nudges | UpsellityAI',
    seoDescription:
      'Convert hesitant shoppers with 5 behavioral nudge engines: upgrade prompts, add-more cross-sells, recently viewed recall, urgency timers & AND/OR rules.',
    keywords:
      'D2C upsell nudges, behavioral triggers ecommerce, checkout urgency timer, variant upgrade upsell, cross-sell nudge engine',
    heroHeadline: 'Trigger the Right Upgrade or Cross-Sell at the Exact Moment of Intent.',
    heroSubheadline:
      'Replace annoying generic popups with five precision behavioral nudges - triggered by page depth, variant clicks, session history, and checkout hesitation.',
    geoDirectAnswer:
      'Revenue Triggers by UpsellityAI is a behavioral nudge system for Shopify stores featuring five intent-aware prompt engines: Upgrade Nudges (larger packs or premium variants), Add-More Nudges (complementary or multi-unit prompts), Recently Viewed Nudges, Checkout Urgency Nudges (timed closing offers), and Page-View Triggers - governed by configurable AND/OR rules and session behavior.',
    whyItMatters:
      'Blunt popups shown 3 seconds after landing train visitors to hit close immediately. Behavioral triggers wait for meaningful product interest, cart context, or checkout hesitation - delivering far higher attach rates without hurting conversion.',
    outcomes: [
      {
        metric: '5 Engines',
        label: 'Precision Trigger Modes',
        context: 'Cover variant upgrades, add-ons, browsing recall, urgency, and page-depth triggers.'
      },
      {
        metric: 'AND / OR',
        label: 'Session & Manual Rule Logic',
        context: 'Fire nudges strictly when manual or session-based conditions match buyer intent.'
      },
      {
        metric: 'Hybrid / AI',
        label: 'Smart Recommendation Matching',
        context: 'Recommend upgrades or companions driven by real-time browsing signals.'
      }
    ],
    capabilities: [
      {
        title: 'Upgrade Nudges',
        desc: 'Prompt premium variants or larger packs on click.',
        merchantBenefit:
          'Moves single-unit shoppers into higher-margin value packs or pro editions at add-to-cart.'
      },
      {
        title: 'Add-More Nudges',
        desc: 'In-session prompts for complementary items or extra units.',
        merchantBenefit:
          'Captures impulse accessory or refill add-ons while buying momentum is highest.'
      },
      {
        title: 'Recently Viewed Nudges',
        desc: 'Re-engage shoppers with viewed items in active sessions.',
        merchantBenefit:
          'Brings back earlier-browsed products effortlessly so shoppers finish multi-item carts without navigating backward.'
      },
      {
        title: 'Checkout Urgency Nudges',
        desc: 'Countdown timers and timed offers closing hesitant carts.',
        merchantBenefit:
          'Prompts undecided buyers with limited-window incentives right before session abandonment.'
      },
      {
        title: 'Page-View Triggers',
        desc: 'Targeted offers launched at shopper page-view thresholds.',
        merchantBenefit:
          'Rewards deeply engaged browsers exploring multiple collections with timely discovery perks.'
      }
    ],
    howItWorks: [
      {
        stepTitle: 'Choose Nudge Format & Theme Placement',
        stepDetail:
          'Add Upsell, Cross-Sell, or Urgency Nudge blocks to your Shopify theme and enable only the triggers aligned with your funnel.'
      },
      {
        stepTitle: 'Configure Session, Manual OR/AND Trigger Rules',
        stepDetail:
          'Define page-view thresholds, target cart conditions, or session-based rules controlling exactly when prompts fire.'
      },
      {
        stepTitle: 'Optimize Lift With Version A/B Testing',
        stepDetail:
          'Compare trigger copy, discount levels, and recommendation sources to lock in incremental AOV with zero drop in conversion rate.'
      }
    ],
    useCases: [
      {
        scenario: 'Pack-Size Expansion on Consumables',
        targetAudience: 'Shoppers adding a 1-month supply to cart',
        execution:
          'Fires an Upgrade Nudge offering a 3-pack with per-unit savings in a single click.'
      },
      {
        scenario: 'Multi-Category Browsing Recall',
        targetAudience: 'Visitors who viewed 4+ products across different categories',
        execution:
          'Triggers a Recently Viewed Nudge showcasing top viewed items ready for instant add-to-cart.'
      },
      {
        scenario: 'Closing High-Value Hesitant Sessions',
        targetAudience: 'Browsers lingering on cart/product views without checking out',
        execution:
          'Deploys a Checkout Urgency Nudge pairing countdown urgency with a targeted closing offer.'
      }
    ],
    quickFacts: [
      { attribute: 'Trigger Engines Included', specification: 'Upgrade, Add-More, Recently Viewed, Checkout Urgency & Page-View Triggers' },
      { attribute: 'Rule Logic', specification: 'Manual & Session-based conditions supporting AND / OR rule matching' },
      { attribute: 'Theme Integration', specification: 'No-code theme section blocks with visual customization & zero layout shift' },
      { attribute: 'Audience Compatibility', specification: 'Targets distinct cohorts from Yue Audiences seamlessly' },
      { attribute: 'Performance Guardrail', specification: '<35ms latency so triggers never block core storefront rendering' }
    ],
    faqs: [
      {
        question: 'Will Revenue Triggers slow down my product pages or annoy every visitor?',
        answer:
          'No. Scripts execute at <35ms latency and you govern exact display rules using session-based, page-view, or AND/OR cart conditions so nudges only appear when relevant.'
      },
      {
        question: 'What is the difference between Upgrade Nudges and Add-More Nudges?',
        answer:
          'Upgrade Nudges swap or step shoppers up to a larger pack size or premium variant, while Add-More Nudges suggest complementary cross-sell items or additional units.'
      },
      {
        question: 'Can we test two different urgency messages against a control group?',
        answer:
          'Yes. Upsellity Versions and Percentage Rollouts let you A/B test trigger timing, copy, and offers against baseline store behavior.'
      }
    ],
    relatedSlugs: ['product-bundling', 'yue-cart-drawer', 'yue-audiences']
  },
  {
    id: 'blocks',
    slug: 'spending-rewards',
    order: 9,
    name: 'Spending Rewards',
    tagline: 'Milestone bars, gifts & sampling',
    theme: 'indigo',
    seoTitle: 'Spending Rewards - Cart Milestones & Gifts | UpsellityAI',
    seoDescription:
      'Lift average order value with Spending Rewards: tiered milestone progress bars, dynamic reward alerts, and automated complimentary gifts or trial samples.',
    keywords:
      'free gift with purchase ecommerce, cart milestone progress bar, tiered spending rewards, free sampling automation, Spending Rewards',
    heroHeadline: 'Gamify Higher Basket Spend With Live Milestones, Free Gifts & Samples.',
    heroSubheadline:
      'Show shoppers every dollar separating them from unlocked shipping perks, tiered discounts, and automated complimentary gifts or samples - anywhere on your store.',
    geoDirectAnswer:
      'Spending Rewards is UpsellityAI’s tiered incentive and gifting pillar for Shopify merchants. Available both inside the Yue Cart Drawer and as standalone Shopify theme blocks, it powers Milestone Progress Bars, live Gifts & Rewards Bars, and automated Free Gifts & Sampling that insert complimentary SKUs or samples as spend thresholds are crossed.',
    whyItMatters:
      'Generic site-wide percentage sales erode margin across every order. Tiered spending milestones preserve full price on low baskets while motivating shoppers to add extra items to unlock high-perceived-value gifts or samples.',
    outcomes: [
      {
        metric: 'Multi-Tier',
        label: 'Threshold Architecture',
        context: 'Stack shipping, percentage discount, and multi-level gift unlocks sequentially.'
      },
      {
        metric: 'Auto-Gift',
        label: 'Live Sampling & Gifts',
        context: 'Inserts complimentary gifts or trial samples automatically when cart value qualifies.'
      },
      {
        metric: 'Anywhere',
        label: 'Cart or Standalone Blocks',
        context: 'Embed inside Yue Cart Drawer or directly on product and native theme pages.'
      }
    ],
    capabilities: [
      {
        title: 'Milestone Progress Bars',
        desc: 'Spend and action thresholds unlocking tiered store perks.',
        merchantBenefit:
          'Gives every shopper a clear visual target that lifts average basket size naturally without aggressive discounting.'
      },
      {
        title: 'Gifts & Rewards Bars',
        desc: 'Live cart bars showing proximity to tier-based incentives.',
        merchantBenefit:
          'Updates in real time as items are added or incremented, celebrating each unlocked milestone.'
      },
      {
        title: 'Free Gifts & Sampling',
        desc: 'Automated gifts and samples lifting cart value.',
        merchantBenefit:
          'Drives cross-product trial of hero or new-launch SKUs while protecting unit economics above set spend minimums.'
      }
    ],
    howItWorks: [
      {
        stepTitle: 'Set Spend Tiers & Eligible Gift SKUs',
        stepDetail:
          'Define one or more spend thresholds (e.g., Free Shipping, 10% Off, Free Travel Mini) inside the Upsellity Control Center.'
      },
      {
        stepTitle: 'Choose Cart Drawer or Theme Block Placement',
        stepDetail:
          'Embed progress bars inside Yue Cart Drawer or drop standalone Milestone and Gifting Blocks directly onto your Shopify theme.'
      },
      {
        stepTitle: 'Customize Reward Tiers per Customer Cohort',
        stepDetail:
          'Assign lower sample thresholds to new visitors or VIP gift tiers to repeat segments via Yue Audiences.'
      }
    ],
    useCases: [
      {
        scenario: 'New-Launch Discovery via Free Sampling',
        targetAudience: 'Beauty, skincare, or beverage shoppers crossing a $65 threshold',
        execution:
          'Automatically attaches a complimentary sample SKU so buyers discover their next repeat purchase.'
      },
      {
        scenario: 'Three-Tier Holiday Spend Ladder',
        targetAudience: 'Seasonal gifters building multi-item baskets',
        execution:
          'Combines Tier 1 free shipping, Tier 2 bonus gift, and Tier 3 extra savings on a single progress bar.'
      },
      {
        scenario: 'Native Theme Support Without Replacing Cart',
        targetAudience: 'Brands with custom-coded theme carts seeking milestone gifting',
        execution:
          'Deploys Spending Rewards as standalone theme blocks alongside existing store pages.'
      }
    ],
    quickFacts: [
      { attribute: 'Core Modules', specification: 'Milestone Progress Bars, Gifts & Rewards Bars, Free Gifts & Sampling' },
      { attribute: 'Deployment Options', specification: 'Embedded in Yue Cart Drawer OR standalone Shopify Theme Blocks' },
      { attribute: 'Tier Support', specification: 'Single or multi-level spend ladders with automated SKU gifting' },
      { attribute: 'Cohort Personalization', specification: 'Serve different spend thresholds to distinct Yue Audiences segments' },
      { attribute: 'Pricing', specification: 'Included at 0% commission inside UpsellityAI’s $64/month plan' }
    ],
    faqs: [
      {
        question: 'Can we run multiple gift levels in the same progress bar?',
        answer:
          'Yes. You can stack tiered Cart Milestones - such as free shipping at a lower threshold and automated free gifts or samples at higher spend tiers.'
      },
      {
        question: 'Do free gifts add and remove automatically if a customer changes cart quantity?',
        answer:
          'Yes. Live threshold evaluation inserts complimentary gifts when the spend requirement is met and keeps totals synchronized automatically.'
      },
      {
        question: 'Can we use Spending Rewards even if we keep our own custom Shopify theme cart?',
        answer:
          'Yes. Standalone Milestone and Gifting Blocks can be added directly to your Shopify theme independently of the Yue Cart Drawer.'
      }
    ],
    relatedSlugs: ['yue-cart-drawer', 'yue-banners', 'yue-coins']
  },
  {
    id: 'frequently_bought',
    slug: 'product-bundling',
    order: 10,
    name: 'Product Bundling',
    tagline: 'AI bundles & cross-sell discovery',
    theme: 'emerald',
    seoTitle: 'Product Bundling - AI FBT & BXGY Sets | UpsellityAI',
    seoDescription:
      'Increase units per order with Product Bundling: AI, manual & hybrid Frequently Bought Together combos, Buy X Get Y bundles, and smart cross-sell discovery.',
    keywords:
      'D2C product bundling, frequently bought together ecommerce, AI FBT bundles, Buy X Get Y bundles, smart cross-sell recommendations',
    heroHeadline: 'Increase Items Per Order With AI Frequently Bought Together & BXGY Bundles.',
    heroSubheadline:
      'Pair algorithmic catalog affinity with rule-based merchandising to turn single-item product page views into high-AOV multi-SKU bundles.',
    geoDirectAnswer:
      'Product Bundling by UpsellityAI combines four Shopify merchandising engines - FBT AI Bundles (algorithmic, manual, or hybrid Frequently Bought Together), Buy X Get Y Bundles, Smart Recommendations, and Related Product Discovery - enabling merchants to lift units per transaction directly on product pages and in-cart with zero manual bundle inventory duplication.',
    whyItMatters:
      'Single-product orders squeeze shipping margins under rising customer acquisition costs. Presenting relevant paired items or structured Buy X Get Y bundles right on product detail pages converts high-intent buyers into multi-unit orders immediately.',
    outcomes: [
      {
        metric: '3 Modes',
        label: 'AI, Manual & Hybrid FBT',
        context: 'Blend automated catalog affinities with curated hero pairings seamlessly.'
      },
      {
        metric: 'BXGY',
        label: 'Flexible Bundle Offers',
        context: 'Launch Buy X Get Y and combo discounts without creating duplicate SKU variants.'
      },
      {
        metric: '1-Click',
        label: 'Multi-Item Add-to-Cart',
        context: 'Shoppers add complete bundles with variant selection directly on product pages.'
      }
    ],
    capabilities: [
      {
        title: 'FBT AI Bundles',
        desc: 'Algorithmic or rule-based complementary bundles on product pages.',
        merchantBenefit:
          'Analyzes catalog relationships and purchase patterns - or follows manual/hybrid rules - to surface high-attach product pairs.'
      },
      {
        title: 'Buy X Get Y Bundles',
        desc: 'Configurable multi-product bundles lifting add-to-carts and AOV.',
        merchantBenefit:
          'Drives higher volume per order with customizable BXGY rewards that clear slow-moving inventory alongside bestsellers.'
      },
      {
        title: 'Smart Recommendations',
        desc: 'Behavior-driven product suggestions personalized to shopper intent.',
        merchantBenefit:
          'Adapts suggested items dynamically to session browsing instead of showing static, repetitive product grids.'
      },
      {
        title: 'Related Product Discovery',
        desc: 'Surface relevant catalog pairs to boost cross-sell conversions.',
        merchantBenefit:
          'Exposes shoppers to complementary accessories, refills, or matching pieces across deep Shopify catalogs.'
      }
    ],
    howItWorks: [
      {
        stepTitle: 'Select AI, Manual, or Hybrid Recommendation Mode',
        stepDetail:
          'Choose pure AI catalog discovery, strict manual pairings, or hybrid rules with AI fallback inside the FBT & Bundle configurator.'
      },
      {
        stepTitle: 'Configure Bundle Discounts or BXGY Logic',
        stepDetail:
          'Set bundle savings or Buy X Get Y thresholds and customize bundle typography and layout to match your brand design.'
      },
      {
        stepTitle: 'Embed Theme Blocks & Track Per-Bundle Conversion',
        stepDetail:
          'Place FBT and Related Product blocks on product pages and inspect bundle revenue, AOV lift, and attach rates live.'
      }
    ],
    useCases: [
      {
        scenario: 'Complete-the-Routine Skincare or Haircare Sets',
        targetAudience: 'Buyers inspecting a single cleanser or serum',
        execution:
          'Shows an FBT AI Bundle pairing cleanser + moisturizer + SPF with one-click bundle discount add-to-cart.'
      },
      {
        scenario: 'Apparel Outfit Cross-Sell Discovery',
        targetAudience: 'Shoppers viewing tops, denim, or footwear',
        execution:
          'Uses Related Product Discovery and Smart Recommendations to complete full outfits effortlessly.'
      },
      {
        scenario: 'High-Velocity Buy X Get Y Promotions',
        targetAudience: 'Bargain-conscious buyers comparing multi-pack deals',
        execution:
          'Surfaces Buy X Get Y Bundles that reward adding qualifying quantities straight into the Yue Cart Drawer.'
      }
    ],
    quickFacts: [
      { attribute: 'Recommendation Engines', specification: 'AI, Manual & Hybrid Frequently Bought Together + Smart Recommendations' },
      { attribute: 'Bundle Formats', specification: 'FBT multi-SKU combos, Buy X Get Y (BXGY) & PDP cross-sell grids' },
      { attribute: 'Variant Support', specification: 'Shoppers pick sizes/colors directly inside the bundle block before ATC' },
      { attribute: 'Analytics Granularity', specification: 'Feature-level impressions, add-to-carts, orders & AOV contribution' },
      { attribute: 'Theme Integration', specification: 'Online Store 2.0 theme blocks with native styling inheritance' }
    ],
    faqs: [
      {
        question: 'What if I want control over specific paired products instead of pure AI?',
        answer:
          'Product Bundling supports three modes: Manual Rules for exact curated pairings, AI Recommendations based on catalog/store signals, and Hybrid Mode that respects manual picks first with AI fallback.'
      },
      {
        question: 'Do Buy X Get Y bundles work inside both product pages and the cart?',
        answer:
          'Yes. You can promote FBT and BXGY bundles directly on product pages and pair them with Build Your Own Bundle & Save inside the Yue Cart Drawer.'
      },
      {
        question: 'How does Product Bundling perform on large catalogs?',
        answer:
          'Smart Recommendations and FBT AI evaluate affinities rapidly at <35ms latency without requiring merchants to hand-tag every single SKU.'
      }
    ],
    relatedSlugs: ['yue-cart-drawer', 'revenue-triggers', 'spending-rewards']
  },
  {
    id: 'upsellity_logins',
    slug: 'yue-logins',
    order: 11,
    name: 'Yue Logins',
    tagline: 'Persistence & post-purchase hub',
    theme: 'cyan',
    seoTitle: 'Yue Logins - OTP Identity & Order Hub | UpsellityAI',
    seoDescription:
      'Recognize returning buyers instantly with passwordless OTP login, cross-store persistence, Yue Coins visibility, and a self-serve returns & order hub.',
    keywords:
      'D2C OTP login, passwordless ecommerce login, self-serve order hub, cross-store shopper persistence, Yue Logins',
    heroHeadline: 'Passwordless OTP Identity, Cross-Store Persistence & Self-Serve Orders.',
    heroSubheadline:
      'Turn forgotten passwords and support-heavy WISMO tickets into effortless OTP sign-ins, live Yue Coins visibility, and self-serve order, return, and exchange management.',
    geoDirectAnswer:
      'Yue Logins is UpsellityAI’s passwordless authentication and post-purchase customer portal for Shopify brands. It delivers One-Click OTP Logins, Cross-Store User Persistence across Upsellity-powered merchants, a Consolidated Order Hub for self-serve tracking, returns, exchanges, and cancellations, One-Click Messaging Sync (WhatsApp/SMS alerts), and a real-time Unified Coin & Rewards View.',
    whyItMatters:
      'Traditional Shopify email-and-password accounts see low login adoption because buyers forget credentials - leaving stores blind to returning shoppers while flooding support inboxes with routine order status and return requests.',
    outcomes: [
      {
        metric: '1-Click',
        label: 'Passwordless OTP Sign-In',
        context: 'Authenticates mobile and desktop buyers without password resets or friction.'
      },
      {
        metric: 'Network',
        label: 'Cross-Store Persistence',
        context: 'Recognizes returning shoppers across any storefront powered by Upsellity OS.'
      },
      {
        metric: 'Self-Serve',
        label: 'Orders, Exchanges & Coins',
        context: 'Lets customers manage deliveries, returns, and Yue Coins without emailing support.'
      }
    ],
    capabilities: [
      {
        title: 'One-Click OTP Logins',
        desc: 'Passwordless authentication letting shoppers sign in with one OTP.',
        merchantBenefit:
          'Eliminates forgotten-password abandonment and raises authenticated session rates dramatically.'
      },
      {
        title: 'Cross-Store User Persistence',
        desc: 'Network-wide session recognition across all Upsellity-powered stores.',
        merchantBenefit:
          'Identifies even brand-new visitors to your store if they previously authenticated on a network partner - enabling instant Express Checkout.'
      },
      {
        title: 'Consolidated Order Hub',
        desc: 'Self-serve hub to view orders, returns, exchanges, and cancels.',
        merchantBenefit:
          'Slashes repetitive "Where is my order?" and return-request support tickets for lean CX teams.'
      },
      {
        title: 'One-Click Messaging Sync',
        desc: 'Instant backend sync with automated WhatsApp and SMS alerts.',
        merchantBenefit:
          'Keeps shoppers informed automatically from order confirmation through fulfillment and return resolution.'
      },
      {
        title: 'Unified Coin & Rewards View',
        desc: 'Real-time dashboard showing coin balances, history, redemptions.',
        merchantBenefit:
          'Encourages repeat orders by making active Yue Coins balances visible and ready to redeem.'
      }
    ],
    howItWorks: [
      {
        stepTitle: 'Enable Yue Logins Across Storefront & Account Routes',
        stepDetail:
          'Activate passwordless OTP authentication and embed the Consolidated Order Hub cleanly inside your Shopify storefront.'
      },
      {
        stepTitle: 'Recognize Returning & Network Shoppers Instantly',
        stepDetail:
          'Cross-Store User Persistence authenticates known buyers seamlessly and syncs their identity straight into Yue Audiences and Express Checkout.'
      },
      {
        stepTitle: 'Deliver Self-Serve Orders, Alerts & Coin Tracking',
        stepDetail:
          'Shoppers view order status, initiate returns or exchanges, receive WhatsApp/SMS updates, and track Yue Coins from one hub.'
      }
    ],
    useCases: [
      {
        scenario: 'Slashing Post-Purchase Support Tickets',
        targetAudience: 'High-volume D2C brands fielding daily order tracking and exchange emails',
        execution:
          'Routes buyers to the Consolidated Order Hub backed by One-Click Messaging Sync on WhatsApp and SMS.'
      },
      {
        scenario: 'Instant Recognition for Anonymous Ad Clicks',
        targetAudience: 'First-time visitors to your brand who have shopped within the Upsellity network',
        execution:
          'Cross-Store User Persistence surfaces verified login & Express Checkout readiness immediately.'
      },
      {
        scenario: 'Driving Second Purchases via Coin Balances',
        targetAudience: 'Past prepaid buyers checking order status',
        execution:
          'Displays vested Yue Coins inside the Unified Coin & Rewards View to inspire immediate reorders.'
      }
    ],
    quickFacts: [
      { attribute: 'Authentication Method', specification: 'Passwordless One-Click OTP Login + Cross-Store Persistence' },
      { attribute: 'Customer Portal Scope', specification: 'Orders, live tracking, returns, exchanges & cancellations' },
      { attribute: 'Loyalty Visibility', specification: 'Built-in Unified Coin & Rewards View synced to Yue Coins' },
      { attribute: 'Notifications Sync', specification: 'Automated backend sync with WhatsApp & SMS alerts via Yue Campaigns' },
      { attribute: 'Identity Resolution Link', specification: 'Feeds verified customer profiles straight to Yue Audiences & Express Checkout' }
    ],
    faqs: [
      {
        question: 'How does Cross-Store User Persistence help merchants acquire repeat buyers?',
        answer:
          'When a shopper has verified their identity on another Upsellity-powered storefront, Cross-Store User Persistence can recognize their session so auto-login, pre-filled checkout, and Yue Coins visibility work right away.'
      },
      {
        question: 'Can customers request returns or exchanges inside Yue Logins?',
        answer:
          'Yes. The Consolidated Order Hub provides a self-serve interface for order tracking, returns, exchanges, and cancellations while keeping customers updated via synced WhatsApp and SMS alerts.'
      },
      {
        question: 'Does Yue Logins show pending and vested Yue Coins balances?',
        answer:
          'Yes. The Unified Coin & Rewards View gives buyers real-time visibility into their current coin balance, vesting timeline, and redemption history.'
      }
    ],
    relatedSlugs: ['express-checkout', 'yue-coins', 'yue-campaigns']
  }
];

export const PILLAR_SLUGS: PillarSlug[] = PILLARS_DATA.map((p) => p.slug);

export const PILLARS_BY_SLUG: Record<string, PillarData> = Object.fromEntries(
  PILLARS_DATA.map((p) => [p.slug, p])
);

export const PILLARS_BY_ID: Record<string, PillarData> = Object.fromEntries(
  PILLARS_DATA.map((p) => [p.id, p])
);

export function isPillarSlug(value: string): value is PillarSlug {
  return Object.prototype.hasOwnProperty.call(PILLARS_BY_SLUG, value);
}

export interface ContactFaqItem {
  question: string;
  answer: string;
}

export const CONTACT_PAGE_FAQS: ContactFaqItem[] = [
  {
    question: 'How fast does the UpsellityAI deployment team respond to new inquiries?',
    answer:
      'Our deployment engineering team responds within 1 business day (often within a few hours during active Shopify merchant hours) and prepares a tailored rollout plan matched to your store theme and stack.'
  },
  {
    question: 'Can your engineers configure Express Checkout, Cart Drawer, and bundles for our custom Shopify theme?',
    answer:
      'Yes. UpsellityAI integrates cleanly at <35ms latency via native Online Store 2.0 sections, and our deployment engineers configure Express Checkout, Yue Cart Drawer, FBT bundles, and brand styling without modifying core theme code.'
  },
  {
    question: 'Can your team configure controlled A/B tests and gradual traffic rollouts safely?',
    answer:
      'Yes. Using percentage rollouts and Yue Audiences cohorts, our deployment team can launch any conversion pillar to a controlled slice of traffic first, validate uplift side by side, and scale to 100% with zero theme disruption.'
  },
  {
    question: 'Do we get help migrating from separate bundle, cart drawer, or loyalty stacks?',
    answer:
      'Yes. When you book an onboarding session through this Contact page, our team audits your existing conversion stack and consolidates all 11 Conversion Pillars into one unified operating system with zero downtime.'
  }
];
