import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import {
  Sparkles, Home, Layers, TrendingUp, Users, HelpCircle,
  BookOpen, Info, Shield, FileText, RotateCcw, Mail, Bug, Menu, X,
  ChevronDown, ArrowRight, ShoppingBag, Linkedin, Instagram, Facebook,
  Zap, Coins, Target, Megaphone, CreditCard, Image, AppWindow,
  Layout, Boxes, KeyRound
} from 'lucide-react';
import ActiveClientsSection from './components/ActiveClientsSection';
import ReviewCarousel from './components/ReviewCarousel';
import DifferentiatorSection from './components/DifferentiatorSection';
import SuperpowersSection from './components/SuperpowersSection';
import WhyChooseSection from './components/WhyChooseSection';
import PlansSection from './components/PlansSection';
import VerifiedPartnersSection from './components/VerifiedPartnersSection';
import EstimatorPageSection from './components/EstimatorPageSection';
import ContactForm from './components/ContactForm';
import ContactUsPageSection from './components/ContactUsPageSection';
import FeaturesPageSection from './components/FeaturesPageSection';
import AboutUsSection from './components/AboutUsSection';
import FAQSection from './components/FAQSection';
import ImplementationGuideSection from './components/ImplementationGuideSection';
import HelpCenterSection, { type ActiveHelpArticleMeta } from './components/HelpCenterSection';
import PrivacyPolicySection from './components/PrivacyPolicySection';
import TermsAndConditionsSection from './components/TermsAndConditionsSection';
import RefundPolicySection from './components/RefundPolicySection';
import SubmitBugForm from './components/SubmitBugForm';
import Breadcrumbs from './components/Breadcrumbs';
import PillarDetailPage from './components/PillarDetailPage';
import SeoPortalSection from './components/SeoPortalSection';
import ErrorBoundary from './components/ErrorBoundary';
import {
  PILLARS_DATA,
  PILLARS_BY_SLUG,
  PILLAR_SLUGS,
  isPillarSlug,
  CONTACT_PAGE_FAQS,
  type PillarSlug
} from './data/pillarsData';
import {
  DEFAULT_GLOBAL_SEO_SETTINGS,
  BASE_DEFAULT_PAGES_BY_ID,
  buildHelpArticleDefaultSeo,
  sanitizeBaseUrl,
  type SeoGlobalSettings,
  type SeoPageConfig
} from './data/seoDefaults';
import { fetchLiveSeoData } from './lib/seoStore';

type ViewType =
  | 'home'
  | 'faq'
  | 'about-us'
  | 'estimator'
  | 'pricing'
  | 'features'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'refund'
  | 'guide'
  | 'help'
  | 'bug'
  | 'clients'
  | 'seo-portal'
  | PillarSlug;

const pathToView = (pathname: string): ViewType => {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/home') return 'home';
  const bare = clean.slice(1);
  if (isPillarSlug(bare)) return bare;
  if (clean === '/faq') return 'faq';
  if (clean === '/about-us' || clean === '/about') return 'about-us';
  if (clean === '/estimator' || clean === '/roi') return 'estimator';
  if (clean === '/pricing' || clean === '/plans') return 'pricing';
  if (clean === '/features' || clean === '/os') return 'features';
  if (clean === '/contact' || clean === '/contact-us') return 'contact';
  if (clean === '/privacy' || clean === '/privacy-policy') return 'privacy';
  if (clean === '/terms' || clean === '/terms-and-conditions') return 'terms';
  if (clean === '/refund' || clean === '/refund-policy') return 'refund';
  if (clean === '/guide') return 'guide';
  if (clean === '/help' || clean.startsWith('/help/')) return 'help';
  if (clean === '/bug') return 'bug';
  if (clean === '/clients') return 'clients';
  if (clean === '/seo-portal' || clean === '/admin/seo') return 'seo-portal';
  return 'home';
};

const viewToPath = (view: ViewType): string => {
  if (view === 'home') return '/';
  return `/${view}`;
};

const HERO_METRICS = [
  { id: 'conversion-rate', label: 'Conversion Rate' },
  { id: 'repeat-purchases', label: 'Repeat Purchases' },
  { id: 'known-shoppers', label: 'Known Shoppers' },
  { id: 'campaign-roi', label: 'Campaign ROI' },
  { id: 'prepaid-orders', label: 'Prepaid Orders' },
  { id: 'promo-conversions', label: 'Promo Conversions' },
  { id: 'cart-conversions', label: 'Cart Conversions' },
  { id: 'impulse-buys', label: 'Impulse Buys' },
  { id: 'average-order-value', label: 'Average Order Value' },
  { id: 'add-to-cart-rate', label: 'Add-to-Cart Rate' },
  { id: 'audience-signals', label: 'Audience Signals' },
  { id: 'campaign-reach', label: 'Campaign Reach' },
  { id: 'store-loyalty', label: 'Store Loyalty' },
  { id: 'store-intelligence', label: 'Store Intelligence' },
  { id: 'auto-sign-in', label: 'Auto Sign-In' }
] as const;

const HERO_FEATURES_STRIP = [
  'Express Checkout',
  'Upsellity Coins',
  'Upsellity Audiences',
  'Upsellity Campaigns',
  'Upsellity Logins',
  'Upsellity Payments',
  'Upsellity Banners',
  'Upsellity Cart Drawer',
  'Frequently Bought Together Bundles',
  'Product Bundles',
  'Checkout Urgency Nudge',
  'Interested Products Nudges',
  'Variant Upgrade Nudges',
  'Smart Sign-Up Nudges',
  'Add-More Nudges'
] as const;

function Logo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M30 42L15 57H22V90H30V42Z" fill="#FFAA1C" />
      <path d="M22 90L0 115H30V90H22Z" fill="#FF8C00" />
      <path d="M30 42L45 57H38V90H30V42Z" fill="#FF6E15" />
      <path d="M38 90L37 115H30V90H38Z" fill="#E05E09" />
      <path d="M90 42L75 57H82V90H90V42Z" fill="#945BFF" />
      <path d="M82 90L83 115H90V90H82Z" fill="#582EB9" />
      <path d="M90 42L105 57H98V90H90V42Z" fill="#6D43CB" />
      <path d="M98 90L120 115H90V90H98Z" fill="#493892" />
      <path d="M60 5L40 25H48V90H60V5Z" fill="#FF433E" />
      <path d="M48 90L37 115H60V90H48Z" fill="#D6211E" />
      <path d="M60 5L80 25H72V90H60V5Z" fill="#E0302D" />
      <path d="M72 90L83 115H60V90H72Z" fill="#B21411" />
    </svg>
  );
}

export default function App() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 150]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);

  const [heroMetricIndex, setHeroMetricIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroMetricIndex((prev) => (prev + 1) % HERO_METRICS.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, []);

  const [currentView, setCurrentView] = useState<ViewType>(() => {
    if (typeof window !== 'undefined') {
      return pathToView(window.location.pathname);
    }
    return 'home';
  });

  useEffect(() => {
    const handlePopState = () => {
      const view = pathToView(window.location.pathname);
      setCurrentView(view);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const targetPath = viewToPath(currentView);
    if (currentView === 'help' && window.location.pathname.toLowerCase().startsWith('/help/')) {
      return;
    }
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
  }, [currentView]);

  const [isBugModalOpen, setIsBugModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPagesDropdownOpen, setIsPagesDropdownOpen] = useState(false);
  const [activeHelpArticle, setActiveHelpArticle] = useState<ActiveHelpArticleMeta | null>(null);
  const [seoGlobal, setSeoGlobal] = useState<SeoGlobalSettings>(DEFAULT_GLOBAL_SEO_SETTINGS);
  const [seoOverridesById, setSeoOverridesById] = useState<Record<string, SeoPageConfig>>({});

  useEffect(() => {
    let active = true;
    const loadLiveSeo = async () => {
      const live = await fetchLiveSeoData();
      if (!active) return;
      setSeoGlobal(live.global);
      setSeoOverridesById(live.overridesById);
    };
    loadLiveSeo();
    const handleSeoUpdated = () => {
      loadLiveSeo();
    };
    window.addEventListener('upsellity-seo-updated', handleSeoUpdated);
    return () => {
      active = false;
      window.removeEventListener('upsellity-seo-updated', handleSeoUpdated);
    };
  }, []);

  useEffect(() => {
    if (currentView !== 'help' && activeHelpArticle) {
      setActiveHelpArticle(null);
    }
  }, [currentView, activeHelpArticle]);

  useEffect(() => {
    if (!isContactModalOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsContactModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isContactModalOpen]);

  const pillarViewLabels = Object.fromEntries(PILLARS_DATA.map((p) => [p.slug, p.name]));

  const viewLabels: Record<string, string> = {
    home: 'Home',
    faq: 'FAQ',
    'about-us': 'About Us',
    estimator: 'ROI Calculator',
    pricing: 'Plans',
    features: 'The Upsellity OS',
    contact: 'Contact Us',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    refund: 'Refund Policy',
    guide: 'Implementation Guide',
    help: 'Help Center',
    bug: 'Submit Bug',
    clients: 'Active Clients',
    'seo-portal': 'SEO Portal',
    ...pillarViewLabels
  };

  const activeBasePage: SeoPageConfig | null =
    currentView === 'seo-portal'
      ? null
      : currentView === 'help' && activeHelpArticle
      ? buildHelpArticleDefaultSeo(
          activeHelpArticle.title,
          activeHelpArticle.summary,
          activeHelpArticle.slug
        )
      : BASE_DEFAULT_PAGES_BY_ID[currentView] || BASE_DEFAULT_PAGES_BY_ID.home;

  const activeSeoPage: SeoPageConfig | null = activeBasePage
    ? seoOverridesById[activeBasePage.pageId]
      ? { ...activeBasePage, ...seoOverridesById[activeBasePage.pageId] }
      : activeBasePage
    : null;

  useEffect(() => {
    const pillarData = isPillarSlug(currentView) ? PILLARS_BY_SLUG[currentView] : null;
    const isHelpArticle = currentView === 'help' && activeHelpArticle !== null;
    const baseUrl = sanitizeBaseUrl(seoGlobal.canonicalBaseUrl);

    const setMetaTag = (selector: string, attrName: string, attrValue: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const removeMetaTag = (selector: string) => {
      const el = document.querySelector(selector);
      if (el) el.remove();
    };

    if (seoGlobal.googleSiteVerification?.trim()) {
      setMetaTag(
        'meta[name="google-site-verification"]',
        'name',
        'google-site-verification',
        seoGlobal.googleSiteVerification.trim()
      );
    } else {
      removeMetaTag('meta[name="google-site-verification"]');
    }

    if (seoGlobal.bingSiteVerification?.trim()) {
      setMetaTag(
        'meta[name="msvalidate.01"]',
        'name',
        'msvalidate.01',
        seoGlobal.bingSiteVerification.trim()
      );
    } else {
      removeMetaTag('meta[name="msvalidate.01"]');
    }

    const resolveAbsUrl = (val: string | undefined, fallback: string): string => {
      const trimmed = (val || '').trim();
      if (!trimmed) return fallback;
      if (/^https?:\/\//i.test(trimmed)) return trimmed;
      if (trimmed.startsWith('/')) return `${baseUrl}${trimmed}`;
      return fallback;
    };

    const resolvedLogoUrl = resolveAbsUrl(seoGlobal.logoUrl, `${baseUrl}/favicon.svg`);
    const resolvedDefaultOg = resolveAbsUrl(seoGlobal.defaultOgImage, `${baseUrl}/og-image.jpg`);

    const syncIconLink = (rel: string, withType: boolean) => {
      let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', resolvedLogoUrl);
      if (withType) {
        const mime = /\.png(\?|$)/i.test(resolvedLogoUrl)
          ? 'image/png'
          : /\.jpe?g(\?|$)/i.test(resolvedLogoUrl)
          ? 'image/jpeg'
          : /\.webp(\?|$)/i.test(resolvedLogoUrl)
          ? 'image/webp'
          : /\.ico(\?|$)/i.test(resolvedLogoUrl)
          ? 'image/x-icon'
          : 'image/svg+xml';
        el.setAttribute('type', mime);
      }
    };
    syncIconLink('icon', true);
    syncIconLink('shortcut icon', true);
    syncIconLink('apple-touch-icon', false);

    if (currentView === 'seo-portal' || !activeSeoPage) {
      document.title = 'SEO Command Portal | UpsellityAI';
      setMetaTag('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow');
      setMetaTag(
        'meta[name="description"]',
        'name',
        'description',
        'Internal SEO metadata management portal for UpsellityAI.'
      );
      return;
    }

    const defaultPath = isHelpArticle && activeHelpArticle
      ? `/help/${activeHelpArticle.slug}`
      : viewToPath(currentView);
    const canonicalUrl = activeSeoPage.canonicalOverride?.trim()
      ? activeSeoPage.canonicalOverride.startsWith('http')
        ? activeSeoPage.canonicalOverride
        : `${baseUrl}${activeSeoPage.canonicalOverride.startsWith('/') ? '' : '/'}${activeSeoPage.canonicalOverride}`
      : `${baseUrl}${defaultPath}`;

    const ogImage = resolveAbsUrl(activeSeoPage.ogImage, resolvedDefaultOg);
    const twitterImage = resolveAbsUrl(activeSeoPage.twitterImage, ogImage);
    const ogTitle = activeSeoPage.ogTitle?.trim() || activeSeoPage.title;
    const ogDescription = activeSeoPage.ogDescription?.trim() || activeSeoPage.description;
    const twitterTitle = activeSeoPage.twitterTitle?.trim() || ogTitle;
    const twitterDescription = activeSeoPage.twitterDescription?.trim() || ogDescription;

    document.title = activeSeoPage.title;

    setMetaTag('meta[name="description"]', 'name', 'description', activeSeoPage.description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', activeSeoPage.keywords);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      activeSeoPage.robots || (currentView === 'bug'
        ? 'noindex, follow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1')
    );
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', ogTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', ogDescription);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', activeSeoPage.ogType || 'website');
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'en_US');
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', seoGlobal.siteName || 'UpsellityAI');
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);
    setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', activeSeoPage.ogImageAlt || ogTitle);
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', activeSeoPage.twitterCard || 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', twitterTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', twitterDescription);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', twitterImage);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const syncHreflangLink = (hreflang: string) => {
      let el = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`) as HTMLLinkElement | null;
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', 'alternate');
        el.setAttribute('hreflang', hreflang);
        document.head.appendChild(el);
      }
      el.setAttribute('href', canonicalUrl);
    };
    syncHreflangLink('en');
    syncHreflangLink('x-default');

    setMetaTag('meta[name="nlweb:endpoint"]', 'name', 'nlweb:endpoint', `${baseUrl}/ask`);
    const syncAltDiscoveryLink = (type: string, titleAttr: string, href: string) => {
      let altEl = document.querySelector(`link[rel="alternate"][type="${type}"]`) as HTMLLinkElement | null;
      if (!altEl) {
        altEl = document.createElement('link');
        altEl.setAttribute('rel', 'alternate');
        altEl.setAttribute('type', type);
        document.head.appendChild(altEl);
      }
      altEl.setAttribute('title', titleAttr);
      altEl.setAttribute('href', href);
    };
    syncAltDiscoveryLink(
      'application/nlweb+json',
      `${seoGlobal.siteName || 'UpsellityAI'} NLWeb Manifest`,
      `${baseUrl}/.well-known/nlweb.json`
    );
    syncAltDiscoveryLink(
      'text/plain',
      `${seoGlobal.siteName || 'UpsellityAI'} LLMs Context`,
      `${baseUrl}/llms.txt`
    );

    const orgEntity = {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: seoGlobal.organizationName || 'UpsellityAI',
      alternateName: ['Upsellity', 'Upsellity AI', 'Upsellity OS', 'upsellity.site'],
      url: baseUrl,
      logo: resolvedLogoUrl,
      email: seoGlobal.contactEmail || 'connect@upsellity.com',
      telephone: '+91-999-060-6669',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'New Delhi',
        addressCountry: 'IN'
      },
      parentOrganization: {
        '@type': 'Organization',
        name: 'Baistek Media Solutions Pvt. Ltd.'
      },
      sameAs: seoGlobal.sameAs
    };

    const websiteEntity = {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      name: seoGlobal.siteName || 'UpsellityAI',
      alternateName: ['Upsellity', 'Upsellity AI', 'Upsellity OS', 'upsellity.site'],
      url: baseUrl,
      publisher: { '@id': `${baseUrl}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${baseUrl}/help?q={search_term_string}`
        },
        'query-input': 'required name=search_term_string'
      }
    };

    const enabledSitelinks = (seoGlobal.sitelinks || []).filter((s) => s.enabled);
    const siteNavigationEntity = {
      '@type': 'SiteNavigationElement',
      '@id': `${baseUrl}/#navigation`,
      name: `${seoGlobal.siteName || 'UpsellityAI'} Primary Navigation`,
      hasPart: enabledSitelinks.map((s) => ({
        '@type': 'WebPage',
        name: s.name,
        url: `${baseUrl}${s.path.startsWith('/') ? s.path : `/${s.path}`}`
      }))
    };

    const offerNode = {
      '@type': 'Offer',
      ...(activeSeoPage.schemaPrice ? { price: activeSeoPage.schemaPrice } : {}),
      priceCurrency: activeSeoPage.schemaPriceCurrency || 'USD',
      availability: 'https://schema.org/InStock',
      description:
        pillarData?.hidePlanLink && pillarData.customOfferDescription
          ? pillarData.customOfferDescription
          : 'Flat monthly Upsellity OS subscription with 0% revenue commissions and 10-day free trial.'
    };

    const breadcrumbEntity =
      currentView !== 'home'
        ? {
            '@type': 'BreadcrumbList',
            '@id': `${canonicalUrl}#breadcrumb`,
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${baseUrl}/`
              },
              ...(pillarData
                ? [
                    {
                      '@type': 'ListItem',
                      position: 2,
                      name: 'The Upsellity OS',
                      item: `${baseUrl}/features`
                    },
                    {
                      '@type': 'ListItem',
                      position: 3,
                      name: pillarData.name,
                      item: canonicalUrl
                    }
                  ]
                : isHelpArticle && activeHelpArticle
                ? [
                    {
                      '@type': 'ListItem',
                      position: 2,
                      name: 'Help Center',
                      item: `${baseUrl}/help`
                    },
                    {
                      '@type': 'ListItem',
                      position: 3,
                      name: activeHelpArticle.title,
                      item: canonicalUrl
                    }
                  ]
                : [
                    {
                      '@type': 'ListItem',
                      position: 2,
                      name: viewLabels[currentView] || currentView,
                      item: canonicalUrl
                    }
                  ])
            ]
          }
        : null;

    const effectiveFaqs =
      activeSeoPage.customFaqs && activeSeoPage.customFaqs.length > 0
        ? activeSeoPage.customFaqs
        : pillarData
        ? pillarData.faqs
        : currentView === 'contact'
        ? CONTACT_PAGE_FAQS
        : [];

    const faqEntity =
      effectiveFaqs.length > 0
        ? {
            '@type': 'FAQPage',
            '@id': `${canonicalUrl}#faq`,
            mainEntity: effectiveFaqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
              }
            }))
          }
        : null;

    let graphNodes: Record<string, unknown>[] = [];

    if (pillarData) {
      graphNodes = [
        orgEntity,
        websiteEntity,
        siteNavigationEntity,
        ...(breadcrumbEntity ? [breadcrumbEntity] : []),
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: activeSeoPage.title,
          description: activeSeoPage.description,
          isPartOf: { '@id': `${baseUrl}/#website` },
          about: { '@id': `${canonicalUrl}#software` }
        },
        {
          '@type': activeSeoPage.schemaType || 'SoftwareApplication',
          '@id': `${canonicalUrl}#software`,
          name: `${seoGlobal.siteName || 'UpsellityAI'} - ${pillarData.name}`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Cloud-Based Web Infrastructure',
          url: canonicalUrl,
          description: activeSeoPage.geoDirectAnswer || pillarData.geoDirectAnswer.replace(/\n+/g, ' '),
          featureList: pillarData.capabilities.map((c) => `${c.title}: ${c.desc}`),
          offers: offerNode,
          provider: { '@id': `${baseUrl}/#organization` }
        },
        ...(faqEntity ? [faqEntity] : [])
      ];
    } else if (isHelpArticle && activeHelpArticle) {
      graphNodes = [
        orgEntity,
        websiteEntity,
        siteNavigationEntity,
        ...(breadcrumbEntity ? [breadcrumbEntity] : []),
        {
          '@type': activeSeoPage.schemaType || 'TechArticle',
          '@id': `${canonicalUrl}#article`,
          headline: activeSeoPage.h1Override?.trim() || activeHelpArticle.title,
          description: activeSeoPage.geoDirectAnswer || activeSeoPage.description,
          url: canonicalUrl,
          mainEntityOfPage: canonicalUrl,
          author: { '@id': `${baseUrl}/#organization` },
          publisher: { '@id': `${baseUrl}/#organization` },
          image: ogImage
        },
        ...(faqEntity ? [faqEntity] : [])
      ];
    } else if (currentView === 'contact') {
      graphNodes = [
        orgEntity,
        websiteEntity,
        siteNavigationEntity,
        ...(breadcrumbEntity ? [breadcrumbEntity] : []),
        {
          '@type': 'ContactPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: activeSeoPage.title,
          description: activeSeoPage.description,
          mainEntity: {
            '@type': 'Organization',
            '@id': `${baseUrl}/#organization`,
            contactPoint: [
              {
                '@type': 'ContactPoint',
                contactType: 'sales and technical onboarding',
                email: seoGlobal.contactEmail || 'connect@upsellity.com',
                availableLanguage: ['English']
              }
            ]
          }
        },
        ...(faqEntity ? [faqEntity] : [])
      ];
    } else {
      graphNodes = [
        orgEntity,
        websiteEntity,
        siteNavigationEntity,
        ...(breadcrumbEntity ? [breadcrumbEntity] : []),
        {
          '@type': activeSeoPage.schemaType === 'AboutPage' || activeSeoPage.schemaType === 'CollectionPage'
            ? activeSeoPage.schemaType
            : 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: activeSeoPage.title,
          description: activeSeoPage.description,
          isPartOf: { '@id': `${baseUrl}/#website` }
        },
        {
          '@type': activeSeoPage.schemaType === 'Product' ? 'Product' : 'SoftwareApplication',
          '@id': `${baseUrl}/#software`,
          name: `${seoGlobal.siteName || 'UpsellityAI'} Conversion OS`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Cloud-Based Web Infrastructure',
          url: `${baseUrl}/`,
          description: activeSeoPage.geoDirectAnswer || activeSeoPage.description,
          featureList: PILLARS_DATA.map((p) => `${p.name}: ${p.tagline}`),
          offers: offerNode,
          provider: { '@id': `${baseUrl}/#organization` }
        },
        ...(faqEntity ? [faqEntity] : [])
      ];
    }

    let ldEl = document.getElementById('upsellity-dynamic-jsonld') as HTMLScriptElement | null;
    if (!ldEl) {
      ldEl = document.createElement('script');
      ldEl.id = 'upsellity-dynamic-jsonld';
      ldEl.type = 'application/ld+json';
      document.head.appendChild(ldEl);
    }
    ldEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graphNodes
    });
  }, [currentView, activeHelpArticle, seoGlobal, seoOverridesById, activeSeoPage]);

  type MenuItem = {
    id: ViewType;
    label: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
  };

  const pillarMenuIconMap: Record<
    PillarSlug,
    { icon: React.ComponentType<{ className?: string }>; color: string }
  > = {
    'express-checkout': { icon: Zap, color: 'text-violet-600 bg-violet-50/70 border border-violet-200/70' },
    'yue-coins': { icon: Coins, color: 'text-amber-600 bg-amber-50/70 border border-amber-200/70' },
    'yue-audiences': { icon: Target, color: 'text-teal-600 bg-teal-50/70 border border-teal-200/70' },
    'yue-campaigns': { icon: Megaphone, color: 'text-rose-600 bg-rose-50/70 border border-rose-200/70' },
    'payment-gateway': { icon: CreditCard, color: 'text-sky-600 bg-sky-50/70 border border-sky-200/70' },
    'yue-banners': { icon: Image, color: 'text-blue-600 bg-blue-50/70 border border-blue-200/70' },
    'yue-cart-drawer': { icon: ShoppingBag, color: 'text-orange-600 bg-orange-50/70 border border-orange-200/70' },
    'revenue-triggers': { icon: AppWindow, color: 'text-purple-600 bg-purple-50/70 border border-purple-200/70' },
    'spending-rewards': { icon: Layout, color: 'text-indigo-600 bg-indigo-50/70 border border-indigo-200/70' },
    'product-bundling': { icon: Boxes, color: 'text-emerald-600 bg-emerald-50/70 border border-emerald-200/70' },
    'yue-logins': { icon: KeyRound, color: 'text-cyan-600 bg-cyan-50/70 border border-cyan-200/70' }
  };

  const menuCategories: { title: string; items: MenuItem[] }[] = [
    {
      title: 'The Upsellity OS',
      items: PILLARS_DATA.map((p) => ({
        id: p.slug,
        label: p.name,
        desc: p.tagline,
        icon: pillarMenuIconMap[p.slug].icon,
        color: pillarMenuIconMap[p.slug].color
      }))
    },
    {
      title: 'Pricing & Growth',
      items: [
        { id: 'pricing', label: 'Plans', desc: 'Flat transparent monthly & annual plans', icon: Sparkles, color: 'text-yellow-600 bg-yellow-50/55 border border-yellow-100/50' },
        { id: 'estimator', label: 'ROI Calculator', desc: 'AOV uplift calculator & fee savings', icon: TrendingUp, color: 'text-blue-500 bg-blue-50/55 border border-blue-100/50' },
        { id: 'clients', label: 'Active Clients', desc: 'Live D2C stores & merchant reviews', icon: Users, color: 'text-pink-500 bg-pink-50/55 border border-pink-100/50' }
      ]
    },
    {
      title: 'Company',
      items: [
        { id: 'about-us', label: 'About Us', desc: 'Our mission, team & story', icon: Info, color: 'text-slate-600 bg-slate-100/70 border border-slate-200/70' },
        { id: 'contact', label: 'Contact Us', desc: 'Reach our deployment engineers', icon: Mail, color: 'text-rose-500 bg-rose-50/55 border border-rose-100/50' }
      ]
    },
    {
      title: 'Resources & Support',
      items: [
        { id: 'guide', label: 'Implementation Guide', desc: 'Step-by-step Shopify onboarding', icon: BookOpen, color: 'text-teal-600 bg-teal-50/55 border border-teal-100/50' },
        { id: 'help', label: 'Help Center', desc: 'Knowledge base & walkthrough videos', icon: HelpCircle, color: 'text-sky-600 bg-sky-50/55 border border-sky-100/50' },
        { id: 'faq', label: 'FAQ', desc: 'Common billing & technical questions', icon: HelpCircle, color: 'text-violet-500 bg-violet-50/55 border border-violet-100/50' }
      ]
    },
    {
      title: 'Legal',
      items: [
        { id: 'privacy', label: 'Privacy Policy', desc: 'Data protection & GDPR compliance', icon: Shield, color: 'text-slate-500 bg-slate-50 border border-slate-200/60' },
        { id: 'terms', label: 'Terms & Conditions', desc: 'Service terms & merchant guidelines', icon: FileText, color: 'text-slate-500 bg-slate-50 border border-slate-200/60' },
        { id: 'refund', label: 'Refund Policy', desc: 'Subscription cancellation & refunds', icon: RotateCcw, color: 'text-slate-500 bg-slate-50 border border-slate-200/60' }
      ]
    },
    {
      title: 'Platform',
      items: [
        { id: 'features', label: 'The Upsellity OS', desc: '11 conversion pillars, powers & advantage', icon: Layers, color: 'text-indigo-500 bg-indigo-50/55 border border-indigo-100/50' },
        { id: 'home', label: 'Home', desc: 'Main personalized console & indicators', icon: Home, color: 'text-orange-500 bg-orange-50/55 border border-orange-100/50' }
      ]
    }
  ];

  const scrollToSection = (target: string) => {
    setIsMobileMenuOpen(false);
    setIsPagesDropdownOpen(false);

    const viewSet = new Set<string>([
      'home', 'faq', 'about-us', 'estimator', 'pricing', 'features',
      'contact', 'privacy', 'terms', 'refund', 'guide', 'help', 'bug', 'clients', 'seo-portal',
      ...PILLAR_SLUGS
    ]);

    if (target === 'differentiation' || target === 'pricing' || target === 'estimator') {
      if (currentView !== 'home') {
        setCurrentView('home');
        setTimeout(() => {
          const el = document.getElementById(target);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
        return;
      }
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    if (viewSet.has(target)) {
      setCurrentView(target as ViewType);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans relative overflow-x-hidden">
      {/* Subtle Ambient Background Orbs */}
      <motion.div
        style={{ y: y1 }}
        className="pointer-events-none fixed top-24 -left-48 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl z-0"
      />
      <motion.div
        style={{ y: y2 }}
        className="pointer-events-none fixed top-96 -right-48 w-96 h-96 bg-pink-200/15 rounded-full blur-3xl z-0"
      />

      {/* Sticky Light Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="flex items-center gap-2.5 cursor-pointer text-left shrink-0"
          >
            <div className="w-9 h-9 md:w-10 md:h-10 bg-slate-50 border border-slate-200/80 rounded-xl shadow-xs flex items-center justify-center">
              <Logo className="w-6 h-6 md:w-7 md:h-7" />
            </div>
            <span className="text-lg md:text-xl font-black text-slate-900 tracking-tight">
              Upsellity<span className="text-orange-500">AI</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1.5">
            <a
              href="/features"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('features');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                currentView === 'features' ? 'bg-orange-50 text-orange-600' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              The Upsellity OS
            </a>
            <a
              href="/about-us"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about-us');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                currentView === 'about-us' ? 'bg-orange-50 text-orange-600' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              About Us
            </a>
            <a
              href="/pricing"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('pricing');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                currentView === 'pricing' ? 'bg-orange-50 text-orange-600' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Plans
            </a>
            <a
              href="/clients"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('clients');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                currentView === 'clients' ? 'bg-orange-50 text-orange-600' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Clients
            </a>

            {/* Pages Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsPagesDropdownOpen((v) => !v)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition inline-flex items-center gap-1 cursor-pointer"
              >
                <span>More Menu</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isPagesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isPagesDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setIsPagesDropdownOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-[32rem] max-w-[92vw] bg-white border border-slate-200 rounded-2xl shadow-2xl p-3.5 z-40 space-y-3 max-h-[80vh] overflow-y-auto"
                    >
                      {menuCategories.map((category, catIdx) => (
                        <div key={category.title} className={catIdx > 0 ? 'pt-2.5 border-t border-slate-100' : ''}>
                          <p className="px-2 pb-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400">
                            {category.title}
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                            {category.items.map((item) => {
                              const ItemIcon = item.icon;
                              const isActive = currentView === item.id;
                              return (
                                <a
                                  key={item.id}
                                  href={viewToPath(item.id)}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(item.id);
                                  }}
                                  className={`w-full flex items-center gap-2.5 p-2 rounded-xl text-left transition cursor-pointer ${
                                    isActive ? 'bg-orange-50/70' : 'hover:bg-slate-50'
                                  }`}
                                >
                                  <div className={`p-1.5 rounded-lg shrink-0 ${item.color}`}>
                                    <ItemIcon className="w-4 h-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <p className={`text-xs font-extrabold truncate ${isActive ? 'text-orange-600' : 'text-slate-900'}`}>
                                      {item.label}
                                    </p>
                                    <p className="text-[11px] text-slate-500 truncate">{item.desc}</p>
                                  </div>
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsBugModalOpen(true)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Bug className="w-3.5 h-3.5 text-orange-500" />
              <span>Report Bug</span>
            </button>
            <button
              type="button"
              onClick={() => setIsContactModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white text-xs font-bold shadow-md shadow-orange-200/60 transition cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>Contact Sales</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-slate-200/80 bg-white"
            >
              <div className="px-6 py-4 space-y-4 max-h-[75vh] overflow-y-auto">
                {menuCategories.map((category, catIdx) => (
                  <div key={category.title} className={catIdx > 0 ? 'pt-3 border-t border-slate-100' : ''}>
                    <p className="px-1 pb-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      {category.title}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {category.items.map((item) => {
                        const ItemIcon = item.icon;
                        const isActive = currentView === item.id;
                        return (
                          <a
                            key={item.id}
                            href={viewToPath(item.id)}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToSection(item.id);
                            }}
                            className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left transition cursor-pointer ${
                              isActive ? 'bg-orange-50/70' : 'hover:bg-slate-50'
                            }`}
                          >
                            <div className={`p-1.5 rounded-lg shrink-0 ${item.color}`}>
                              <ItemIcon className="w-3.5 h-3.5" />
                            </div>
                            <span className={`text-xs font-bold ${isActive ? 'text-orange-600' : 'text-slate-800'}`}>
                              {item.label}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                ))}
                <div className="pt-3 border-t border-slate-100 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsBugModalOpen(true);
                    }}
                    className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    Report Bug
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsContactModalOpen(true);
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs font-bold cursor-pointer"
                  >
                    Contact Sales
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Breadcrumbs on Subpages */}
      {currentView !== 'home' && (
        <div className="max-w-7xl mx-auto px-6 pt-6 pb-3 relative z-10">
          <Breadcrumbs
            currentView={currentView}
            onNavigate={(view) => scrollToSection(view)}
            viewLabels={viewLabels}
            parentView={isPillarSlug(currentView) ? 'features' : undefined}
            parentLabel={isPillarSlug(currentView) ? 'The Upsellity OS' : undefined}
          />
        </div>
      )}

      {/* Main Content */}
      {currentView === 'home' ? (
        <>
          {/* HERO SECTION */}
          <section className="relative px-6 md:px-16 pt-12 pb-16 md:pt-16 md:pb-20 bg-gradient-to-b from-orange-50/40 via-white to-white overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-14">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-xl xl:max-w-2xl min-w-0 z-10"
              >
                <div className="inline-flex items-center gap-2.5 bg-[#fff8f2] border border-[#ffe8d9] px-4.5 py-1.5 rounded-full shadow-[0_2px_12px_rgba(255,140,0,0.04)] mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
                  </span>
                  <span className="text-[11px] font-black uppercase tracking-widest bg-gradient-to-r from-[#582eb9] via-[#e23632] to-[#ea580c] bg-clip-text text-transparent">
                    The D2C Conversion Operating System
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-black text-slate-900 tracking-tight leading-[1.08] mb-6">
                  {activeSeoPage?.h1Override?.trim() ? (
                    <span>{activeSeoPage.h1Override}</span>
                  ) : (
                    <>
                      <span className="block whitespace-nowrap">Maximize Your</span>
                      <span className="block relative h-[1.18em] overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={HERO_METRICS[heroMetricIndex].id}
                            initial={{ y: '100%', opacity: 0 }}
                            animate={{ y: '0%', opacity: 1 }}
                            exit={{ y: '-100%', opacity: 0 }}
                            transition={{ duration: 0.35, ease: 'easeInOut' }}
                            className="block whitespace-nowrap text-orange-500"
                          >
                            {HERO_METRICS[heroMetricIndex].label}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                      <span className="block whitespace-nowrap">With Upsellity OS.</span>
                    </>
                  )}
                </h1>

                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  Turn anonymous traffic into higher conversions, bigger baskets, and prepaid repeat orders while slashing RTO, ad waste, and engineering effort.
                </p>

                {/* Feature Strip */}
                <div className="mb-8 w-full overflow-hidden">
                  <div className="relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
                    <motion.div
                      className="flex w-max"
                      animate={{ x: ['0%', '-50%'] }}
                      transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                    >
                      {[0, 1].map((copyIdx) => (
                        <div key={copyIdx} className="flex shrink-0 items-center gap-2.5 pr-2.5">
                          {HERO_FEATURES_STRIP.map((feature) => (
                            <button
                              key={`${copyIdx}-${feature}`}
                              type="button"
                              onClick={() => scrollToSection('differentiation')}
                              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200/90 text-xs font-bold text-slate-700 whitespace-nowrap shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:border-orange-300 hover:text-orange-600 transition-colors cursor-pointer shrink-0"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                              <span>{feature}</span>
                            </button>
                          ))}
                        </div>
                      ))}
                    </motion.div>
                  </div>
                </div>

                <div className="flex gap-2 sm:gap-4 w-full md:w-auto">
                  <motion.button
                    type="button"
                    onClick={() => setIsContactModalOpen(true)}
                    whileHover={{
                      scale: 1.05,
                      boxShadow: '0 20px 30px -10px rgba(249, 115, 22, 0.4)'
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl text-sm md:text-lg font-bold shadow-xl shadow-orange-200/50 cursor-pointer transition-all duration-300 flex items-center justify-center flex-1 md:flex-initial text-center whitespace-nowrap"
                  >
                    Contact Sales
                  </motion.button>

                  <motion.button
                    whileHover="hover"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => scrollToSection('differentiation')}
                    className="bg-white border border-slate-200 text-slate-900 px-4 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl text-sm md:text-lg font-bold shadow-sm hover:bg-slate-50 cursor-pointer flex items-center justify-center gap-1.5 md:gap-2 transition-all duration-300 flex-1 md:flex-initial text-center whitespace-nowrap"
                  >
                    <Layers className="w-3.5 h-3.5 md:w-4 md:h-4 text-orange-500" />
                    Explore 11 Pillars
                  </motion.button>
                </div>

                <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-12 pt-8 border-t border-slate-200/85">
                  <div>
                    <p className="text-xl sm:text-3xl font-black text-slate-900">+35%</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Average Conversion Lift</p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-3xl font-black text-slate-900">1.2B+</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Orders Optimized</p>
                  </div>
                  <div>
                    <p className="text-xl sm:text-3xl font-black text-slate-900">LOWEST</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Price Guaranteed</p>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Performance Dashboard Banner */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                whileHover={{ y: -6, rotate: 0.5 }}
                className="relative w-full lg:max-w-md xl:max-w-lg bg-white rounded-[40px] border border-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-8 z-10"
              >
                <motion.div
                  animate={{ y: [0, -6, 0], rotate: [4, 8, 4], scale: [1, 1.03, 1] }}
                  transition={{ type: 'tween', duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-6 -right-6 bg-orange-500 text-white p-4 rounded-3xl shadow-xl flex flex-col items-center justify-center cursor-default shrink-0 select-none z-20"
                >
                  <span className="text-[10px] font-bold uppercase opacity-80 mb-1">AOV Boost</span>
                  <span className="text-2xl font-black">+64%</span>
                </motion.div>

                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Performance</p>
                    <h3 className="text-3xl font-black text-slate-900">Dashboard</h3>
                  </div>
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full" />
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100">
                      <p className="text-slate-400 text-[10px] font-bold uppercase mb-2">Monthly Revenue</p>
                      <span className="text-2xl font-black text-slate-900">$128.4k</span>
                    </div>
                    <div className="bg-slate-50 rounded-3xl p-5 border border-slate-100">
                      <p className="text-slate-400 text-[10px] font-bold uppercase mb-2">Checkout Lift</p>
                      <span className="text-2xl font-black text-orange-500">+78%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
                      <span>Conversion Boost</span>
                      <span className="text-orange-500">+52%</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '82%' }}
                        transition={{ duration: 1.2, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-orange-400 to-pink-500 rounded-full"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-3 bg-slate-900 text-white rounded-2xl p-4 shadow-md">
                      <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-[10px]">
                        <span>⚡</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-[11px] font-bold text-white">AI Automation Running</p>
                        <p className="text-[10px] text-slate-400">Optimizing 2,492 carts live</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <DifferentiatorSection onNavigatePillar={(slug) => scrollToSection(slug)} showPillarDirectory={false} />
          <SuperpowersSection />
          <WhyChooseSection />

          <ActiveClientsSection />
          <ReviewCarousel />

          <section id="pricing" className="px-6 md:px-16 py-10 md:py-14 bg-slate-50/40 border-t border-slate-100">
            <div className="max-w-7xl mx-auto">
              <PlansSection />
            </div>
          </section>

          <VerifiedPartnersSection />

          <section id="estimator" className="px-6 md:px-16 py-10 md:py-14 bg-white border-t border-slate-100">
            <div className="max-w-7xl mx-auto">
              <EstimatorPageSection />
            </div>
          </section>

          <section id="contact" className="px-6 md:px-16 py-10 md:py-14 bg-white border-t border-slate-200/80">
            <div className="max-w-7xl mx-auto">
              <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
                <span className="text-xs uppercase tracking-widest font-black bg-[#fff8f2] border border-[#ffe8d9] px-4.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-[0_2px_12px_rgba(255,140,0,0.04)]">
                  <Mail className="w-3.5 h-3.5 text-[#e23632] animate-pulse" />
                  <span className="bg-gradient-to-r from-[#582eb9] via-[#e23632] to-[#ea580c] bg-clip-text text-transparent py-0.5">LAUNCH WITH CONFIDENCE</span>
                </span>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4">
                  Contact us
                </h2>
                <p className="text-xs text-slate-500 max-w-lg mx-auto font-medium leading-relaxed">
                  Unify your conversion engine with one Operating System. Leave your details below and we&apos;ll reach out shortly!
                </p>
              </div>
              <ContactForm />
            </div>
          </section>
        </>
      ) : currentView === 'about-us' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="bg-white border border-slate-200/60 p-6 md:p-12 rounded-[32px] shadow-xl shadow-slate-100/50 mb-12">
            <AboutUsSection isPrimaryHeading={true} h1Override={activeSeoPage?.h1Override} />
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      ) : currentView === 'estimator' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="bg-white border border-slate-200/60 p-6 md:p-12 rounded-[32px] shadow-xl shadow-slate-100/50 mb-12">
            <EstimatorPageSection isPrimaryHeading={true} h1Override={activeSeoPage?.h1Override} />
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      ) : currentView === 'pricing' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="bg-white border border-slate-200/60 p-6 md:p-12 text-left rounded-[32px] shadow-xl shadow-slate-100/50 mb-12">
            <PlansSection isPrimaryHeading={true} h1Override={activeSeoPage?.h1Override} />
          </div>
          <ActiveClientsSection />
          <div className="mt-12">
            <ReviewCarousel />
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      ) : currentView === 'clients' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <ActiveClientsSection isPrimaryHeading={true} h1Override={activeSeoPage?.h1Override} />
          <div className="mt-20 pt-16 border-t border-slate-200/80">
            <ReviewCarousel />
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/80">
            <div className="bg-white border border-slate-200/60 p-6 md:p-12 text-left rounded-[32px] shadow-xl shadow-slate-100/50">
              <PlansSection />
            </div>
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      ) : currentView === 'features' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="p-1 md:p-4 mb-12">
            <FeaturesPageSection onNavigatePillar={(slug) => scrollToSection(slug)} h1Override={activeSeoPage?.h1Override} />
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      ) : isPillarSlug(currentView) && PILLARS_BY_SLUG[currentView] ? (
        <motion.div
          key={currentView}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <PillarDetailPage
            pillar={PILLARS_BY_SLUG[currentView]}
            onNavigate={(target) => scrollToSection(target)}
            onOpenContactModal={() => setIsContactModalOpen(true)}
            h1Override={activeSeoPage?.h1Override}
            geoAnswerOverride={activeSeoPage?.geoDirectAnswer}
            faqsOverride={activeSeoPage?.customFaqs}
          />
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      ) : currentView === 'privacy' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="bg-white border border-slate-200/60 p-6 md:p-12 rounded-[32px] shadow-xl shadow-slate-100/50 mb-12">
            <PrivacyPolicySection />
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      ) : currentView === 'terms' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="bg-white border border-slate-200/60 p-6 md:p-12 rounded-[32px] shadow-xl shadow-slate-100/50 mb-12">
            <TermsAndConditionsSection />
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      ) : currentView === 'guide' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="bg-white border border-slate-200/60 p-6 md:p-12 rounded-[32px] shadow-xl shadow-slate-100/50 mb-12">
            <ImplementationGuideSection />
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      ) : currentView === 'refund' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="bg-white border border-slate-200/60 p-6 md:p-12 rounded-[32px] shadow-xl shadow-slate-100/50 mb-12">
            <RefundPolicySection />
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      ) : currentView === 'help' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="bg-white border border-slate-200/60 p-6 md:p-12 rounded-[32px] shadow-xl shadow-slate-100/50 mb-12">
            <HelpCenterSection onActiveArticleChange={setActiveHelpArticle} />
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      ) : currentView === 'contact' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="w-full">
            <ContactUsPageSection
              variant="dedicated"
              onNavigate={(target) => scrollToSection(target)}
              onOpenBugModal={() => setIsBugModalOpen(true)}
              h1Override={activeSeoPage?.h1Override}
            />
          </div>
        </motion.div>
      ) : currentView === 'bug' ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="bg-white border border-slate-200/60 p-6 md:p-10 rounded-[32px] shadow-xl shadow-slate-100/50">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-none mb-6">
              {activeSeoPage?.h1Override?.trim() || 'Submit Bug'}
            </h1>
            <SubmitBugForm isEmbed={true} />
          </div>
        </motion.div>
      ) : currentView === 'seo-portal' ? (
        <div className="max-w-7xl mx-auto px-6 pt-2 pb-14 z-10 relative min-h-[70vh]">
          <ErrorBoundary>
            <SeoPortalSection
              globalSettings={seoGlobal}
              overridesById={seoOverridesById}
              onNavigate={(target) => scrollToSection(target)}
              onLocalStateUpdate={(nextGlobal, nextOverrides) => {
                setSeoGlobal(nextGlobal);
                setSeoOverridesById(nextOverrides);
              }}
            />
          </ErrorBoundary>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto px-6 pt-1 pb-8 md:pt-1 md:pb-12 z-10 relative min-h-[70vh]"
        >
          <div className="bg-white border border-slate-200/60 p-6 md:p-12 rounded-[32px] shadow-xl shadow-slate-100/50 mb-12">
            <FAQSection isPrimaryHeading={true} h1Override={activeSeoPage?.h1Override} />
          </div>
          <div className="mt-20 pt-16 border-t border-slate-200/60 w-full">
            <ContactUsPageSection />
          </div>
        </motion.div>
      )}

      {/* Submit Bug Modal */}
      <AnimatePresence>
        {isBugModalOpen && (
          <div
            onClick={() => setIsBugModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[28px] border border-slate-200 shadow-2xl p-6 md:p-8 w-full max-w-lg overflow-hidden relative text-left"
            >
              <SubmitBugForm onClose={() => setIsBugModalOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Contact Sales Popup Modal */}
      <AnimatePresence>
        {isContactModalOpen && (
          <div
            onClick={() => setIsContactModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl my-auto text-left"
            >
              <ContactForm onClose={() => setIsContactModalOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Light Footer */}
      <footer className="border-t border-slate-200/50 bg-white/80 backdrop-blur-md">
        <div className="px-6 md:px-16 py-10 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 text-sm text-gray-600">
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="inline-flex items-center gap-3 cursor-pointer hover:opacity-90 transition text-left"
            >
              <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl shadow-inner flex items-center justify-center">
                <Logo className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 leading-none">
                Upsellity<span className="text-orange-500">AI</span>
              </h3>
            </a>
            <p className="text-xs text-slate-500 leading-relaxed">
              The unified enterprise-grade D2C Conversion Operating System built for modern brands. Scale AOV, prepaid checkout share, and repeat orders with zero revenue commissions.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://apps.shopify.com/upsellity-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-50 border border-slate-100 hover:border-orange-500 hover:text-orange-500 rounded-xl transition shadow-xs text-slate-500 block"
                title="Shopify App Store"
              >
                <ShoppingBag className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/upsellityai/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-50 border border-slate-100 hover:border-orange-500 hover:text-orange-500 rounded-xl transition shadow-xs text-slate-500 block"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/upsellityai/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-50 border border-slate-100 hover:border-orange-500 hover:text-orange-500 rounded-xl transition shadow-xs text-slate-500 block"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/upsellityin"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-50 border border-slate-100 hover:border-orange-500 hover:text-orange-500 rounded-xl transition shadow-xs text-slate-500 block"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/917290906669"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-50 border border-slate-100 hover:border-orange-500 hover:text-orange-500 rounded-xl transition shadow-xs text-slate-500 block"
                title="WhatsApp"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21Z" />
                  <path d="M9.5 9h1l.7 1.8-.8.8a5.5 5.5 0 0 0 2.8 2.8l.8-.8 1.8.7v1a1 1 0 0 1-1 1A6.5 6.5 0 0 1 8.5 10a1 1 0 0 1 1-1Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Product Scope</h4>
            <div className="space-y-2.5 text-xs text-slate-500">
              <a href="/clients" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('clients'); }}>Clients</a>
              <a href="/pricing" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}>Plans</a>
              <a href="/features" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>The Upsellity OS</a>
              <a href="/estimator" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('estimator'); }}>ROI Calculator</a>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Features</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-slate-500">
              {PILLARS_DATA.map((p) => (
                <a
                  key={p.slug}
                  href={`/${p.slug}`}
                  className="hover:text-orange-500 transition cursor-pointer block"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(p.slug);
                  }}
                >
                  {p.name}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Resources &amp; Legal</h4>
            <div className="space-y-2.5 text-xs text-slate-500">
              <a href="/guide" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('guide'); }}>Implementation Guide</a>
              <a href="/help" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('help'); }}>Help Center</a>
              <a href="/faq" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>FAQ</a>
              <a href="/privacy" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('privacy'); }}>Privacy Policy</a>
              <a href="/terms" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('terms'); }}>Terms &amp; Conditions</a>
              <a href="/refund" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('refund'); }}>Refund Policy</a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Company &amp; Support</h4>
            <div className="space-y-2.5 text-xs text-slate-500">
              <a href="/about-us" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('about-us'); }}>About Us</a>
              <a href="/contact" className="hover:text-orange-500 transition cursor-pointer block" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact Us</a>
              <button
                type="button"
                onClick={() => setIsBugModalOpen(true)}
                className="hover:text-orange-500 transition cursor-pointer block text-left"
              >
                Submit a Bug
              </button>
              <div className="pt-2 space-y-1 text-[11px] text-slate-400">
                <p>connect@upsellity.com</p>
                <a
                  href="tel:+919990606669"
                  className="block hover:text-orange-500 transition cursor-pointer"
                >
                  +91-999 060 6669
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100 py-5 px-6 md:px-16 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
            <span>© {new Date().getFullYear()} UpsellityAI. All rights reserved with Baistek Media Solutions Pvt. Ltd., New Delhi, India</span>
            <span>Built for ambitious D2C brands. Zero revenue commissions.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
