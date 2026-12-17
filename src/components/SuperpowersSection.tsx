import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Layers, 
  Target, 
  SlidersHorizontal, 
  FlaskConical, 
  BarChart3, 
  TrendingUp, 
  ShieldCheck, 
  Fingerprint,
  ArrowRight,
  Sparkles,
  Zap
} from "lucide-react";

interface SuperpowerItem {
  id: string;
  title: string;
  desc: string;
  icon: React.ComponentType<any>;
  badge?: string;
  gradient: string;
  glowColor: string;
  textColor: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
}

export default function SuperpowersSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const superpowers: SuperpowerItem[] = [
    {
      id: "versions",
      title: "Unlimited Experience Versions",
      desc: "Create unlimited variations for every feature with version specific discounts.",
      icon: Layers,
      badge: "Scale Option",
      gradient: "from-amber-500 to-orange-500",
      glowColor: "rgba(245, 158, 11, 0.12)",
      textColor: "text-amber-600",
      badgeBg: "bg-amber-50/70",
      badgeText: "text-amber-700",
      badgeBorder: "border-amber-200/60"
    },
    {
      id: "targeting",
      title: "Audience & Cohort Targeting",
      desc: "Deliver tailored experiences & discounts to precise customer segments.",
      icon: Target,
      badge: "Precision",
      gradient: "from-indigo-500 to-blue-500",
      glowColor: "rgba(99, 102, 241, 0.12)",
      textColor: "text-indigo-600",
      badgeBg: "bg-indigo-50/70",
      badgeText: "text-indigo-700",
      badgeBorder: "border-indigo-200/60"
    },
    {
      id: "discount-engine",
      title: "Intelligent Discount Engine",
      desc: "Deploy AI-powered and custom discounts at feature and version levels for different user cohorts.",
      icon: Zap,
      badge: "Smart Yield",
      gradient: "from-purple-500 to-pink-500",
      glowColor: "rgba(168, 85, 247, 0.12)",
      textColor: "text-purple-600",
      badgeBg: "bg-purple-50/70",
      badgeText: "text-purple-700",
      badgeBorder: "border-purple-200/60"
    },
    {
      id: "rollout",
      title: "Percentage Rollouts",
      desc: "Control adoption with gradual launches and risk-free scaling.",
      icon: SlidersHorizontal,
      badge: "Risk-Free",
      gradient: "from-emerald-500 to-teal-500",
      glowColor: "rgba(16, 185, 129, 0.12)",
      textColor: "text-emerald-600",
      badgeBg: "bg-emerald-50/70",
      badgeText: "text-emerald-700",
      badgeBorder: "border-emerald-200/60"
    },
    {
      id: "ab-testing",
      title: "Unlimited A/B Testing",
      desc: "Test every experience before rolling out the winning version & offer combination.",
      icon: FlaskConical,
      badge: "Testing",
      gradient: "from-pink-500 to-rose-500",
      glowColor: "rgba(236, 72, 153, 0.12)",
      textColor: "text-pink-600",
      badgeBg: "bg-rose-50/70",
      badgeText: "text-rose-700",
      badgeBorder: "border-rose-250/60"
    },
    {
      id: "analytics",
      title: "Feature-Level Analytics",
      desc: "Measure revenue, conversions, engagement, and feature performance.",
      icon: BarChart3,
      badge: "Insights",
      gradient: "from-blue-500 to-cyan-500",
      glowColor: "rgba(59, 130, 246, 0.12)",
      textColor: "text-blue-600",
      badgeBg: "bg-blue-50/70",
      badgeText: "text-blue-700",
      badgeBorder: "border-blue-200/60"
    },
    {
      id: "optimization",
      title: "Automated Optimization",
      desc: "Continuously improve outcomes through data-driven decisioning.",
      icon: TrendingUp,
      badge: "Auto Pilot",
      gradient: "from-orange-500 to-rose-500",
      glowColor: "rgba(249, 115, 22, 0.12)",
      textColor: "text-orange-600",
      badgeBg: "bg-orange-50/70",
      badgeText: "text-orange-700",
      badgeBorder: "border-orange-200/60"
    },
    {
      id: "experimentation",
      title: "Centralized Experimentation Hub",
      desc: "Manage targeting, testing, discounts, and rollouts from one place.",
      icon: ShieldCheck,
      badge: "Control Center",
      gradient: "from-teal-500 to-emerald-500",
      glowColor: "rgba(20, 184, 166, 0.12)",
      textColor: "text-teal-600",
      badgeBg: "bg-teal-50/70",
      badgeText: "text-teal-700",
      badgeBorder: "border-teal-200/60"
    }
  ];

  return (
    <section 
      id="superpowers-section" 
      className="px-6 md:px-16 py-10 md:py-14 bg-gradient-to-b from-slate-50 to-white border-b border-slate-100 overflow-hidden relative"
    >
      {/* Decorative architectural background line detail */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#fff8f2] border border-[#ffe8d9] text-xs font-black uppercase tracking-widest px-4.5 py-1.5 rounded-full mb-4 shadow-[0_2px_12px_rgba(255,140,0,0.04)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#e23632] animate-pulse" />
            <span className="bg-gradient-to-r from-[#582eb9] via-[#e23632] to-[#ea580c] bg-clip-text text-transparent py-0.5">CONVERSION COMMAND CENTER</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4"
          >
            Platform Superpowers
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xs text-slate-500 max-w-lg mx-auto font-medium leading-relaxed"
          >
            Experiment, hyper-personalize, optimize, scale with complete control
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {superpowers.map((power, index) => {
            const IconComponent = power.icon;
            const isHovered = hoveredId === power.id;

            return (
              <motion.div
                key={power.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredId(power.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative group rounded-2xl p-4 md:p-5 bg-white border border-slate-200/80 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-start h-full"
                style={{
                  boxShadow: isHovered ? `0 16px 32px -12px ${power.glowColor}` : undefined
                }}
              >
                {/* Floating Radial Background Glow on Hover */}
                <span 
                  className="absolute -right-12 -top-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 pointer-events-none"
                  style={{
                    backgroundColor: power.glowColor
                  }}
                />

                <div className="flex flex-col gap-3 h-full justify-between">
                  {/* Top Row: Logo, Headline & Highlighted Callout on the same line */}
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {/* Logo (Icon) */}
                      <div 
                        className={`w-7 h-7 rounded-lg flex items-center justify-center bg-slate-50 border border-slate-100 group-hover:scale-105 group-hover:bg-white group-hover:border-slate-200 transition-all duration-300 shrink-0 ${power.textColor}`}
                      >
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                      
                      {/* Headline (Title) */}
                      <h3 className="text-xs font-black text-slate-900 tracking-tight leading-snug group-hover:text-slate-950 transition-colors">
                        {power.title}
                      </h3>
                    </div>

                    {/* Highlighted Callout (Badge) */}
                    {power.badge && (
                      <span className={`text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded border shrink-0 ${power.badgeBg} ${power.badgeText} ${power.badgeBorder} transition-all duration-300`}>
                        {power.badge}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-slate-500 text-[11px] leading-relaxed font-semibold flex-grow">
                    {power.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic visual footer highlight "Cherry on Top" aspect */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 p-8 rounded-3xl bg-slate-950 text-white relative overflow-hidden border border-slate-900 shadow-2xl group"
        >
          {/* Subtle gradient light flare */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(99,102,241,0.15),transparent_60%)] group-hover:opacity-120 transition-opacity duration-500" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/10 border border-amber-400/30 text-amber-400 text-[10px] font-black uppercase tracking-widest rounded-full">
                <Zap className="w-3 h-3 fill-amber-400" /> Fully Configurable Conversation OS
              </div>
              <h4 className="text-xl md:text-2xl font-black tracking-tight text-white leading-tight">
                Every Conversion Engine. Infinite Control.
              </h4>
              <p className="text-slate-400 text-sm font-medium">
                Target, test, personalize, discount, analyze and scale every experience from a single enterprise-grade platform - no code, no add-ons, no hidden costs and no performance compromises.
              </p>
            </div>
            
            <div className="flex-shrink-0">
              <a 
                href="https://apps.shopify.com/upsellity-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-slate-950 hover:bg-orange-500 hover:text-white font-black text-sm px-6 py-3.5 rounded-2xl shadow-lg transition-all duration-300"
              >
                <span>Try active scenarios</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
