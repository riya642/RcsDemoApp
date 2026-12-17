import React from 'react';
import { motion } from 'motion/react';
import { 
  Percent, ShoppingCart, TrendingUp, Package, Gift, 
  Megaphone, ToggleRight, Users, Scale, BarChart3, Sparkles, Zap
} from 'lucide-react';
import { FeatureItem } from '../types';

const FEATURES_DATA = [
  {
    title: "Milestone Progress Bar",
    desc: "Create high-impact progress bars that encourage shoppers to unlock rewards and increase cart value with tiered triggers.",
    icon: Percent,
    color: "from-orange-400 to-pink-500",
    badge: "Most Popular"
  },
  {
    title: "Customised Cart Drawer",
    desc: "Brand-matched AI powered cart drawer with upsells, offers, coupons and smart compatible product recommendations.",
    icon: ShoppingCart,
    color: "from-pink-500 to-purple-500",
    badge: "Highly Optimized"
  },
  {
    title: "One-Click Checkout",
    desc: "Bypass standard multi-step shopping carts with a sleek, automated checkout flow that lets buyers complete purchases in a single click.",
    icon: Zap,
    color: "from-amber-400 to-orange-500",
    badge: "Lightning Fast"
  },
  {
    title: "Cross sell & Upsell Nudge",
    desc: "Trigger high-converting, one-click upsells and post-purchase replacement offers at checkout or post-add action.",
    icon: TrendingUp,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "FBT Bundles & Pairs",
    desc: "AI Frequently bought together bundles that increase store accessory compatibility and maximize overall checkout value.",
    icon: Package,
    color: "from-blue-400 to-indigo-500"
  },
  {
    title: "Sampling & Gifting",
    desc: "Automate customized gifting campaigns, sample distributions, and robust Buy X Get Y loyalty rewards.",
    icon: Gift,
    color: "from-green-400 to-emerald-500",
    badge: "Brand Favorite"
  },
  {
    title: "Promotional Banners",
    desc: "Display high-converting static or interactive video, image, and coupon banners across your Shopify drawer.",
    icon: Megaphone,
    color: "from-violet-500 to-fuchsia-500"
  },
  {
    title: "Controlled Release",
    desc: "Roll out campaigns in progressive phases, stage cohorts, and validate conversion performance before full deployment.",
    icon: ToggleRight,
    color: "from-teal-400 to-emerald-600"
  },
  {
    title: "Cohort Targeting",
    desc: "Deliver highly personalized pricing incentives using precise geographic, temporal, and behavior segment targets.",
    icon: Users,
    color: "from-sky-500 to-sky-700"
  },
  {
    title: "A/B Testing Engine",
    desc: "Draft and battle-test layout variants, dynamic checkout triggers, or recommendation strategies concurrently.",
    icon: Scale,
    color: "from-rose-450 to-orange-500"
  },
  {
    title: "Advanced Analytics",
    desc: "Meticulously track average order value rises, checkouts, impression rates, and incremental revenue growth statistics.",
    icon: BarChart3,
    color: "from-purple-550 to-pink-650",
    badge: "Enterprise Grade"
  }
];

export default function FeatureGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 12, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 220, damping: 24 }
    }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
    >
      {FEATURES_DATA.map((feature, i) => {
        const IconComponent = feature.icon;
        return (
          <motion.div
            key={feature.title}
            variants={cardVariants}
            whileHover={{ 
              y: -8, 
              scale: 1.03,
              boxShadow: "0 20px 40px -15px rgba(249, 115, 22, 0.15)",
              borderColor: "rgba(249, 115, 22, 0.25)"
            }}
            id={`feature-card-${i}`}
            className="group relative overflow-hidden bg-white rounded-3xl border border-slate-200/60 p-6 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100/50 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="flex justify-between items-start mb-5">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  {feature.badge && (
                    <span className="px-2.5 py-0.5 bg-orange-50 text-[9px] font-bold text-orange-600 rounded-full border border-orange-100/60">
                      {feature.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-extrabold text-slate-900 group-hover:text-orange-500 transition-colors mb-2">
                  {feature.title}
                </h3>

                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
