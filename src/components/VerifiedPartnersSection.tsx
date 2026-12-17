import React from 'react';

interface PartnerItem {
  id: string;
  name: string;
}

const PARTNERS: PartnerItem[] = [
  { id: 'meta', name: 'Meta' },
  { id: 'whatsapp', name: 'WhatsApp' },
  { id: 'times-internet', name: 'Times Internet' },
  { id: 'gupshup', name: 'Gupshup' },
  { id: 'razorpay', name: 'Razorpay' },
  { id: 'payu', name: 'PayU' },
  { id: 'shopify', name: 'Shopify' },
  { id: 'google-ads', name: 'Google Ads' },
  { id: 'aws', name: 'Amazon Web Services' },
  { id: 'google-rcs', name: 'Google RCS' },
  { id: 'google-cloud', name: 'Google Cloud' },
  { id: 'jio', name: 'Jio' },
  { id: 'airtel', name: 'Airtel' },
  { id: 'vi', name: 'Vi' },
  { id: 'chatgpt', name: 'ChatGPT' },
  { id: 'anthropic', name: 'Anthropic' }
];

export default function VerifiedPartnersSection() {
  return (
    <section
      id="verified-partners"
      aria-labelledby="verified-partners-heading"
      className="px-6 md:px-16 py-10 md:py-12 bg-white border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-orange-600">
            Verified Technology Partners
          </p>
          <h2
            id="verified-partners-heading"
            className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight text-balance"
          >
            Deep Tech-Level Integrations With Leading SaaS Businesses
          </h2>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
            Native API, payment rail, telecom, cloud, and messaging partnerships built directly into Upsellity OS.
          </p>
        </div>

        {/* Compact Rotating Partner Carousel */}
        <div className="partner-marquee-wrapper relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="partner-marquee-track">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1}
                className="flex shrink-0 items-center gap-3 pr-3"
              >
                {PARTNERS.map((partner) => (
                  <div
                    key={`${copyIdx}-${partner.id}`}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-200/90 text-xs md:text-sm font-bold text-slate-800 whitespace-nowrap shadow-[0_1px_3px_rgba(15,23,42,0.04)] shrink-0 select-none"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                    <span>{partner.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
