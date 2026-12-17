import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  Zap,
  Coins,
  Target,
  Megaphone,
  CreditCard,
  AppWindow,
  Layout,
  Boxes,
  KeyRound
} from 'lucide-react';
import {
  PILLARS_DATA,
  PILLARS_BY_SLUG,
  type PillarData,
  type PillarTheme
} from '../data/pillarsData';
import SuperpowersSection from './SuperpowersSection';
import WhyChooseSection from './WhyChooseSection';

interface PillarDetailPageProps {
  pillar: PillarData;
  onNavigate: (target: string) => void;
  onOpenContactModal: () => void;
  h1Override?: string;
  geoAnswerOverride?: string;
  faqsOverride?: { question: string; answer: string }[];
}

const THEME_STYLES: Record<
  PillarTheme,
  {
    eyebrowText: string;
    iconBox: string;
    accentBorder: string;
    softPanel: string;
    primaryBtn: string;
    metricText: string;
    stepBadge: string;
    linkHover: string;
  }
> = {
  violet: {
    eyebrowText: 'text-violet-700',
    iconBox: 'bg-violet-50 border-violet-200 text-violet-600',
    accentBorder: 'border-violet-200/80',
    softPanel: 'bg-violet-50/40 border-violet-100',
    primaryBtn: 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-200/70',
    metricText: 'text-violet-600',
    stepBadge: 'bg-violet-600 text-white',
    linkHover: 'hover:border-violet-300 hover:bg-violet-50/30'
  },
  amber: {
    eyebrowText: 'text-amber-700',
    iconBox: 'bg-amber-50 border-amber-200 text-amber-600',
    accentBorder: 'border-amber-200/80',
    softPanel: 'bg-amber-50/40 border-amber-100',
    primaryBtn: 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-200/70',
    metricText: 'text-amber-600',
    stepBadge: 'bg-amber-600 text-white',
    linkHover: 'hover:border-amber-300 hover:bg-amber-50/30'
  },
  teal: {
    eyebrowText: 'text-teal-700',
    iconBox: 'bg-teal-50 border-teal-200 text-teal-600',
    accentBorder: 'border-teal-200/80',
    softPanel: 'bg-teal-50/40 border-teal-100',
    primaryBtn: 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-200/70',
    metricText: 'text-teal-600',
    stepBadge: 'bg-teal-600 text-white',
    linkHover: 'hover:border-teal-300 hover:bg-teal-50/30'
  },
  rose: {
    eyebrowText: 'text-rose-700',
    iconBox: 'bg-rose-50 border-rose-200 text-rose-600',
    accentBorder: 'border-rose-200/80',
    softPanel: 'bg-rose-50/40 border-rose-100',
    primaryBtn: 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-200/70',
    metricText: 'text-rose-600',
    stepBadge: 'bg-rose-600 text-white',
    linkHover: 'hover:border-rose-300 hover:bg-rose-50/30'
  },
  sky: {
    eyebrowText: 'text-sky-700',
    iconBox: 'bg-sky-50 border-sky-200 text-sky-600',
    accentBorder: 'border-sky-200/80',
    softPanel: 'bg-sky-50/40 border-sky-100',
    primaryBtn: 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-200/70',
    metricText: 'text-sky-600',
    stepBadge: 'bg-sky-600 text-white',
    linkHover: 'hover:border-sky-300 hover:bg-sky-50/30'
  },
  blue: {
    eyebrowText: 'text-blue-700',
    iconBox: 'bg-blue-50 border-blue-200 text-blue-600',
    accentBorder: 'border-blue-200/80',
    softPanel: 'bg-blue-50/40 border-blue-100',
    primaryBtn: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200/70',
    metricText: 'text-blue-600',
    stepBadge: 'bg-blue-600 text-white',
    linkHover: 'hover:border-blue-300 hover:bg-blue-50/30'
  },
  orange: {
    eyebrowText: 'text-orange-700',
    iconBox: 'bg-orange-50 border-orange-200 text-orange-600',
    accentBorder: 'border-orange-200/80',
    softPanel: 'bg-orange-50/40 border-orange-100',
    primaryBtn: 'bg-orange-600 hover:bg-orange-700 text-white shadow-orange-200/70',
    metricText: 'text-orange-600',
    stepBadge: 'bg-orange-600 text-white',
    linkHover: 'hover:border-orange-300 hover:bg-orange-50/30'
  },
  purple: {
    eyebrowText: 'text-purple-700',
    iconBox: 'bg-purple-50 border-purple-200 text-purple-600',
    accentBorder: 'border-purple-200/80',
    softPanel: 'bg-purple-50/40 border-purple-100',
    primaryBtn: 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-200/70',
    metricText: 'text-purple-600',
    stepBadge: 'bg-purple-600 text-white',
    linkHover: 'hover:border-purple-300 hover:bg-purple-50/30'
  },
  indigo: {
    eyebrowText: 'text-indigo-700',
    iconBox: 'bg-indigo-50 border-indigo-200 text-indigo-600',
    accentBorder: 'border-indigo-200/80',
    softPanel: 'bg-indigo-50/40 border-indigo-100',
    primaryBtn: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200/70',
    metricText: 'text-indigo-600',
    stepBadge: 'bg-indigo-600 text-white',
    linkHover: 'hover:border-indigo-300 hover:bg-indigo-50/30'
  },
  emerald: {
    eyebrowText: 'text-emerald-700',
    iconBox: 'bg-emerald-50 border-emerald-200 text-emerald-600',
    accentBorder: 'border-emerald-200/80',
    softPanel: 'bg-emerald-50/40 border-emerald-100',
    primaryBtn: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200/70',
    metricText: 'text-emerald-600',
    stepBadge: 'bg-emerald-600 text-white',
    linkHover: 'hover:border-emerald-300 hover:bg-emerald-50/30'
  },
  cyan: {
    eyebrowText: 'text-cyan-700',
    iconBox: 'bg-cyan-50 border-cyan-200 text-cyan-600',
    accentBorder: 'border-cyan-200/80',
    softPanel: 'bg-cyan-50/40 border-cyan-100',
    primaryBtn: 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-cyan-200/70',
    metricText: 'text-cyan-600',
    stepBadge: 'bg-cyan-600 text-white',
    linkHover: 'hover:border-cyan-300 hover:bg-cyan-50/30'
  }
};

function PillarIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'one_click_checkout':
      return <Zap className={className} />;
    case 'upsellity_coins':
      return <Coins className={className} />;
    case 'upsellity_audiences':
      return <Target className={className} />;
    case 'upsellity_campaign':
    case 'promotional_banners':
      return <Megaphone className={className} />;
    case 'upsellity_payments':
      return <CreditCard className={className} />;
    case 'cart_drawer':
      return <Layers className={className} />;
    case 'nudges':
      return <AppWindow className={className} />;
    case 'blocks':
      return <Layout className={className} />;
    case 'frequently_bought':
      return <Boxes className={className} />;
    case 'upsellity_logins':
      return <KeyRound className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

export default function PillarDetailPage({
  pillar,
  onNavigate,
  onOpenContactModal,
  h1Override,
  geoAnswerOverride,
  faqsOverride,
}: PillarDetailPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const styles = THEME_STYLES[pillar.theme];
  const displayHeadline = h1Override?.trim() || pillar.heroHeadline;
  const displayGeoAnswer = geoAnswerOverride?.trim() || pillar.geoDirectAnswer;
  const displayFaqs =
    faqsOverride && faqsOverride.length > 0 ? faqsOverride : pillar.faqs;

  const currentIdx = PILLARS_DATA.findIndex((p) => p.slug === pillar.slug);
  const prevPillar = currentIdx > 0 ? PILLARS_DATA[currentIdx - 1] : null;
  const nextPillar = currentIdx < PILLARS_DATA.length - 1 ? PILLARS_DATA[currentIdx + 1] : null;
  const relatedPillars = pillar.relatedSlugs
    .map((slug) => PILLARS_BY_SLUG[slug])
    .filter((item): item is PillarData => Boolean(item));

  const handleLinkClick = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <article className="space-y-12" aria-labelledby={`pillar-heading-${pillar.slug}`}>
      {/* Hero Section */}
      <header className="bg-white border border-slate-200/80 rounded-[32px] p-7 md:p-12 shadow-xl shadow-slate-100/50">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${styles.iconBox}`}>
              <PillarIcon id={pillar.id} className="w-5 h-5" />
            </div>
            <div>
              <p className={`text-[11px] font-black uppercase tracking-widest ${styles.eyebrowText}`}>
                Pillar {String(pillar.order).padStart(2, '0')} of 11 · {pillar.name}
              </p>
              <p className="text-xs font-semibold text-slate-500">{pillar.tagline}</p>
            </div>
          </div>

          <a
            href="/features"
            onClick={(e) => handleLinkClick(e, 'features')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All 11 Conversion Pillars</span>
          </a>
        </div>

        <h1
          id={`pillar-heading-${pillar.slug}`}
          className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] max-w-4xl"
        >
          {displayHeadline}
        </h1>

        <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
          {pillar.heroSubheadline}
        </p>

        {/* Primary Action Row */}
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={onOpenContactModal}
            className={`px-6 py-3.5 rounded-xl text-sm font-bold shadow-lg transition cursor-pointer inline-flex items-center gap-2 ${styles.primaryBtn}`}
          >
            <span>Deploy {pillar.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {!pillar.hidePlanLink && (
            <a
              href="/pricing"
              onClick={(e) => handleLinkClick(e, 'pricing')}
              className="px-4 py-3 text-xs font-bold text-slate-600 hover:text-slate-900 underline underline-offset-4"
            >
              Included in $64/mo Plan (0% Commission)
            </a>
          )}
        </div>

        {/* Key Outcomes Strip */}
        <div className="mt-10 pt-8 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillar.outcomes.map((outcome) => (
            <div key={outcome.label} className="space-y-1">
              <p className={`text-3xl font-black tracking-tight ${styles.metricText}`}>
                {outcome.metric}
              </p>
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                {outcome.label}
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">{outcome.context}</p>
            </div>
          ))}
        </div>
      </header>

      {/* GEO Entity Definition & Quick Facts Table */}
      <section
        aria-labelledby={`what-is-${pillar.slug}`}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className={`lg:col-span-6 rounded-[28px] border p-7 md:p-9 ${styles.softPanel}`}>
          <h2
            id={`what-is-${pillar.slug}`}
            className="text-xl md:text-2xl font-black text-slate-900 tracking-tight mb-4"
          >
            {pillar.whatIsHeading || `What is ${pillar.name} in UpsellityAI?`}
          </h2>
          <div className="space-y-3">
            {displayGeoAnswer.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-sm md:text-[15px] text-slate-700 leading-relaxed font-medium">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-slate-200/70">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
              {pillar.whyItMattersHeading || 'Why High-Growth D2C Brands Need It'}
            </h3>
            <div className="space-y-2.5">
              {pillar.whyItMatters.split('\n\n').map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0 && pillar.whyItMatters.includes('\n\n')
                      ? 'text-sm font-bold text-slate-800 leading-relaxed'
                      : 'text-sm text-slate-600 leading-relaxed'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-[28px] border border-slate-200/80 p-7 md:p-9 shadow-sm">
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight mb-4">
            {pillar.name} Technical &amp; Commercial Snapshot
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-slate-100">
                {pillar.quickFacts.map((fact) => (
                  <tr key={fact.attribute}>
                    <th
                      scope="row"
                      className="py-3 pr-4 text-xs font-bold text-slate-500 uppercase tracking-wider align-top w-2/5"
                    >
                      {fact.attribute}
                    </th>
                    <td className="py-3 text-sm font-semibold text-slate-800 align-top">
                      {fact.specification}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Core Capabilities Inside This Pillar */}
      <section aria-labelledby={`capabilities-${pillar.slug}`} className="space-y-6">
        <div className="max-w-3xl">
          <p className={`text-xs font-black uppercase tracking-widest mb-2 ${styles.eyebrowText}`}>
            Architecture Breakdown
          </p>
          <h2
            id={`capabilities-${pillar.slug}`}
            className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight"
          >
            All {pillar.capabilities.length} Built-In {pillar.name} Capabilities
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Every capability below runs inside a single unified Conversion Operating System without stitching fragmented point tools or slowing storefront paint times.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillar.capabilities.map((cap, idx) => (
            <div
              key={cap.title}
              className={`bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between transition-all ${styles.linkHover}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">
                    Engine {String(idx + 1).padStart(2, '0')}
                  </span>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${styles.metricText}`} />
                </div>
                <h3 className="text-base font-black text-slate-900 tracking-tight mb-1.5">
                  {cap.title}
                </h3>
                <p className="text-xs font-semibold text-slate-600 mb-3">{cap.desc}</p>
              </div>
              <p className="pt-3 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                {cap.merchantBenefit}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Platform Superpowers & Platform Advantage (Why Choose Upsellity AI?) */}
      <div className="rounded-[32px] border border-slate-200/80 overflow-hidden bg-white shadow-sm">
        <SuperpowersSection />
        <WhyChooseSection />
      </div>

      {/* How It Works & Merchant Use Cases */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-[28px] p-7 md:p-9 space-y-6">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-orange-400 mb-2">
              3-Step Implementation
            </p>
            <h2 className="text-2xl font-black tracking-tight">
              {pillar.howItWorksHeading || `How ${pillar.name} Launches on Shopify`}
            </h2>
          </div>

          <ol className="space-y-6">
            {pillar.howItWorks.map((step, idx) => (
              <li key={step.stepTitle} className="flex items-start gap-4">
                <span
                  className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-black ${styles.stepBadge}`}
                >
                  {idx + 1}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white mb-1">{step.stepTitle}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{step.stepDetail}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-4 text-xs">
            <a
              href="/guide"
              onClick={(e) => handleLinkClick(e, 'guide')}
              className="font-bold text-orange-400 hover:text-orange-300 inline-flex items-center gap-1"
            >
              <span>Read Implementation Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/help"
              onClick={(e) => handleLinkClick(e, 'help')}
              className="font-bold text-slate-300 hover:text-white inline-flex items-center gap-1"
            >
              <span>Browse Help Docs</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-[28px] p-7 md:p-9 space-y-6">
          <div>
            <p className={`text-xs font-black uppercase tracking-widest mb-2 ${styles.eyebrowText}`}>
              Real Storefront Playbooks
            </p>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              When High-Growth Teams Use {pillar.name}
            </h2>
          </div>

          <div className="space-y-4">
            {pillar.useCases.map((uc) => (
              <div
                key={uc.scenario}
                className="p-5 rounded-2xl bg-slate-50/70 border border-slate-100 space-y-1.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-black text-slate-900">{uc.scenario}</h3>
                  <span className="text-[11px] font-bold text-slate-500">
                    Target: {uc.targetAudience}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{uc.execution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillar-Specific FAQ Section (Synced with FAQPage JSON-LD) */}
      <section
        aria-labelledby={`faq-${pillar.slug}`}
        className="bg-white border border-slate-200/80 rounded-[28px] p-7 md:p-10"
      >
        <div className="max-w-3xl mb-6">
          <p className={`text-xs font-black uppercase tracking-widest mb-2 ${styles.eyebrowText}`}>
            Frequently Asked Questions
          </p>
          <h2 id={`faq-${pillar.slug}`} className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            {pillar.name} Questions &amp; Answers
          </h2>
        </div>

        <div className="divide-y divide-slate-100 border-t border-slate-100">
          {displayFaqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left py-2 cursor-pointer group"
                >
                  <span className="text-sm md:text-base font-extrabold text-slate-900 group-hover:text-orange-600 transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-slate-900' : ''
                    }`}
                  />
                </button>
                <div className={isOpen ? 'pt-2 pb-1' : 'sr-only'}>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dark/Orange Support CTA Banner Below FAQ */}
      <section
        aria-labelledby={`support-cta-${pillar.slug}`}
        className="relative overflow-hidden bg-slate-950 text-white rounded-[32px] p-8 md:p-11 border border-slate-800 shadow-xl"
      >
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-16 w-64 h-64 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
          <div className="space-y-2.5 max-w-2xl">
            <h2
              id={`support-cta-${pillar.slug}`}
              className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight"
            >
              Still Unsure How {pillar.name} Can Grow Your Store?
            </h2>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              Let our experts show you how UpsellityAI can help increase conversions, boost prepaid orders, and reduce RTO.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenContactModal}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm font-black shadow-lg shadow-orange-500/25 transition cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <span>Talk to Upsellity Support</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-xs italic text-slate-400 lg:text-right">
              Click to connect with our team and get a personalized walkthrough for your store.
            </p>
          </div>
        </div>
      </section>

      {/* Complementary Pillars Cross-Linking (SEO Crawlability & Discovery) */}
      <section aria-labelledby={`related-${pillar.slug}`} className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
              Connected Architecture
            </p>
            <h2 id={`related-${pillar.slug}`} className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              Pillars That Pair Best With {pillar.name}
            </h2>
          </div>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="text-xs font-bold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1"
          >
            <span>Request Custom Rollout Plan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {relatedPillars.map((rel) => (
            <a
              key={rel.slug}
              href={`/${rel.slug}`}
              onClick={(e) => handleLinkClick(e, rel.slug)}
              className="group bg-white border border-slate-200/80 rounded-2xl p-5 hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                  Pillar {String(rel.order).padStart(2, '0')}
                </p>
                <h3 className="text-base font-black text-slate-900 group-hover:text-orange-600 transition-colors">
                  {rel.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">{rel.tagline}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-slate-700 group-hover:text-orange-600">
                <span>Explore {rel.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>

        {/* Sequential Prev / Next Pillar Navigation */}
        <div className="pt-4 flex items-center justify-between gap-4 border-t border-slate-200/70">
          {prevPillar ? (
            <a
              href={`/${prevPillar.slug}`}
              onClick={(e) => handleLinkClick(e, prevPillar.slug)}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 py-2"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>
                Pillar {String(prevPillar.order).padStart(2, '0')}: {prevPillar.name}
              </span>
            </a>
          ) : (
            <span />
          )}

          {nextPillar ? (
            <a
              href={`/${nextPillar.slug}`}
              onClick={(e) => handleLinkClick(e, nextPillar.slug)}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 py-2 text-right"
            >
              <span>
                Pillar {String(nextPillar.order).padStart(2, '0')}: {nextPillar.name}
              </span>
              <ChevronRight className="w-4 h-4" />
            </a>
          ) : (
            <span />
          )}
        </div>
      </section>
    </article>
  );
}
