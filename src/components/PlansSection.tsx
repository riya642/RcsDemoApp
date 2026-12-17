import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, ArrowRight } from 'lucide-react';

export default function PlansSection({ isPrimaryHeading = false, h1Override }: { isPrimaryHeading?: boolean; h1Override?: string }) {
  return (
    <div className="w-full">
      {/* PLANS & PRICING CONTENT */}
      <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
        <span className="text-xs uppercase tracking-widest font-black bg-[#fff8f2] border border-[#ffe8d9] px-4.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-[0_2px_12px_rgba(255,140,0,0.04)]">
          <Sparkles className="w-3.5 h-3.5 text-[#e23632] animate-pulse" />
          <span className="bg-gradient-to-r from-[#582eb9] via-[#e23632] to-[#ea580c] bg-clip-text text-transparent py-0.5">UNLIMITED POWERS</span>
        </span>
        {isPrimaryHeading ? (
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none animate-fade-in">
            {h1Override?.trim() || 'Transparent Pricing Plans'}
          </h1>
        ) : (
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none animate-fade-in">
            Transparent Pricing Plans
          </h2>
        )}
        <p className="text-xs text-slate-500 max-w-lg mx-auto font-medium leading-relaxed">
          Choose the pace that matches your storefront. No hidden royalties or percentage taxes - just full capability.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Plan coverage */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="px-3 py-1 bg-emerald-50 border border-emerald-100/80 text-emerald-700 text-[10px] font-black uppercase tracking-wider rounded-full inline-block">
              5X CAPABILITY. 0.5X COST
            </span>
            <h3 className="text-3xl font-black text-slate-955 text-slate-905 tracking-tight">
              Plan coverage**
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed font-semibold">
              Enjoy full enterprise access without any tier friction, limit walls, or variable scale fees.
            </p>
          </div>

          <div className="space-y-3.5">
            {[
              "Everything included",
              "Unlimited Orders",
              "Unlimited Campaigns & Versions",
              "Unlimited Feature Access",
              "Full Platform Support",
              "10 Days Free Trial, Cancel Anytime"
            ].map((coverage, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 shadow-sm">
                  <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3.5]" />
                </div>
                <span className="text-slate-705 font-normal text-sm md:text-md">
                  {coverage}
                </span>
              </div>
            ))}
          </div>
          
          <div className="pt-6 border-t border-slate-200/60">
            <p className="text-slate-400 text-[11px] leading-relaxed font-medium">
              ** Our subscriptions automatically sync through Shopify Billing API for simple, integrated invoices. All plans are protected by our enterprise-grade SLAs. Payment gateways charges, messaging charges additional.
            </p>
          </div>
        </div>

        {/* Right Column: 2 side-by-side Pricing Cards */}
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-8 items-stretch">
          
          {/* Monthly Card */}
          <motion.div
            whileHover={{ y: -8, boxShadow: "0 20px 40px -15px rgba(0,0,0,0.06)" }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-slate-200 rounded-[28px] p-8 flex flex-col justify-between relative overflow-hidden shadow-sm"
          >
            <div className="space-y-6">
              <div>
                <span className="text-slate-400 font-black text-[10px] uppercase tracking-widest block mb-2 font-mono">Monthly Tier</span>
                <h4 className="text-2xl font-black text-slate-900 leading-tight">Monthly Plan</h4>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black text-slate-955 font-black text-slate-900">$64</span>
                <span className="text-slate-450 font-bold text-sm">/ month</span>
              </div>

              <p className="text-slate-500 text-xs leading-relaxed font-medium">
                Perfect for shops rolling out premium personalization without committing up front.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <motion.a
                href="https://apps.shopify.com/upsellity-ai"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-1.5 px-5 py-3 bg-slate-900 hover:bg-slate-950 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow transition cursor-pointer"
              >
                Get Started
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Annual Card */}
          <motion.div
            whileHover={{ y: -8, boxShadow: "0 25px 45px -12px rgba(249,115,22,0.12)" }}
            transition={{ duration: 0.3 }}
            className="bg-orange-50/20 border-2 border-orange-400/80 rounded-[28px] p-8 flex flex-col justify-between relative overflow-hidden shadow-md"
          >
            {/* Best Value Highlight Tag */}
            <div className="absolute top-0 right-0">
              <span className="px-3.5 py-1.5 bg-orange-500 text-white font-black text-[9px] uppercase tracking-widest rounded-bl-xl block font-mono">
                Best Value
              </span>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex flex-col gap-1.5 mb-2">
                  <span className="text-orange-600 font-black text-[10px] uppercase tracking-widest block font-mono">Annual Tier</span>
                  <span className="self-start px-2 py-0.5 bg-emerald-100 border border-emerald-200 text-emerald-700 text-[10px] font-black uppercase tracking-wider rounded-full">
                    Save $65 annually
                  </span>
                </div>
                <h4 className="text-2xl font-black text-slate-900 leading-tight block">Annual Plan</h4>
              </div>

              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-slate-900">$703</span>
                  <span className="text-slate-450 font-bold text-sm">/ year</span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs">
                  <span className="text-slate-400 line-through font-bold text-sm">$768/year</span>
                </div>
              </div>

              <p className="text-slate-500 text-xs leading-relaxed font-semibold">
                The ultimate choice for ambitious stores committing to continuous high-AOV customer pipelines.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <motion.a
                href="https://apps.shopify.com/upsellity-ai"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-1.5 px-5 py-3 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg transition cursor-pointer"
              >
                Get Started
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.a>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Industry Impact & Live Performance */}
      <div className="mt-20 pt-16 border-t border-slate-200/80">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-black bg-[#fff8f2] border border-[#ffe8d9] px-4.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-[0_2px_12px_rgba(255,140,0,0.04)]">
            <Sparkles className="w-3.5 h-3.5 text-[#e23632] animate-pulse" />
            <span className="bg-gradient-to-r from-[#582eb9] via-[#e23632] to-[#ea580c] bg-clip-text text-transparent py-0.5">Industry Impact</span>
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4 animate-fade-in">
            Live Performance Benchmarks
          </h2>
          <p className="text-xs text-slate-500 max-w-lg mx-auto font-medium leading-relaxed">
            Measurable results driving high performing Shopify brands globally.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-5xl mx-auto">
          <div className="p-5 rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:border-orange-200 transition duration-300 flex flex-col justify-center text-center">
            <p className="text-3xl font-black text-slate-900 leading-none">+10M</p>
            <p className="text-[11px] text-slate-550 font-bold tracking-tight mt-2 leading-tight">e-Commerce Orders Optimised</p>
          </div>
          
          <div className="p-5 rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:border-indigo-200 transition duration-300 flex flex-col justify-center text-center">
            <p className="text-3xl font-black text-indigo-600 leading-none">+20%</p>
            <p className="text-[11px] text-slate-550 font-bold tracking-tight mt-2 leading-tight">Shopify Revenue Boosted</p>
          </div>
          
          <div className="p-5 rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:border-purple-200 transition duration-300 flex flex-col justify-center text-center">
            <p className="text-3xl font-black text-purple-600 leading-none">+35%</p>
            <p className="text-[11px] text-slate-550 font-bold tracking-tight mt-2 leading-tight">Average Order Value Growth</p>
          </div>
          
          <div className="p-5 rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:border-red-200 transition duration-300 flex flex-col justify-center text-center">
            <p className="text-3xl font-black text-red-500 leading-none">-25%</p>
            <p className="text-[11px] text-slate-550 font-bold tracking-tight mt-2 leading-tight">Lesser Cart Abandonment</p>
          </div>
          
          <div className="col-span-2 md:col-span-1 p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-orange-500 transition duration-300 flex flex-col justify-center text-center text-white shadow-md relative overflow-hidden">
            <p className="text-3xl font-black text-orange-400 leading-none">+3x</p>
            <p className="text-[11px] text-slate-300 font-bold tracking-tight mt-2 leading-tight">Conversion Rate Increase</p>
            <span className="absolute top-1.5 right-1.5 text-[8px] font-black text-orange-400 bg-orange-500/10 border border-orange-500/20 px-1.5 py-0.5 rounded uppercase tracking-wide">
              Multiplier
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
