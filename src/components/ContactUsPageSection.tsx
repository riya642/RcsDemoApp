import React, { useState } from 'react';
import {
  Bug,
  ChevronDown,
  Globe,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  ShoppingBag
} from 'lucide-react';
import ContactForm from './ContactForm';
import { CONTACT_PAGE_FAQS } from '../data/pillarsData';

interface ContactUsPageSectionProps {
  variant?: 'embedded' | 'dedicated';
  onNavigate?: (target: string) => void;
  onOpenBugModal?: () => void;
  h1Override?: string;
}

const CONTACT_QUICK_FACTS = [
  { attribute: 'Direct Support Email', specification: 'connect@upsellity.com' },
  { attribute: 'Engineering Response SLA', specification: 'Within 1 business day' },
  { attribute: 'Platform Compatibility', specification: 'Shopify & Shopify Plus (Online Store 2.0 & custom themes)' },
  { attribute: 'Included Trial & Plan', specification: '10-day free trial · $64/month flat · 0% GMV commissions' },
  { attribute: 'Performance Guardrail', specification: '<35ms edge evaluation latency across all 11 pillars' },
  { attribute: 'Supported Channels', specification: 'Shopify App Store, Live Chat, Onboarding Form & Email' }
];

export default function ContactUsPageSection({
  variant = 'embedded',
  onNavigate,
  onOpenBugModal,
  h1Override
}: ContactUsPageSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  if (variant === 'embedded') {
    return (
      <div className="w-full">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-black bg-[#fff8f2] border border-[#ffe8d9] px-4.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-[0_2px_12px_rgba(255,140,0,0.04)]">
            <Mail className="w-3.5 h-3.5 text-[#e23632] animate-pulse" />
            <span className="bg-gradient-to-r from-[#582eb9] via-[#e23632] to-[#ea580c] bg-clip-text text-transparent py-0.5">
              LAUNCH WITH CONFIDENCE
            </span>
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
    );
  }

  const handleNavClick = (e: React.MouseEvent, target: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <article className="w-full space-y-12" aria-labelledby="contact-page-heading">
      {/* Dedicated Hero */}
      <header className="bg-white border border-slate-200/80 rounded-[32px] p-7 md:p-12 shadow-xl shadow-slate-100/50">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <p className="text-xs font-black uppercase tracking-widest text-orange-600 inline-flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>UpsellityAI Merchant Onboarding &amp; Support</span>
          </p>
          <a
            href="/features"
            onClick={(e) => handleNavClick(e, 'features')}
            className="text-xs font-bold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Explore All 11 Conversion Pillars</span>
          </a>
        </div>

        <h1
          id="contact-page-heading"
          className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] max-w-4xl"
        >
          {h1Override?.trim() || 'Contact Upsellity Team & Launch With Confidence.'}
        </h1>

        <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
          Connect directly with our sales team and deployment engineers for custom store theme setup, conversion audits, migration from legacy upsell stacks, and partner payment gateway activation.
        </p>

        {/* Direct Contact Channels Grid */}
        <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="mailto:connect@upsellity.com"
            className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-orange-300 hover:bg-orange-50/30 transition-all space-y-1.5 block"
          >
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-orange-600">
              <Mail className="w-4 h-4" />
              <span>Direct Email</span>
            </div>
            <p className="text-sm font-bold text-slate-900 break-all">connect@upsellity.com</p>
            <p className="text-xs text-slate-500">Sales, onboarding &amp; technical queries</p>
          </a>

          <a
            href="https://apps.shopify.com/upsellity-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-orange-300 hover:bg-orange-50/30 transition-all space-y-1.5 block"
          >
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-700">
              <ShoppingBag className="w-4 h-4" />
              <span>Shopify App Store</span>
            </div>
            <p className="text-sm font-bold text-slate-900">Install UpsellityAI</p>
            <p className="text-xs text-slate-500">Start your 10-day free Shopify trial</p>
          </a>

          <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-700">
              <Globe className="w-4 h-4 text-sky-600" />
              <span>Official Social Channels</span>
            </div>
            <div className="flex items-center gap-3 pt-0.5">
              <a
                href="https://www.linkedin.com/company/upsellityai/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-orange-600"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://www.instagram.com/upsellityai/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-orange-600"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
            </div>
            <p className="text-xs text-slate-500">Product updates &amp; D2C benchmarks</p>
          </div>

          <button
            type="button"
            onClick={() => (onOpenBugModal ? onOpenBugModal() : onNavigate?.('bug'))}
            className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-orange-300 hover:bg-orange-50/30 transition-all space-y-1.5 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-rose-600">
              <Bug className="w-4 h-4" />
              <span>Issue Reporting</span>
            </div>
            <p className="text-sm font-bold text-slate-900">Submit a Bug Report</p>
            <p className="text-xs text-slate-500">Direct priority escalation to engineering</p>
          </button>
        </div>
      </header>

      {/* Primary Contact Form + Onboarding Process */}
      <section aria-labelledby="contact-form-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <div className="mb-6">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-1">
              Request Guided Onboarding
            </p>
            <h2 id="contact-form-heading" className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
              Speak With a Deployment Engineer
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Tell us about your Shopify store below - our team will map your highest-leverage AOV and prepaid checkout wins.
            </p>
          </div>
          <ContactForm />
        </div>

        <div className="lg:col-span-5 space-y-6">
          {/* GEO Quick Facts Table */}
          <div className="bg-white border border-slate-200/80 rounded-[28px] p-7">
            <h2 className="text-lg font-black text-slate-900 tracking-tight mb-3">
              UpsellityAI Support &amp; Pricing Summary
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <tbody className="divide-y divide-slate-100">
                  {CONTACT_QUICK_FACTS.map((fact) => (
                    <tr key={fact.attribute}>
                      <th
                        scope="row"
                        className="py-2.5 pr-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 align-top w-2/5"
                      >
                        {fact.attribute}
                      </th>
                      <td className="py-2.5 text-xs font-semibold text-slate-800 align-top">
                        {fact.specification}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Page FAQs (Synced with FAQPage JSON-LD) */}
      <section
        aria-labelledby="contact-faq-heading"
        className="bg-white border border-slate-200/80 rounded-[28px] p-7 md:p-10"
      >
        <div className="max-w-3xl mb-6">
          <p className="text-xs font-black uppercase tracking-widest text-orange-600 mb-2">
            Onboarding &amp; Support FAQ
          </p>
          <h2 id="contact-faq-heading" className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            Common Questions Before Reaching Out
          </h2>
        </div>

        <div className="divide-y divide-slate-100 border-t border-slate-100">
          {CONTACT_PAGE_FAQS.map((item, idx) => {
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
    </article>
  );
}
