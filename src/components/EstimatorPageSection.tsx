import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Check, ArrowRight } from 'lucide-react';

export default function EstimatorPageSection({ isPrimaryHeading = false, h1Override }: { isPrimaryHeading?: boolean; h1Override?: string }) {
  const [storeRevenue, setStoreRevenue] = useState(25000);
  const expectedAOVUpliftPercent = 35;
  const feeOfOtherUpsellAppsPercent = 2.5;

  const estimatedUpsellGain = Math.round((storeRevenue * expectedAOVUpliftPercent) / 100);
  const competitiveFeesSaved = Math.round((storeRevenue * feeOfOtherUpsellAppsPercent) / 100);
  const netRoiValue = estimatedUpsellGain + competitiveFeesSaved - 64;

  return (
    <div className="w-full">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start text-left mx-auto max-w-xl lg:max-w-none"
        >
          <div className="inline-flex items-center gap-1.5 px-4.5 py-1.5 bg-[#fff8f2] border border-[#ffe8d9] text-xs font-black uppercase tracking-widest rounded-full mb-4 shadow-[0_2px_12px_rgba(255,140,0,0.04)]">
            <TrendingUp className="w-3.5 h-3.5 text-[#e23632]" />
            <span className="bg-gradient-to-r from-[#582eb9] via-[#e23632] to-[#ea580c] bg-clip-text text-transparent py-0.5">DYNAMIC VALUE ESTIMATOR</span>
          </div>
          
          {isPrimaryHeading ? (
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4">
              {h1Override?.trim() || 'No Surcharge'}
            </h1>
          ) : (
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4">
              No Surcharge
            </h2>
          )}
          
          <p className="text-xs text-slate-500 max-w-lg font-medium leading-relaxed mb-6">
            Stop Paying Commissions on Your Upsell Revenue
          </p>
          
          <p className="text-gray-650 text-sm leading-relaxed mb-5">
            Most legacy upsell tools and plugins charge 1%–3.5% of upsell revenue, turning your growth into their profit. The more you sell, the more you pay - for the exact same technology.
          </p>

          <p className="text-gray-650 text-sm leading-relaxed mb-5">
            Upsellity AI follows a different philosophy. One transparent subscription. No commissions. No revenue sharing. No scaling penalties.
          </p>

          <p className="text-gray-650 text-sm leading-relaxed mb-6">
            For just <span className="font-extrabold text-slate-900">$64/month</span>, get unlimited access to every feature, unlimited orders, unlimited versions, and unlimited experimentation - saving high-growth brands thousands every year.
          </p>

          <div className="space-y-4 text-left w-full">
            <div className="flex gap-3 items-start">
              <div className="p-1 bg-green-100 text-green-600 rounded-lg mt-0.5 shrink-0">
                <Check className="w-4 h-4 text-green-600 font-bold" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-bold text-sm text-gray-900">Keep 100% of Your Upsell Revenue</h4>
                  <span className="px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-green-600 bg-green-50 border border-green-100 rounded-md">
                    Keep All
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Every dollar of incremental revenue stays with your business - not your software vendor.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="p-1 bg-green-100 text-green-600 rounded-lg mt-0.5 shrink-0">
                <Check className="w-4 h-4 text-green-600 font-bold" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-bold text-sm text-gray-900">Unlimited by Design</h4>
                  <span className="px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-orange-600 bg-orange-50 border border-orange-100 rounded-md">
                    Infinite
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Unlimited orders, unlimited traffic, unlimited experiences, and unrestricted feature access.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="p-1 bg-green-100 text-green-600 rounded-lg mt-0.5 shrink-0">
                <Check className="w-4 h-4 text-green-600 font-bold" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-bold text-sm text-gray-900">Premium Merchant Support</h4>
                  <span className="px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-md">
                    Priority Help
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Dedicated onboarding, theme setup assistance, priority support, and enterprise-grade customer success.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="p-1 bg-green-100 text-green-600 rounded-lg mt-0.5 shrink-0">
                <Check className="w-4 h-4 text-green-600 font-bold" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-bold text-sm text-gray-900">Transparent Pricing</h4>
                  <span className="px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-purple-600 bg-purple-50 border border-purple-100 rounded-md">
                    Fixed rate
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">No commissions. No scaling taxes. No hidden fees. Just one honest subscription built for growth.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white border border-slate-200/55 shadow-2xl rounded-[36px] p-6 md:p-8 relative transition-all duration-300"
        >
          <h3 className="text-xl font-extrabold text-slate-900 mb-6">
            Calculate Your Monthly Savings
          </h3>
          <div className="space-y-5 mb-8">
            <div className="flex justify-between items-baseline">
              <label className="text-xs font-bold text-slate-500 uppercase">
                Monthly Store Revenue
              </label>
              <span className="text-2xl font-black text-orange-650">
                ${storeRevenue.toLocaleString()}
              </span>
            </div>

            <input 
              type="range" 
              min="5000" 
              max="250000" 
              step="5000"
              value={storeRevenue} 
              onChange={(e) => setStoreRevenue(Number(e.target.value))}
              className="w-full accent-orange-500 cursor-pointer h-2 bg-slate-200 rounded-lg appearance-none"
            />

            <div className="flex justify-between text-[11px] text-gray-400 font-bold">
              <span>$5K/mo</span>
              <span>$100K/mo</span>
              <span>$250K/mo+</span>
            </div>
          </div>

          <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-5 space-y-4 mb-6">
            <div className="flex justify-between items-center text-xs gap-4">
              <div className="text-left text-gray-600">
                AOV sales gain (Avg. 35% lift)
              </div>
              <span className="font-bold text-gray-900 text-right whitespace-nowrap">+${estimatedUpsellGain.toLocaleString()}</span>
            </div>

            <div className="flex justify-between items-center text-xs gap-4">
              <div className="text-left text-gray-600">
                Other apps variable fees saved (2.5%)
              </div>
              <span className="font-bold text-gray-900 text-right whitespace-nowrap">+${competitiveFeesSaved.toLocaleString()}</span>
            </div>

            <div className="flex justify-between items-center text-xs gap-4">
              <div className="text-left text-gray-600">
                Upsellity AI subscription cost
              </div>
              <span className="font-bold text-red-500 text-right whitespace-nowrap">-$64</span>
            </div>

            <div className="border-t border-gray-200/80 pt-4 flex justify-between items-center gap-4">
              <div className="text-left">
                <h4 className="text-sm font-extrabold text-slate-900">Profit Retained</h4>
              </div>
              <span className="text-3xl font-black text-emerald-600 text-right whitespace-nowrap">${netRoiValue.toLocaleString()}</span>
            </div>
          </div>

          <motion.a
            href="https://apps.shopify.com/upsellity-ai"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-slate-950 hover:bg-black text-white font-bold rounded-2xl text-sm transition shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            Secure $64 Flat Monthly Rate
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}
