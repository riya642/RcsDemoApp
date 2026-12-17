import React from 'react';
import DifferentiatorSection from './DifferentiatorSection';
import SuperpowersSection from './SuperpowersSection';
import WhyChooseSection from './WhyChooseSection';

interface FeaturesPageSectionProps {
  onNavigatePillar?: (slug: string) => void;
  h1Override?: string;
}

export default function FeaturesPageSection({ onNavigatePillar, h1Override }: FeaturesPageSectionProps) {
  return (
    <div className="space-y-4">
      {/* 1. Operating System Architecture: 11 Conversion Pillars */}
      <div className="bg-white rounded-[32px] border border-slate-100/80 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.02)] overflow-hidden">
        <DifferentiatorSection onNavigatePillar={onNavigatePillar} isPrimaryHeading={true} h1Override={h1Override} />
      </div>

      {/* 2. CONVERSION COMMAND CENTER: Platform Superpowers */}
      <div className="bg-white rounded-[32px] border border-slate-100/80 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.02)] overflow-hidden mt-8">
        <SuperpowersSection />
      </div>

      {/* 3. Platform Advantage: Why Choose Upsellity AI? */}
      <div className="bg-white rounded-[32px] border border-slate-100/80 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.02)] overflow-hidden mt-8">
        <WhyChooseSection />
      </div>
    </div>
  );
}
