import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Sparkles, Flame } from 'lucide-react';

export default function WhyChooseSection() {
  const uiDesignFeatures = [
    { title: "Launch in Minutes", badge: "Fast Setup" },
    { title: "No-Code Control Center", badge: "Drag & Drop" },
    { title: "Native Brand Experiences", badge: "Seamless" },
    { title: "Omnichannel by Design", badge: "Responsive" }
  ];

  const architectureFeatures = [
    { title: "Checkout-Agnostic Infrastructure", badge: "Universal" },
    { title: "Intelligent Discount Engine", badge: "Dynamic" },
    { title: "Unlimited Scale. No Restrictions.", badge: "Enterprise" },
    { title: "Enterprise-Grade Reliability", badge: "99.9% Uptime" }
  ];

  const securityFeatures = [
    { title: "Shopify-Native Architecture", badge: "Certified" },
    { title: "Enterprise Security Included", badge: "Protected" },
    { title: "Procurement-Free Deployment", badge: "Frictionless" },
    { title: "End-to-end Data Security", badge: "AWS Secured" }
  ];

  return (
    <section 
      id="why-choose-us" 
      className="px-6 md:px-16 py-10 md:py-14 bg-white border-t border-slate-200/70 relative overflow-hidden"
    >
      {/* Decorative ambient visual background glow */}
      <div className="absolute right-0 top-0 w-[450px] h-[450px] bg-orange-100/30 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute left-[-100px] bottom-0 w-[400px] h-[400px] bg-purple-100/20 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-black bg-[#fff8f2] border border-[#ffe8d9] px-4.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-[0_2px_12px_rgba(255,140,0,0.04)]">
            <Sparkles className="w-3.5 h-3.5 text-[#e23632] animate-pulse" />
            <span className="bg-gradient-to-r from-[#582eb9] via-[#e23632] to-[#ea580c] bg-clip-text text-transparent py-0.5">Platform Advantage</span>
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4">
            Why Choose Upsellity AI?
          </h2>
          <p className="text-xs text-slate-500 max-w-lg mx-auto font-medium leading-relaxed">
            The honest flat-fee subscription engineered to deliver professional conversion architecture without taxing your gross merchandise sales volume.
          </p>
        </div>

        {/* Grid Columns layout of key features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Column 1: UI & Design */}
          <div className="space-y-6">
            <h3 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              🎨 UI & Design
            </h3>
            
            <div className="space-y-3">
              {uiDesignFeatures.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100 hover:border-slate-200 px-5 py-4 rounded-xl flex items-center gap-3 transition-all duration-300 shadow-sm cursor-default"
                  whileHover={{ x: 6 }}
                >
                  <div className="text-emerald-500 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 fill-emerald-50" />
                  </div>
                  <div className="flex items-center justify-between gap-2 w-full min-w-0">
                    <h4 className="text-xs font-normal text-slate-900 leading-tight truncate">{item.title}</h4>
                    <span className="px-2 py-0.5 text-[9px] font-normal uppercase tracking-wider text-orange-600 bg-orange-50 border border-orange-100 rounded-md shrink-0 block">
                      {item.badge}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column 2: Architecture & Performance */}
          <div className="space-y-6">
            <h3 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              ⚙️ Architecture & Performance
            </h3>
            
            <div className="space-y-3">
              {architectureFeatures.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100 hover:border-slate-200 px-5 py-4 rounded-xl flex items-center gap-3 transition-all duration-300 shadow-sm cursor-default"
                  whileHover={{ x: 6 }}
                >
                  <div className="text-emerald-555 text-emerald-500 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 fill-emerald-50" />
                  </div>
                  <div className="flex items-center justify-between gap-2 w-full min-w-0">
                    <h4 className="text-xs font-normal text-slate-900 leading-tight truncate">{item.title}</h4>
                    <span className="px-2 py-0.5 text-[9px] font-normal uppercase tracking-wider text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-md shrink-0 block">
                      {item.badge}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column 3: Security & Compliance */}
          <div className="space-y-6">
            <h3 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
              🛡️ Security & Compliance
            </h3>
            
            <div className="space-y-3">
              {securityFeatures.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100 hover:border-slate-200 px-5 py-4 rounded-xl flex items-center gap-3 transition-all duration-300 shadow-sm cursor-default"
                  whileHover={{ x: 6 }}
                >
                  <div className="text-emerald-555 text-emerald-500 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 fill-emerald-50" />
                  </div>
                  <div className="flex items-center justify-between gap-2 w-full min-w-0">
                    <h4 className="text-xs font-normal text-slate-900 leading-tight truncate">{item.title}</h4>
                    <span className="px-2 py-0.5 text-[9px] font-normal uppercase tracking-wider text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-md shrink-0 block">
                      {item.badge}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

        {/* Central Full Capacity Highlight Board */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-slate-950 text-white rounded-[32px] p-8 md:p-10 mt-14 relative overflow-hidden shadow-xl border border-slate-800"
        >
          {/* Neon orange accent mesh corner */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-wider text-orange-400">
                <Flame className="w-3.5 h-3.5 fill-orange-400 text-orange-400" /> Unlimited by Default
              </span>
              <h3 className="text-2xl md:text-3.5xl font-black text-white leading-tight tracking-tight">
                Unlimited Orders. Unlimited Versions. Zero Restrictions.
              </h3>
              <p className="text-slate-400 text-xs md:text-sm font-medium">
                No commissions, no scaling taxes, no hidden fees - just full enterprise-grade capabilities under one transparent subscription.
              </p>
            </div>
            
            <motion.a
              href="https://apps.shopify.com/upsellity-ai"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-4 rounded-2xl text-sm font-black shadow-xl shrink-0 cursor-pointer text-center w-full md:w-auto"
            >
              Get Free Started
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
