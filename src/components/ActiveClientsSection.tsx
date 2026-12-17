import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, TrendingUp, Heart, Shield, Award, CheckCircle } from 'lucide-react';

import { sockStreetLogoBase64, dragonHillLogoBase64 } from './base64Logos';

interface BrandClient {
  name: string;
  industry: string;
  uplift?: string;
  strategyUsed?: string;
  bgColor: string;
  accentColor: string;
  logoSvg: React.ReactNode;
  hasReview?: boolean;
}

export default function ActiveClientsSection({ isPrimaryHeading = false, h1Override }: { isPrimaryHeading?: boolean; h1Override?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isAutoplay, setIsAutoplay] = useState(true);

  const BRANDS: BrandClient[] = [
    {
      name: "Louis Stitch",
      industry: "Premium Footwear & Luxury Goods",
      bgColor: "bg-amber-50/50 border-amber-100/50",
      accentColor: "text-amber-600",
      logoSvg: (
        <img 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4VULfw2iNtvlYmzsM2WojEFVE29_MQkL-lw&s" 
          alt="Louis Stitch Logo" 
          className="w-10 h-10 shrink-0 rounded-lg object-cover"
          referrerPolicy="no-referrer"
        />
      ),
      hasReview: false
    },
    {
      name: "The Sock Street",
      industry: "Lifestyle Hosiery & Apparel Boutique",
      uplift: "+15.2% Order Value Uplift",
      strategyUsed: "Frequently Bought Together Bundles",
      bgColor: "bg-indigo-50/50 border-indigo-100/50",
      accentColor: "text-indigo-600",
      logoSvg: (
        <img 
          src={sockStreetLogoBase64} 
          alt="The Sock Street Logo" 
          className="w-10 h-10 shrink-0 rounded-lg object-cover"
          referrerPolicy="no-referrer"
        />
      ),
      hasReview: true
    },
    {
      name: "Dragon Hill",
      industry: "Contemporary Fashion & Outdoor Apparel",
      uplift: "+18.9% Conversion Boost",
      strategyUsed: "Precheck Checkout Progress Milestones",
      bgColor: "bg-rose-50/50 border-rose-100/50",
      accentColor: "text-rose-600",
      logoSvg: (
        <img 
          src={dragonHillLogoBase64} 
          alt="Dragon Hill Logo" 
          className="w-10 h-10 shrink-0 rounded-lg object-cover"
          referrerPolicy="no-referrer"
        />
      ),
      hasReview: true
    },
    {
      name: "Imvelo",
      industry: "Sustainable Goods & Eco-friendly Accessories",
      uplift: "+26.3% Dynamic Revenue Growth",
      strategyUsed: "Smart Post-Purchase Upsell Trigger",
      bgColor: "bg-emerald-50/50 border-emerald-100/50",
      accentColor: "text-emerald-600",
      logoSvg: (
        <svg className="w-10 h-10 shrink-0 text-slate-700 stroke-[1.25]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          {/* Elegant double-leaf botanical structure inside circular seal */}
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M12 3c-4.97 0-9 4.03-9 9 0 3.33 1.81 6.24 4.5 7.8M12 3c4.97 0 9 4.03 9 9 0 3.33-1.81 6.24-4.5 7.8" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25c2.5-1.5 5 0 5 3.75s-2.5 5.25-5 5.25" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25c-2.5-1.5-5 0-5 3.75s2.5 5.25 5 5.25" />
        </svg>
      ),
      hasReview: true
    },
    {
      name: "Epitomart",
      industry: "Curated Premium Global Marketplace",
      uplift: "+22.7% Lifespan Value Increase",
      strategyUsed: "Intelligent Cross-sale Recommendations",
      bgColor: "bg-purple-50/50 border-purple-100/50",
      accentColor: "text-purple-600",
      logoSvg: (
        <svg className="w-10 h-10 shrink-0 text-slate-700 stroke-[1.25]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          {/* Three dimensional structural cubic grid depicting a global hub */}
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21V9.75M3.284 14.253A8.987 8.987 0 013 12c0-4.97 4.03-9 9-9s9 4.03 9 9a8.987 8.987 0 01-.284 2.253m0 0A8.995 8.995 0 0112 21M3.284 14.253L12 9.75m0 0l8.716 4.503" />
        </svg>
      ),
      hasReview: true
    }
  ];

  const FEEDBACK_BRANDS = BRANDS.filter(b => b.hasReview !== false);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + FEEDBACK_BRANDS.length) % FEEDBACK_BRANDS.length);
  }, [FEEDBACK_BRANDS.length]);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % FEEDBACK_BRANDS.length);
  }, [FEEDBACK_BRANDS.length]);

  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoplay, nextSlide]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 120 : -120,
      opacity: 0,
      scale: 0.95
    })
  };

  return (
    <div id="active-clients" className="w-full mt-24 mb-6 max-w-5xl mx-auto px-4">
      {/* Top Section Headers inside clients layer */}
      <div className="max-w-3xl mx-auto text-center mb-12 space-y-4">
        {/* Hero highlighted text */}
        <span className="text-xs uppercase tracking-widest font-black bg-indigo-50 border border-indigo-100 text-indigo-700 px-4.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-[0_2px_12px_rgba(79,70,229,0.04)]">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
          <span className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-[#ea580c] bg-clip-text text-transparent py-0.5 font-extrabold">
            Elite Shopify Power Group
          </span>
        </span>

        {/* Headline */}
        {isPrimaryHeading ? (
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-3">
            {h1Override?.trim() || 'Powering High-Growth Brands'}
          </h1>
        ) : (
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-3">
            Powering High-Growth Brands
          </h2>
        )}

        {/* Description */}
        <p className="text-slate-550 text-xs max-w-xl mx-auto font-semibold leading-relaxed">
          Unlock higher average order value and conversion rates with one unified Conversion OS powering high-growth D2C brands around the globe.
        </p>
      </div>

      {/* Static Brand Row (Large Desktop Overview) - Ensures both a fluid carousel & unified grid option representable in uniform size/style */}
      <div className="hidden lg:grid grid-cols-5 gap-4 mb-8">
        {BRANDS.map((brand) => {
          const feedbackIdx = FEEDBACK_BRANDS.findIndex(b => b.name === brand.name);
          const isSelected = feedbackIdx === currentIndex && feedbackIdx !== -1;

          return (
            <div 
              key={brand.name}
              className={`p-5 rounded-[24px] border ${isSelected ? 'border-orange-500 bg-orange-50/10 shadow-md ring-2 ring-orange-400/20' : 'border-slate-200/80 bg-white shadow-sm'} hover:shadow-md transition duration-300 flex flex-col justify-between h-44 cursor-pointer`}
              onClick={() => {
                if (feedbackIdx !== -1) {
                  setDirection(feedbackIdx > currentIndex ? 1 : -1);
                  setCurrentIndex(feedbackIdx);
                }
              }}
            >
              {/* Logo area */}
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl bg-slate-50 border border-slate-100 ${isSelected ? brand.accentColor : 'text-slate-600'}`}>
                  {brand.logoSvg}
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 tracking-tight">{brand.name}</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{brand.industry.split(' ')[0]}</p>
                </div>
              </div>

              {/* Performance metric or Clean Brand Status */}
              <div className="mt-4 pt-3 border-t border-slate-100/80">
                {brand.uplift && brand.strategyUsed ? (
                  <>
                    <span className={`text-xs font-extrabold ${brand.accentColor} flex items-center gap-1`}>
                      <TrendingUp className="w-3 h-3" />
                      {brand.uplift.split(' ')[0]}
                    </span>
                    <p className="text-[10px] text-slate-500 font-bold tracking-tight mt-0.5 line-clamp-1">{brand.strategyUsed}</p>
                  </>
                ) : (
                  <>
                    <span className="text-xs font-extrabold text-slate-600 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-emerald-500" />
                      Verified Merchant
                    </span>
                    <p className="text-[10px] text-slate-400 font-bold tracking-tight mt-0.5 line-clamp-1">Active Client Logo</p>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Animated Carousel View Container (Targeted Carousel Format for exact match across responsive widths) */}
      <div 
        className="relative bg-gradient-to-br from-white to-slate-50/50 border border-slate-200/70 rounded-[32px] p-5 md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
        onMouseEnter={() => setIsAutoplay(false)}
        onMouseLeave={() => setIsAutoplay(true)}
      >
        <div className="min-h-[140px] relative flex flex-col justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="flex flex-col md:flex-row items-center gap-4 md:gap-6"
            >
              {/* BRAND LOGO CARD (SAME STYLE & SIZE FOR EVERY BRAND) */}
              <div className={`w-full md:w-56 h-28 md:h-32 p-5 md:p-6 rounded-2xl border ${FEEDBACK_BRANDS[currentIndex].bgColor} bg-white flex flex-col justify-center items-center gap-2 md:gap-2.5 shadow-sm min-w-56 shrink-0`}>
                <div className={`${FEEDBACK_BRANDS[currentIndex].accentColor} p-2 bg-white rounded-xl shadow-xs border border-slate-100`}>
                  {FEEDBACK_BRANDS[currentIndex].logoSvg}
                </div>
                <p className="text-md font-black text-slate-900 tracking-tight text-center leading-none">
                  {FEEDBACK_BRANDS[currentIndex].name}
                </p>
              </div>

              {/* BRAND DESCRIPTION OR DETAILS WITH BRAND SUCCESS SUMMARY */}
              <div className="flex-1 text-center md:text-left space-y-2 md:space-y-3">
                <div className="md:pr-44">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 text-[10px] uppercase tracking-widest font-black rounded-full bg-slate-100 text-slate-600`}>
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                    {FEEDBACK_BRANDS[currentIndex].industry}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-tight">
                  Accelerated AOV strategy powering <span className={FEEDBACK_BRANDS[currentIndex].accentColor}>{FEEDBACK_BRANDS[currentIndex].uplift}</span>
                </h3>

                <p className="text-xs text-slate-500 font-medium max-w-2xl leading-relaxed">
                  Integrating our optimized web interfaces and dynamic cart workflows has successfully driven instant merchant performance metrics under our robust execution engine: <strong className="text-slate-800">{FEEDBACK_BRANDS[currentIndex].strategyUsed}</strong>.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Controls: Bottom native row on mobile, Top-Right on desktop */}
        <div className="flex items-center justify-between md:justify-end gap-2.5 mt-3.5 md:mt-0 md:absolute md:top-7 md:right-8 z-20">
          <div className="flex items-center gap-1.5">
            {FEEDBACK_BRANDS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx ? 'w-5 bg-slate-900' : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to brand slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button 
              type="button"
              onClick={prevSlide}
              className="w-7 h-7 rounded-lg border border-slate-200/80 bg-white/90 text-slate-600 hover:bg-slate-100 hover:text-slate-900 flex items-center justify-center active:scale-95 transition cursor-pointer"
              aria-label="Previous Brand"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button 
              type="button"
              onClick={nextSlide}
              className="w-7 h-7 rounded-lg border border-slate-200/80 bg-white/90 text-slate-600 hover:bg-slate-100 hover:text-slate-900 flex items-center justify-center active:scale-95 transition cursor-pointer"
              aria-label="Next Brand"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
