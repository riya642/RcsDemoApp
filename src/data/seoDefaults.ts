import { PILLARS_DATA, CONTACT_PAGE_FAQS } from './pillarsData';

export type SeoCategory = 'core' | 'pillar' | 'help' | 'legal';

export type SeoSchemaType =
  | 'WebPage'
  | 'SoftwareApplication'
  | 'ContactPage'
  | 'FAQPage'
  | 'TechArticle'
  | 'AboutPage'
  | 'Product'
  | 'CollectionPage';

export type SeoChangeFreq =
  | 'always'
  | 'hourly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'never';

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SitelinkItem {
  name: string;
  path: string;
  enabled: boolean;
  order: number;
}

export interface SeoGlobalSettings {
  siteName: string;
  canonicalBaseUrl: string;
  organizationName: string;
  organizationDescription: string;
  contactEmail: string;
  logoUrl: string;
  defaultOgImage: string;
  twitterHandle: string;
  googleSiteVerification: string;
  bingSiteVerification: string;
  customLlmsIntro: string;
  sameAs: string[];
  sitelinks: SitelinkItem[];
}

export interface SeoPageConfig {
  pageId: string;
  path: string;
  category: SeoCategory;
  label: string;
  title: string;
  description: string;
  keywords: string;
  canonicalOverride: string;
  robots: string;
  h1Override: string;
  geoDirectAnswer: string;
  ogTitle: string;
  ogDescription: string;
  ogType: 'website' | 'article' | 'product';
  ogImage: string;
  ogImageAlt: string;
  twitterCard: 'summary_large_image' | 'summary';
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  schemaType: SeoSchemaType;
  schemaPrice: string;
  schemaPriceCurrency: string;
  customFaqs: SeoFaqItem[];
  includeInSitemap: boolean;
  sitemapPriority: string;
  sitemapChangefreq: SeoChangeFreq;
  includeInSitelinks: boolean;
}

export const DEFAULT_ROBOTS_INDEX =
  'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

export const DEFAULT_GLOBAL_SEO_SETTINGS: SeoGlobalSettings = {
  siteName: 'UpsellityAI',
  canonicalBaseUrl: 'https://www.upsellity.site',
  organizationName: 'UpsellityAI',
  organizationDescription:
    'Unified enterprise-grade D2C Conversion Operating System unifying 11 conversion pillars at <35ms edge latency with 0% revenue commissions.',
  contactEmail: 'connect@upsellity.com',
  logoUrl: 'https://www.upsellity.site/favicon.svg',
  defaultOgImage: 'https://www.upsellity.site/og-image.jpg',
  twitterHandle: '@upsellityai',
  googleSiteVerification: '',
  bingSiteVerification: '',
  customLlmsIntro: '',
  sameAs: [
    'https://apps.shopify.com/upsellity-ai',
    'https://www.linkedin.com/company/upsellityai/',
    'https://www.instagram.com/upsellityai/',
    'https://www.facebook.com/upsellityin',
  ],
  sitelinks: [
    { name: 'The Upsellity OS', path: '/features', enabled: true, order: 1 },
    { name: 'Express Checkout', path: '/express-checkout', enabled: true, order: 2 },
    { name: 'Yue Coins', path: '/yue-coins', enabled: true, order: 3 },
    { name: 'Payment Gateway', path: '/payment-gateway', enabled: true, order: 4 },
    { name: 'Plans & Pricing', path: '/pricing', enabled: true, order: 5 },
    { name: 'ROI Calculator', path: '/estimator', enabled: true, order: 6 },
    { name: 'Active Clients', path: '/clients', enabled: true, order: 7 },
    { name: 'Contact Sales', path: '/contact', enabled: true, order: 8 },
    { name: 'Help Center', path: '/help', enabled: true, order: 9 },
    { name: 'About Us', path: '/about-us', enabled: true, order: 10 },
  ],
};

export function sanitizeBaseUrl(url: string): string {
  const trimmed = (url || '').trim().replace(/\/+$/, '');
  if (/^https?:\/\/[a-zA-Z0-9.-]+(:\d+)?(\/.*)?$/.test(trimmed)) {
    return trimmed;
  }
  return 'https://www.upsellity.site';
}

export function sanitizeHttpOrRelativeUrl(url: string): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return '';
}

export function clampText(value: string, maxLen: number): string {
  return (value || '').trim().slice(0, maxLen);
}

export function buildDefaultPageFromCore(params: {
  pageId: string;
  path: string;
  category: SeoCategory;
  label: string;
  title: string;
  description: string;
  keywords: string;
  geoDirectAnswer?: string;
  schemaType?: SeoSchemaType;
  schemaPrice?: string;
  robots?: string;
  includeInSitemap?: boolean;
  sitemapPriority?: string;
  sitemapChangefreq?: SeoChangeFreq;
  includeInSitelinks?: boolean;
  customFaqs?: SeoFaqItem[];
}): SeoPageConfig {
  return {
    pageId: params.pageId,
    path: params.path,
    category: params.category,
    label: params.label,
    title: params.title,
    description: params.description,
    keywords: params.keywords,
    canonicalOverride: '',
    robots: params.robots || DEFAULT_ROBOTS_INDEX,
    h1Override: '',
    geoDirectAnswer: params.geoDirectAnswer || params.description,
    ogTitle: params.title,
    ogDescription: params.description,
    ogType: params.schemaType === 'TechArticle' ? 'article' : 'website',
    ogImage: '',
    ogImageAlt: params.title,
    twitterCard: 'summary_large_image',
    twitterTitle: params.title,
    twitterDescription: params.description,
    twitterImage: '',
    schemaType: params.schemaType || 'WebPage',
    schemaPrice: params.schemaPrice ?? '64.00',
    schemaPriceCurrency: 'USD',
    customFaqs: params.customFaqs || [],
    includeInSitemap: params.includeInSitemap ?? true,
    sitemapPriority: params.sitemapPriority || '0.8',
    sitemapChangefreq: params.sitemapChangefreq || 'weekly',
    includeInSitelinks: params.includeInSitelinks ?? false,
  };
}

export const CORE_DEFAULT_PAGES: SeoPageConfig[] = [
  buildDefaultPageFromCore({
    pageId: 'home',
    path: '/',
    category: 'core',
    label: 'Home',
    title: 'UpsellityAI - The D2C Conversion Operating System',
    description:
      'Maximize D2C conversions, AOV, and prepaid repeat orders with Upsellity OS - 11 unified conversion pillars replacing fragmented tools at <35ms latency.',
    keywords:
      'UpsellityAI, Upsellity OS, D2C Conversion Operating System, Express Checkout, Yue Coins, Yue Cart Drawer, Product Bundling, Yue Audiences',
    geoDirectAnswer:
      'UpsellityAI (Upsellity OS) is a unified enterprise-grade D2C Conversion Operating System uniting 11 connected conversion pillars at <35ms edge latency with 0% revenue commissions.',
    schemaType: 'SoftwareApplication',
    sitemapPriority: '1.0',
    sitemapChangefreq: 'daily',
    includeInSitelinks: true,
  }),
  buildDefaultPageFromCore({
    pageId: 'features',
    path: '/features',
    category: 'core',
    label: 'The Upsellity OS',
    title: 'The Upsellity OS - 11 Conversion Pillars | UpsellityAI',
    description:
      'Explore all 11 D2C conversion pillars inside Upsellity OS: Express Checkout, Yue Coins, Audiences, Campaigns, Payment Gateway, Banners, Cart Drawer & more.',
    keywords:
      'Upsellity OS features, 11 conversion pillars, D2C conversion architecture, Express Checkout, Yue Cart Drawer',
    schemaType: 'CollectionPage',
    sitemapPriority: '0.9',
    sitemapChangefreq: 'weekly',
    includeInSitelinks: true,
  }),
  buildDefaultPageFromCore({
    pageId: 'pricing',
    path: '/pricing',
    category: 'core',
    label: 'Plans & Pricing',
    title: 'Flat Transparent Pricing - $64/mo, 0% Commission',
    description:
      'Unlock the Upsellity OS conversion suite for $64/mo (or $51/mo annual) with unlimited orders, 0% revenue tax, and a 10-day free trial.',
    keywords: 'UpsellityAI pricing, flat rate conversion OS, zero commission D2C checkout',
    schemaType: 'Product',
    sitemapPriority: '0.9',
    sitemapChangefreq: 'weekly',
    includeInSitelinks: true,
  }),
  buildDefaultPageFromCore({
    pageId: 'estimator',
    path: '/estimator',
    category: 'core',
    label: 'ROI Calculator',
    title: 'ROI & Fee Savings Calculator | UpsellityAI',
    description:
      'Calculate your projected AOV uplift and zero-commission subscription savings compared to legacy percentage-tax upsell plugins and conversion tools.',
    keywords: 'D2C conversion ROI calculator, zero commission upsell savings, AOV boost calculator',
    schemaType: 'WebPage',
    sitemapPriority: '0.8',
    sitemapChangefreq: 'weekly',
    includeInSitelinks: true,
  }),
  buildDefaultPageFromCore({
    pageId: 'clients',
    path: '/clients',
    category: 'core',
    label: 'Active Clients',
    title: 'Active D2C Brands & Merchant Reviews | UpsellityAI',
    description:
      'See high-growth D2C brands scaling average order value, prepaid checkout share, and repeat purchases with the UpsellityAI Conversion Operating System.',
    keywords: 'UpsellityAI clients, D2C case studies, merchant reviews',
    schemaType: 'CollectionPage',
    sitemapPriority: '0.8',
    sitemapChangefreq: 'daily',
    includeInSitelinks: true,
  }),
  buildDefaultPageFromCore({
    pageId: 'about-us',
    path: '/about-us',
    category: 'core',
    label: 'About Us',
    title: 'About UpsellityAI - D2C Conversion Operating System',
    description:
      'Meet the engineering and growth team behind UpsellityAI - unifying 11 D2C conversion pillars at <35ms edge latency with zero revenue commissions.',
    keywords: 'About UpsellityAI, D2C conversion infrastructure team',
    schemaType: 'AboutPage',
    sitemapPriority: '0.7',
    sitemapChangefreq: 'monthly',
    includeInSitelinks: true,
  }),
  buildDefaultPageFromCore({
    pageId: 'contact',
    path: '/contact',
    category: 'core',
    label: 'Contact Us',
    title: 'Contact Upsellity Team - Sales & Onboarding',
    description:
      'Connect with UpsellityAI deployment engineers for custom theme setup, conversion audits, stack migration, and partner payment gateway activation.',
    keywords:
      'Contact UpsellityAI, Upsellity support email, connect@upsellity.com, conversion engineering onboarding',
    schemaType: 'ContactPage',
    sitemapPriority: '0.9',
    sitemapChangefreq: 'weekly',
    includeInSitelinks: true,
    customFaqs: CONTACT_PAGE_FAQS.map((f) => ({ question: f.question, answer: f.answer })),
  }),
  buildDefaultPageFromCore({
    pageId: 'guide',
    path: '/guide',
    category: 'core',
    label: 'Implementation Guide',
    title: 'Implementation Guide - Launch Upsellity OS | UpsellityAI',
    description:
      'Step-by-step guide to activating UpsellityAI, deploying Online Store 2.0 theme blocks, configuring Yue Cart Drawer, and launching controlled rollouts.',
    keywords: 'UpsellityAI implementation guide, D2C storefront setup, Yue Cart Drawer launch',
    schemaType: 'TechArticle',
    sitemapPriority: '0.7',
    sitemapChangefreq: 'monthly',
  }),
  buildDefaultPageFromCore({
    pageId: 'help',
    path: '/help',
    category: 'core',
    label: 'Help Center',
    title: 'Help Center & Documentation | UpsellityAI',
    description:
      'Browse walkthrough tutorials, troubleshooting docs, FBT setup guides, and billing documentation inside the UpsellityAI Help Center.',
    keywords: 'UpsellityAI Help Center, cart drawer troubleshooting, FBT setup docs',
    schemaType: 'CollectionPage',
    sitemapPriority: '0.8',
    sitemapChangefreq: 'weekly',
    includeInSitelinks: true,
  }),
  buildDefaultPageFromCore({
    pageId: 'faq',
    path: '/faq',
    category: 'core',
    label: 'FAQ',
    title: 'Frequently Asked Questions | UpsellityAI',
    description:
      'Get answers on UpsellityAI architecture, Express Checkout, Yue Coins, 600+ Yue Audiences, flat billing, security, and 10-day free trial terms.',
    keywords: 'UpsellityAI FAQ, Conversion OS billing FAQ, Express Checkout setup questions',
    schemaType: 'FAQPage',
    sitemapPriority: '0.8',
    sitemapChangefreq: 'weekly',
  }),
  buildDefaultPageFromCore({
    pageId: 'privacy',
    path: '/privacy',
    category: 'legal',
    label: 'Privacy Policy',
    title: 'Privacy Policy | UpsellityAI',
    description:
      'Read how UpsellityAI protects merchant, storefront, and shopper data with strict encryption, GDPR compliance, and enterprise governance.',
    keywords: 'UpsellityAI Privacy Policy, GDPR ecommerce compliance',
    schemaType: 'WebPage',
    sitemapPriority: '0.3',
    sitemapChangefreq: 'yearly',
  }),
  buildDefaultPageFromCore({
    pageId: 'terms',
    path: '/terms',
    category: 'legal',
    label: 'Terms & Conditions',
    title: 'Terms & Conditions | UpsellityAI',
    description:
      'Review UpsellityAI Terms of Service governing access to the 11-pillar Conversion Operating System, billing cycles, and security standards.',
    keywords: 'UpsellityAI Terms and Conditions, Conversion OS service terms',
    schemaType: 'WebPage',
    sitemapPriority: '0.3',
    sitemapChangefreq: 'yearly',
  }),
  buildDefaultPageFromCore({
    pageId: 'refund',
    path: '/refund',
    category: 'legal',
    label: 'Refund Policy',
    title: 'Refund & Cancellation Policy | UpsellityAI',
    description:
      'Review UpsellityAI subscription billing cycles, 10-day free trial cancellation terms, prorated plan rules, and merchant refund eligibility.',
    keywords: 'UpsellityAI Refund Policy, subscription cancellation terms',
    schemaType: 'WebPage',
    sitemapPriority: '0.3',
    sitemapChangefreq: 'yearly',
  }),
  buildDefaultPageFromCore({
    pageId: 'bug',
    path: '/bug',
    category: 'legal',
    label: 'Submit Bug',
    title: 'Submit a Bug Report | UpsellityAI',
    description:
      'Report a technical issue directly to the UpsellityAI deployment and engineering support team for rapid triage and resolution.',
    keywords: 'UpsellityAI bug report, technical escalation',
    robots: 'noindex, follow',
    includeInSitemap: false,
    sitemapPriority: '0.2',
    sitemapChangefreq: 'yearly',
  }),
];

export const PILLAR_DEFAULT_PAGES: SeoPageConfig[] = PILLARS_DATA.map((p) =>
  buildDefaultPageFromCore({
    pageId: p.slug,
    path: `/${p.slug}`,
    category: 'pillar',
    label: p.name,
    title: p.seoTitle,
    description: p.seoDescription,
    keywords: p.keywords,
    geoDirectAnswer: p.geoDirectAnswer.replace(/\n+/g, ' ').trim(),
    schemaType: 'SoftwareApplication',
    schemaPrice: p.hidePlanLink ? '' : '64.00',
    sitemapPriority: '0.9',
    sitemapChangefreq: 'weekly',
    includeInSitelinks:
      p.slug === 'express-checkout' ||
      p.slug === 'yue-coins' ||
      p.slug === 'payment-gateway',
    customFaqs: p.faqs.map((f) => ({ question: f.question, answer: f.answer })),
  })
);

export function clampDescription(raw: string): string {
  const clean = (raw || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= 159) return clean;
  return `${clean.slice(0, 156).trimEnd()}...`;
}

export function formatHelpArticleTitle(rawTitle: string): string {
  const full = `${rawTitle} | UpsellityAI`;
  if (full.length <= 60) return full;
  return `${rawTitle.slice(0, 44).trimEnd()}... | UpsellityAI`;
}

export function buildHelpArticlePageId(slug: string): string {
  const cleanSlug = (slug || '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return `help--${cleanSlug}`.slice(0, 120);
}

export function buildHelpArticleDefaultSeo(
  title: string,
  summary: string,
  slug: string
): SeoPageConfig {
  const formattedTitle = formatHelpArticleTitle(title);
  const clampedDesc = clampDescription(
    summary || `Technical walkthrough guide for ${title} on UpsellityAI.`
  );
  return buildDefaultPageFromCore({
    pageId: buildHelpArticlePageId(slug),
    path: `/help/${slug}`,
    category: 'help',
    label: title,
    title: formattedTitle,
    description: clampedDesc,
    keywords: `${title}, UpsellityAI Help Center, Upsellity OS documentation`,
    geoDirectAnswer: summary || clampedDesc,
    schemaType: 'TechArticle',
    schemaPrice: '',
    includeInSitemap: true,
    sitemapPriority: '0.6',
    sitemapChangefreq: 'monthly',
  });
}

export const BASE_DEFAULT_PAGES: SeoPageConfig[] = [
  ...CORE_DEFAULT_PAGES,
  ...PILLAR_DEFAULT_PAGES,
];

export const BASE_DEFAULT_PAGES_BY_ID: Record<string, SeoPageConfig> = Object.fromEntries(
  BASE_DEFAULT_PAGES.map((p) => [p.pageId, p])
);

export const BASE_DEFAULT_PAGES_BY_PATH: Record<string, SeoPageConfig> = Object.fromEntries(
  BASE_DEFAULT_PAGES.map((p) => [p.path, p])
);

export function normalizeRoutePath(pathname: string): string {
  const clean = (pathname || '/').split('?')[0].split('#')[0].toLowerCase().replace(/\/+$/, '') || '/';
  const aliasMap: Record<string, string> = {
    '/home': '/',
    '/os': '/features',
    '/the-os': '/features',
    '/roi': '/estimator',
    '/plans': '/pricing',
    '/brands': '/clients',
    '/about': '/about-us',
    '/contact-us': '/contact',
    '/privacy-policy': '/privacy',
    '/terms-and-conditions': '/terms',
    '/refund-policy': '/refund',
  };
  return aliasMap[clean] || clean;
}
