import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, Quote, Sparkles } from 'lucide-react';

interface Review {
  rating: number;
  title: string;
  review: string;
  author: string;
  date: string;
  subAuthor?: string;
}

const SHOPIFY_REVIEWS: Review[] = [
  {
    rating: 5,
    title: "Beyond Basic Upsell Templates",
    review: "I run a sock brand on Shopify and was looking for an upsell/cross-sell tool that wouldn't lock us into rigid templates. Upsellity-AI delivered on that. The interface is straightforward enough that we got it running quickly, but the real value is the depth of control - you can fully shape the PDP and cart-page experience, which is where most apps in this space fall short. Personalization works at the individual user level, so the nudges feel relevant rather than generic. For merchants who want to actually own the upsell journey rather than rent a one-size template, this is the answer, we saw an early uplift of 5%-8% in AOV.",
    author: "The Sock Street",
    subAuthor: "Verified Shopify Merchant, India",
    date: "May 25, 2026"
  },
  {
    rating: 5,
    title: "Flexibility Without the Complexity",
    review: "Setup was straightforward, we didn’t run into any major issues. The support team was responsive when we had a small question. What we like was how flexible everything is. It doesn’t feel restrictive like many other tools. We’ve already started seeing better engagement. Overall it has been a smooth experience so far",
    author: "Chidubem Samuel",
    subAuthor: "Verified Shopify Merchant, Ghana",
    date: "May 20, 2026"
  },
  {
    rating: 5,
    title: "Best drawer cart with smart bundling",
    review: "The AI-driven Frequently Bought Together bundles are amazing. Our AOV spiked by 38% in the first two weeks of launching. Support helped customize our slide-out cart colors in under 10 minutes. Absolute game changer!",
    author: "Luxe Wellness",
    date: "May 12, 2026"
  },
  {
    rating: 5,
    title: "Unbelievable AOV Boost",
    review: "We previously used an upsell app that charged us a 2.5% success fee. Switched to Upsellity AI and not only did we get better recommendations and a faster checkout, but we also saved $1,100+ on fees last month alone.",
    author: "Urban Thread Co.",
    date: "April 28, 2026"
  },
  {
    rating: 5,
    title: "Flawless Integration and Speed",
    review: "I was worried it would slow down our Shopify theme like our old cart drawer app, but Upsellity loads instantly (<35ms). The milestone progression bar is gorgeous, and our cart abandonment dropped by 20% right away. High recommendation!",
    author: "Solara Activewear",
    date: "April 15, 2026"
  }
];

export default function ReviewCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isAutoplay, setIsAutoplay] = useState(true);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + SHOPIFY_REVIEWS.length) % SHOPIFY_REVIEWS.length);
  }, []);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % SHOPIFY_REVIEWS.length);
  }, []);

  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoplay, nextSlide]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <div className="w-full mt-16 max-w-4xl mx-auto px-4" id="testimonials">
      {/* Header Section */}
      <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
        <span className="text-xs uppercase tracking-widest font-black bg-[#fff8f2] border border-[#ffe8d9] px-4.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-[0_2px_12px_rgba(255,140,0,0.04)]">
          <Sparkles className="w-3.5 h-3.5 text-[#e23632] animate-pulse" />
          <span className="bg-gradient-to-r from-[#582eb9] via-[#e23632] to-[#ea580c] bg-clip-text text-transparent py-0.5">Shopify App Store Reviews</span>
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4 animate-fade-in">
          Verified Merchant Success
        </h2>
      </div>

      <div 
        className="relative bg-white border border-slate-200/80 rounded-[32px] p-5 md:p-10 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
        onMouseEnter={() => setIsAutoplay(false)}
        onMouseLeave={() => setIsAutoplay(true)}
      >
        {/* Quote watermark background */}
        <div className="absolute right-8 bottom-14 text-slate-100 pointer-events-none select-none">
          <Quote className="w-16 h-16 rotate-180 opacity-45" />
        </div>

        <div className="min-h-[160px] md:min-h-[150px] relative flex flex-col justify-between">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="space-y-3 md:space-y-4"
            >
              {/* Star Rating & App badge */}
              <div className="flex items-center justify-between md:justify-start md:gap-3 md:pr-44">
                <div className="flex gap-1 text-amber-400">
                  {[...Array(SHOPIFY_REVIEWS[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 stroke-amber-500" />
                  ))}
                </div>
                <div className="hidden sm:flex items-center gap-1 text-slate-400 font-mono text-[10px] px-2 py-1 bg-slate-50 border border-slate-100 rounded-lg">
                  <span>Rating: 5.0 / 5.0</span>
                </div>
              </div>

              {/* Title & Comment */}
              <div>
                <h5 className="text-base md:text-lg font-extrabold text-slate-900 leading-snug">
                  "{SHOPIFY_REVIEWS[currentIndex].title}"
                </h5>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed mt-2">
                  {SHOPIFY_REVIEWS[currentIndex].review}
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center justify-between pt-3 md:pt-4 border-t border-slate-100 font-sans">
                <div>
                  <p className="text-xs md:text-sm font-black text-slate-900">
                    {SHOPIFY_REVIEWS[currentIndex].author}
                  </p>
                  <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase mt-0.5">
                    {SHOPIFY_REVIEWS[currentIndex].subAuthor || "Verified Shopify Merchant"}
                  </p>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">
                  {SHOPIFY_REVIEWS[currentIndex].date}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Controls: Bottom native row on mobile, Top-Right on desktop */}
        <div className="flex items-center justify-between md:justify-end gap-2.5 mt-3 md:mt-0 md:absolute md:top-9 md:right-10 z-20">
          <div className="flex items-center gap-1.5">
            {SHOPIFY_REVIEWS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${
                  idx === currentIndex ? 'w-5 bg-slate-900' : 'w-1.5 bg-slate-200 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prevSlide}
              className="w-7 h-7 bg-slate-50/90 hover:bg-slate-100 border border-slate-200/80 text-slate-600 hover:text-slate-900 rounded-lg flex items-center justify-center transition cursor-pointer focus:outline-none active:scale-95"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="w-7 h-7 bg-slate-50/90 hover:bg-slate-100 border border-slate-200/80 text-slate-600 hover:text-slate-900 rounded-lg flex items-center justify-center transition cursor-pointer focus:outline-none active:scale-95"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
