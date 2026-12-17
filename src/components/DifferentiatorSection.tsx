import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Layers, Layout, AppWindow, ChevronDown, 
  Tag, Milestone, Gift, Percent, Sliders, Truck, Ticket, Sparkles, MessageSquare, CreditCard,
  PlusCircle, TrendingUp, Clock, Eye, Boxes, ShoppingBag,
  Megaphone, Image, MousePointer, Bell,
  Zap, Fingerprint, MapPin, Wallet, Coins, HandCoins, ShieldCheck,
  Globe, RefreshCw, RotateCcw, Crosshair, GitMerge, Wand2,
  BarChart3, Target, Send, Link, Workflow, Repeat, Users, PieChart,
  Plug, BadgePercent, Landmark, Rocket,
  KeyRound, PackageCheck, MessageCircle, ArrowRight
} from "lucide-react";
import { PILLARS_BY_ID, PILLARS_DATA } from "../data/pillarsData";

interface SubFeature {
  title: string;
  desc: string;
  icon: React.ComponentType<any>;
}

interface Category {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<any>;
  items: SubFeature[];
  accentColor: string;
  bgColor: string;
  borderColor: string;
  tagColor: string;
  hoverClasses: string;
}

interface DifferentiatorSectionProps {
  onNavigatePillar?: (slug: string) => void;
  isPrimaryHeading?: boolean;
  h1Override?: string;
  showPillarDirectory?: boolean;
}

export default function DifferentiatorSection({ onNavigatePillar, isPrimaryHeading = false, h1Override, showPillarDirectory = true }: DifferentiatorSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handlePillarClick = (e: React.MouseEvent, id: string) => {
    const pillar = PILLARS_BY_ID[id];
    if (!pillar || !onNavigatePillar) return;
    e.preventDefault();
    e.stopPropagation();
    onNavigatePillar(pillar.slug);
  };

  const categories: Category[] = [
    {
      id: "one_click_checkout",
      title: "Express Checkout",
      subtitle: "Frictionless one-click checkout",
      icon: Zap,
      accentColor: "text-violet-600 border-violet-200 bg-violet-50",
      bgColor: "bg-violet-50/10",
      borderColor: "hover:border-violet-300",
      tagColor: "bg-violet-600",
      hoverClasses: "hover:border-violet-400 hover:shadow-xl hover:shadow-violet-500/10 hover:bg-violet-50/5 hover:-translate-y-0.5",
      items: [
        { title: "Express One-Click Checkout", desc: "Single-click post-ATC to order success funnel.", icon: Zap },
        { title: "Auto-Login for Known Users", desc: "Instant session recognition logging returning shoppers in.", icon: Fingerprint },
        { title: "Auto-Address Population", desc: "Automated pre-fill of verified shipping and billing details.", icon: MapPin },
        { title: "Preselected Payment Method", desc: "Auto-select preferred payment options to boost prepaid share.", icon: CreditCard },
        { title: "Partial Prepayments", desc: "Pay partially upfront for instant discounts, balance on delivery.", icon: Percent },
        { title: "COD Fee Mechanisms", desc: "Configurable COD surcharges lifting AOV and prepaid orders.", icon: HandCoins },
        { title: "RTO Prevention Engine", desc: "Proactive risk controls reducing return-to-origin orders.", icon: ShieldCheck },
        { title: "Inbuilt Payment Gateway", desc: "Competitive-rate gateway integration built directly into checkout.", icon: Wallet }
      ]
    },
    {
      id: "upsellity_coins",
      title: "Yue Coins",
      subtitle: "Zero-touch universal loyalty & cashback",
      icon: Coins,
      accentColor: "text-amber-600 border-amber-200 bg-amber-50",
      bgColor: "bg-amber-50/10",
      borderColor: "hover:border-amber-300",
      tagColor: "bg-amber-600",
      hoverClasses: "hover:border-amber-400 hover:shadow-xl hover:shadow-amber-500/10 hover:bg-amber-50/5 hover:-translate-y-0.5",
      items: [
        { title: "Universal Loyalty Coins", desc: "Unified rewards currency to earn & redeem across Upsellity partners.", icon: Coins },
        { title: "Cross-Store Acceptance", desc: "Redeemable across all merchant running Upsellity Express Checkout.", icon: Globe },
        { title: "Prepaid Instant Discounts", desc: "Shoppers get 10% OFF or ₹150 OFF across Upsellity partners sites.", icon: Sparkles },
        { title: "Zero-Touch - Instant Rewards", desc: "Earn and redeem Upsellity Coins effortlessly on every eligible purchase.", icon: Zap },
        { title: "Automated Vesting", desc: "10% or ₹150 coins credited automatically post return window.", icon: RefreshCw },
        { title: "Automated Prepaid Growth", desc: "100% prepaid orders, reduces RTO, no manual effort needed.", icon: ShieldCheck },
        { title: "Return-Safe Lapsing", desc: "Prepaid-only coins with automatic haircut on returns or cancels.", icon: RotateCcw }
      ]
    },
    {
      id: "upsellity_audiences",
      title: "Yue Audiences",
      subtitle: "Create 600+ type customer cohorts",
      icon: Target,
      accentColor: "text-teal-600 border-teal-200 bg-teal-50",
      bgColor: "bg-teal-50/10",
      borderColor: "hover:border-teal-300",
      tagColor: "bg-teal-600",
      hoverClasses: "hover:border-teal-400 hover:shadow-xl hover:shadow-teal-500/10 hover:bg-teal-50/5 hover:-translate-y-0.5",
      items: [
        { title: "Anonymous User Tracking", desc: "Trackable audience lists for anonymous and known visitors.", icon: Crosshair },
        { title: "Identity Resolution", desc: "Merge anonymous user behavior into user profiles regardless of login.", icon: GitMerge },
        { title: "Unlimited Rule Configurations", desc: "Combine UTMs, cart value, order, sessions, etc. into infinite segments.", icon: Sliders },
        { title: "AI Prompt List Builder", desc: "Generate targeted audience lists from a single prompt.", icon: Wand2 },
        { title: "Audience Performance Insights", desc: "Track segment size, reachability, conversion rate, orders, and AOV.", icon: BarChart3 },
        { title: "Segment-to-Version Targeting", desc: "Attach audience segments directly to every Upsellity products.", icon: Layers },
        { title: "Captured Contact Triggers", desc: "Activate Discounts, SMS, WhatsApp, Email triggers from captured list.", icon: Send }
      ]
    },
    {
      id: "upsellity_campaign",
      title: "Yue Campaigns",
      subtitle: "Discounts, WhatsApp, SMS, RCS Triggers",
      icon: Megaphone,
      accentColor: "text-rose-600 border-rose-200 bg-rose-50",
      bgColor: "bg-rose-50/10",
      borderColor: "hover:border-rose-300",
      tagColor: "bg-rose-600",
      hoverClasses: "hover:border-rose-400 hover:shadow-xl hover:shadow-rose-500/10 hover:bg-rose-50/5 hover:-translate-y-0.5",
      items: [
        { title: "Omnichannel Campaigns", desc: "Unified WhatsApp, SMS, RCS, Email, Meta, Google engine.", icon: Megaphone },
        { title: "One-Click Channel Sync", desc: "Connect handles and sync Meta or Google Ad Managers instantly.", icon: Link },
        { title: "End-to-End Management", desc: "Handle setup, template approvals, automated journeys together.", icon: Workflow },
        { title: "Versatile Campaign Flows", desc: "Launch one-time, automated, or recurring utility and promo flows.", icon: Repeat },
        { title: "Precision Audience Sync", desc: "Target any Shopify list or Upsellity audience segment directly.", icon: Users },
        { title: "Granular Delivery Analytics", desc: "Track deliveries, failures, and conversions across every campaign.", icon: PieChart }
      ]
    },
    {
      id: "upsellity_payments",
      title: "Payment Gateway",
      subtitle: "Smooth gateways at lowest rates",
      icon: CreditCard,
      accentColor: "text-sky-600 border-sky-200 bg-sky-50",
      bgColor: "bg-sky-50/10",
      borderColor: "hover:border-sky-300",
      tagColor: "bg-sky-600",
      hoverClasses: "hover:border-sky-400 hover:shadow-xl hover:shadow-sky-500/10 hover:bg-sky-50/5 hover:-translate-y-0.5",
      items: [
        { title: "One-Click Gateway Setup", desc: "Instant, full-suite partner gateway activation in one click.", icon: Plug },
        { title: "Industry-Low Pricing", desc: "Exclusive partner deals delivering the lowest transaction rates.", icon: BadgePercent },
        { title: "Native Checkout Sync", desc: "Pre-aligned with Express Checkout for frictionless prepaid flows.", icon: Zap },
        { title: "Multi-Bank Payment Offers", desc: "Built-in bank compatibility and dynamic prepaid payment offers.", icon: Landmark },
        { title: "Rapid Activation TAT", desc: "Fastest onboarding turnaround so you accept payments immediately.", icon: Rocket }
      ]
    },
    {
      id: "promotional_banners",
      title: "Yue Banners",
      subtitle: "Multi-format banners & video carousels",
      icon: Megaphone,
      accentColor: "text-blue-600 border-blue-200 bg-blue-50",
      bgColor: "bg-blue-50/10",
      borderColor: "hover:border-blue-300",
      tagColor: "bg-blue-600",
      hoverClasses: "hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/10 hover:bg-blue-50/5 hover:-translate-y-0.5",
      items: [
        { title: "Smart Promotional Banners", desc: "Personalized campaigns across storefront and cart journeys.", icon: Sparkles },
        { title: "Banner & Video Carousels", desc: "Swipeable modules supporting promotional graphics and video.", icon: Image },
        { title: "Cart Drawer Promotions", desc: "Targeted offers displayed directly inside the cart drawer.", icon: Layers },
        { title: "CTA Campaigns", desc: "Action-driven messaging with high-converting interactive CTAs.", icon: MousePointer },
        { title: "Offer & Reward Alerts", desc: "Highlight discounts, free gifts, shipping perks, and rewards.", icon: Bell }
      ]
    },
    {
      id: "cart_drawer",
      title: "Yue Cart Drawer",
      subtitle: "Gamified drawer, offers & cart rewards",
      icon: Layers,
      accentColor: "text-orange-600 border-orange-200 bg-orange-50",
      bgColor: "bg-orange-50/10",
      borderColor: "hover:border-orange-300",
      tagColor: "bg-orange-600",
      hoverClasses: "hover:border-orange-400 hover:shadow-xl hover:shadow-orange-500/10 hover:bg-orange-50/5 hover:-translate-y-0.5",
      items: [
        { title: "12+ Drawer Customizations", desc: "Modular slide-out cart for bundles, discounts, and gifting.", icon: ShoppingBag },
        { title: "Build Your Own Bundle & Save", desc: "Create personalized product bundles and unlock exclusive discounts.", icon: Boxes },
        { title: "Promotional Banner", desc: "Display customized offers directly inside the drawer.", icon: Tag },
        { title: "Cart Milestones", desc: "Unlock tiered rewards at spend value thresholds.", icon: Milestone },
        { title: "Free Gifts", desc: "Automate complimentary gift additions live.", icon: Gift },
        { title: "Savings Display", desc: "Encourage checkouts by totaling customer discounts.", icon: Percent },
        { title: "Selected Items", desc: "Bespoke checkout layouts rendering item details.", icon: Sliders },
        { title: "Free Shipping Progress Bar", desc: "Gamify cart growth with real-time target bars.", icon: Truck },
        { title: "Coupon Code Field", desc: "Apply active Shopify codes directly inside sliding cart.", icon: Ticket },
        { title: "Product Recommendations", desc: "Contextual items recommended at the cart footer.", icon: Sparkles },
        { title: "Free Shipping Message", desc: "Motivational dynamic alerts tracking eligibility.", icon: MessageSquare },
        { title: "Cart Totals", desc: "Custom breakdowns of taxes, fees, and final sums.", icon: CreditCard }
      ]
    },
    {
      id: "nudges",
      title: "Revenue Triggers",
      subtitle: "Behavioral nudges & urgency prompts",
      icon: AppWindow,
      accentColor: "text-purple-600 border-purple-200 bg-purple-50",
      bgColor: "bg-purple-50/10",
      borderColor: "hover:border-purple-300",
      tagColor: "bg-purple-600",
      hoverClasses: "hover:border-purple-400 hover:shadow-xl hover:shadow-purple-500/10 hover:bg-purple-50/5 hover:-translate-y-0.5",
      items: [
        { title: "Upgrade Nudges", desc: "Prompt premium variants or larger packs on click.", icon: TrendingUp },
        { title: "Add-More Nudges", desc: "In-session prompts for complementary items or extra units.", icon: PlusCircle },
        { title: "Recently Viewed Nudges", desc: "Re-engage shoppers with viewed items in active sessions.", icon: RotateCcw },
        { title: "Checkout Urgency Nudges", desc: "Countdown timers and timed offers closing hesitant carts.", icon: Clock },
        { title: "Page-View Triggers", desc: "Targeted offers launched at shopper page-view thresholds.", icon: Eye }
      ]
    },
    {
      id: "blocks",
      title: "Spending Rewards",
      subtitle: "Milestone bars, gifts & sampling",
      icon: Layout,
      accentColor: "text-indigo-600 border-indigo-200 bg-indigo-50",
      bgColor: "bg-indigo-50/10",
      borderColor: "hover:border-indigo-300",
      tagColor: "bg-indigo-600",
      hoverClasses: "hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/10 hover:bg-indigo-50/5 hover:-translate-y-0.5",
      items: [
        { title: "Milestone Progress Bars", desc: "Spend and action thresholds unlocking tiered store perks.", icon: Milestone },
        { title: "Gifts & Rewards Bars", desc: "Live cart bars showing proximity to tier-based incentives.", icon: Sparkles },
        { title: "Free Gifts & Sampling", desc: "Automated gifts and samples lifting cart value.", icon: Gift }
      ]
    },
    {
      id: "frequently_bought",
      title: "Product Bundling",
      subtitle: "AI bundles & cross-sell discovery",
      icon: Boxes,
      accentColor: "text-emerald-600 border-emerald-200 bg-emerald-50",
      bgColor: "bg-emerald-50/10",
      borderColor: "hover:border-emerald-300",
      tagColor: "bg-emerald-600",
      hoverClasses: "hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/10 hover:bg-emerald-50/5 hover:-translate-y-0.5",
      items: [
        { title: "FBT AI Bundles", desc: "Algorithmic or rule-based complementary bundles on product pages.", icon: ShoppingBag },
        { title: "Buy X Get Y Bundles", desc: "Configurable multi-product bundles lifting add-to-carts and AOV.", icon: Boxes },
        { title: "Smart Recommendations", desc: "Behavior-driven product suggestions personalized to shopper intent.", icon: Sparkles },
        { title: "Related Product Discovery", desc: "Surface relevant catalog pairs to boost cross-sell conversions.", icon: Eye }
      ]
    },
    {
      id: "upsellity_logins",
      title: "Yue Logins",
      subtitle: "Persistence & post-purchase hub",
      icon: KeyRound,
      accentColor: "text-cyan-600 border-cyan-200 bg-cyan-50",
      bgColor: "bg-cyan-50/10",
      borderColor: "hover:border-cyan-300",
      tagColor: "bg-cyan-600",
      hoverClasses: "hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/10 hover:bg-cyan-50/5 hover:-translate-y-0.5",
      items: [
        { title: "One-Click OTP Logins", desc: "Passwordless authentication letting shoppers sign in with one OTP.", icon: KeyRound },
        { title: "Cross-Store User Persistence", desc: "Network-wide session recognition across all Upsellity-powered stores.", icon: Globe },
        { title: "Consolidated Order Hub", desc: "Self-serve hub to view orders, returns, exchanges, and cancels.", icon: PackageCheck },
        { title: "One-Click Messaging Sync", desc: "Instant backend sync with automated WhatsApp and SMS alerts.", icon: MessageCircle },
        { title: "Unified Coin & Rewards View", desc: "Real-time dashboard showing coin balances, history, redemptions.", icon: Coins }
      ]
    }
  ];

  const handleToggle = (id: string) => {
    setActiveCategory(activeCategory === id ? null : id);
  };

  const getDotClasses = (cat: Category, isOpen: boolean) => {
    if (isOpen) {
      return `${cat.tagColor} scale-110`;
    }
    switch (cat.id) {
      case "cart_drawer":
        return "bg-slate-300 group-hover:bg-orange-600 group-hover:scale-125";
      case "blocks":
        return "bg-slate-300 group-hover:bg-indigo-600 group-hover:scale-125";
      case "nudges":
        return "bg-slate-300 group-hover:bg-purple-600 group-hover:scale-125";
      case "frequently_bought":
        return "bg-slate-300 group-hover:bg-emerald-600 group-hover:scale-125";
      case "promotional_banners":
        return "bg-slate-300 group-hover:bg-blue-600 group-hover:scale-125";
      case "one_click_checkout":
        return "bg-slate-300 group-hover:bg-violet-600 group-hover:scale-125";
      case "upsellity_coins":
        return "bg-slate-300 group-hover:bg-amber-600 group-hover:scale-125";
      case "upsellity_audiences":
        return "bg-slate-300 group-hover:bg-teal-600 group-hover:scale-125";
      case "upsellity_campaign":
        return "bg-slate-300 group-hover:bg-rose-600 group-hover:scale-125";
      case "upsellity_payments":
        return "bg-slate-300 group-hover:bg-sky-600 group-hover:scale-125";
      case "upsellity_logins":
        return "bg-slate-300 group-hover:bg-cyan-600 group-hover:scale-125";
      default:
        return "bg-slate-300";
    }
  };

  return (
    <section id="differentiation" className="relative overflow-hidden px-6 md:px-16 py-10 md:py-14 bg-gradient-to-b from-slate-50/80 via-white to-slate-100/30 border-b border-slate-100">
      {/* Dynamic colorful decorative background layers */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f080_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f080_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none opacity-70" />
      
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-orange-200/15 rounded-full filter blur-3xl -translate-x-32 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-indigo-200/15 rounded-full filter blur-3xl translate-x-32 pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-rose-200/10 rounded-full filter blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-black bg-[#fff8f2] border border-[#ffe8d9] px-4.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-[0_2px_12px_rgba(255,140,0,0.04)]">
            <Sparkles className="w-3.5 h-3.5 text-[#e23632] animate-pulse" />
            <span className="bg-gradient-to-r from-[#582eb9] via-[#e23632] to-[#ea580c] bg-clip-text text-transparent py-0.5">Operating System Architecture</span>
          </span>
          {isPrimaryHeading ? (
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4 animate-fade-in">
              {h1Override?.trim() || 'Our 11 Conversion Pillars'}
            </h1>
          ) : (
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4 animate-fade-in">
              Our 11 Conversion Pillars
            </h2>
          )}
          <p className="text-xs text-slate-500 max-w-lg mx-auto font-medium leading-relaxed">
            Click the arrows or headings below to open each pillar and explore the specialized conversion engines inside.
          </p>
        </div>

        {/* Accordion Stack */}
        <div className="space-y-4">
          {Array.from({ length: Math.ceil(categories.length / 2) }).map((_, rowIndex) => {
            const leftIdx = rowIndex * 2;
            const rightIdx = rowIndex * 2 + 1;
            const leftCat = categories[leftIdx];
            const rightCat = categories[rightIdx];

            const isLeftOpen = activeCategory === leftCat.id;
            const isRightOpen = rightCat && activeCategory === rightCat.id;

            return (
              <div key={rowIndex} className="space-y-4">
                {/* Headers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Left Column Item Header */}
                  <div 
                    onClick={() => handleToggle(leftCat.id)}
                    className={`group border rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${
                      !rightCat ? "md:col-span-2" : ""
                    } ${
                      isLeftOpen 
                        ? "bg-slate-50/50 border-slate-200/90 shadow-md scale-[1.015]" 
                        : `bg-white border-slate-150 ${leftCat.hoverClasses}`
                    }`}
                  >
                    {/* Header Trigger */}
                    <div className="flex items-center justify-between p-6 text-left">
                      <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-xl border transition-all duration-300 ${
                          isLeftOpen ? leftCat.accentColor : "bg-white border-slate-200 text-slate-400 group-hover:scale-110 group-hover:border-slate-300"
                        }`}>
                          <leftCat.icon className="w-5 h-5 animate-none group-hover:animate-pulse" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                              Pillar {String(leftIdx + 1).padStart(2, '0')}
                            </span>
                            <span className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${getDotClasses(leftCat, isLeftOpen)}`} />
                          </div>
                          <h3 className="text-lg font-black text-slate-900 tracking-tight transition-colors duration-200 group-hover:text-slate-950">
                            {leftCat.title}
                          </h3>
                          <p className="text-xs text-slate-450 font-medium leading-normal">
                            {leftCat.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Spinning Chevron Button */}
                      <div className={`p-2 rounded-full border transition-all duration-300 ${
                        isLeftOpen 
                          ? "bg-slate-900 text-white border-slate-900 scale-110" 
                          : "bg-slate-50 text-slate-400 border-slate-200 group-hover:bg-slate-100 group-hover:text-slate-600 group-hover:scale-110"
                      }`}>
                        <motion.div
                          animate={{ rotate: isLeftOpen ? 180 : 0 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Mobile Only Content Panel for Left Item */}
                    <div className="md:hidden">
                      <AnimatePresence initial={false}>
                        {isLeftOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                          >
                            <div className="px-6 pb-8 pt-4 border-t border-slate-100 bg-white">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {leftCat.items.map((item, itemIdx) => {
                                  const ItemIcon = item.icon;
                                  return (
                                    <motion.div
                                      key={item.title}
                                      initial={{ opacity: 0, y: 10 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ delay: itemIdx * 0.03 }}
                                      className="flex items-start gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/40 hover:bg-slate-50 transition-colors"
                                    >
                                      <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 border ${leftCat.accentColor}`}>
                                        <ItemIcon className="w-4 h-4" />
                                      </div>
                                      <div className="space-y-0.5">
                                        <h4 className="text-xs font-extrabold text-slate-900">
                                          {item.title}
                                        </h4>
                                        <p className="text-[10.5px] leading-normal font-medium text-slate-500">
                                          {item.desc}
                                        </p>
                                      </div>
                                    </motion.div>
                                  );
                                })}
                              </div>
                              {PILLARS_BY_ID[leftCat.id] && (
                                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                                  <a
                                    href={`/${PILLARS_BY_ID[leftCat.id].slug}`}
                                    onClick={(e) => handlePillarClick(e, leftCat.id)}
                                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-600 hover:text-orange-700"
                                  >
                                    <span>Explore {leftCat.title} Page</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </a>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Right Column Item Header */}
                  {rightCat && (
                    <div 
                      onClick={() => handleToggle(rightCat.id)}
                      className={`group border rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${
                        isRightOpen 
                          ? "bg-slate-50/50 border-slate-200/90 shadow-md scale-[1.015]" 
                          : `bg-white border-slate-150 ${rightCat.hoverClasses}`
                      }`}
                    >
                      {/* Header Trigger */}
                      <div className="flex items-center justify-between p-6 text-left">
                        <div className="flex items-center gap-4">
                          <div className={`p-2.5 rounded-xl border transition-all duration-300 ${
                            isRightOpen ? rightCat.accentColor : "bg-white border-slate-200 text-slate-400 group-hover:scale-110 group-hover:border-slate-300"
                          }`}>
                            <rightCat.icon className="w-5 h-5 animate-none group-hover:animate-pulse" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                                Pillar {String(rightIdx + 1).padStart(2, '0')}
                              </span>
                              <span className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${getDotClasses(rightCat, isRightOpen)}`} />
                            </div>
                            <h3 className="text-lg font-black text-slate-900 tracking-tight transition-colors duration-200 group-hover:text-slate-950">
                              {rightCat.title}
                            </h3>
                            <p className="text-xs text-slate-450 font-medium leading-normal">
                              {rightCat.subtitle}
                            </p>
                          </div>
                        </div>

                        {/* Spinning Chevron Button */}
                        <div className={`p-2 rounded-full border transition-all duration-300 ${
                          isRightOpen 
                            ? "bg-slate-900 text-white border-slate-900 scale-110" 
                            : "bg-slate-50 text-slate-400 border-slate-200 group-hover:bg-slate-100 group-hover:text-slate-600 group-hover:scale-110"
                        }`}>
                          <motion.div
                            animate={{ rotate: isRightOpen ? 180 : 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </motion.div>
                        </div>
                      </div>

                      {/* Mobile Only Content Panel for Right Item */}
                      <div className="md:hidden">
                        <AnimatePresence initial={false}>
                          {isRightOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: "easeInOut" }}
                            >
                              <div className="px-6 pb-8 pt-4 border-t border-slate-100 bg-white">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  {rightCat.items.map((item, itemIdx) => {
                                    const ItemIcon = item.icon;
                                    return (
                                      <motion.div
                                        key={item.title}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: itemIdx * 0.03 }}
                                        className="flex items-start gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/40 hover:bg-slate-50 transition-colors"
                                      >
                                        <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 border ${rightCat.accentColor}`}>
                                          <ItemIcon className="w-4 h-4" />
                                        </div>
                                        <div className="space-y-0.5">
                                          <h4 className="text-xs font-extrabold text-slate-900">
                                            {item.title}
                                          </h4>
                                          <p className="text-[10.5px] leading-normal font-medium text-slate-500">
                                            {item.desc}
                                          </p>
                                        </div>
                                      </motion.div>
                                    );
                                  })}
                                </div>
                                {PILLARS_BY_ID[rightCat.id] && (
                                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                                    <a
                                      href={`/${PILLARS_BY_ID[rightCat.id].slug}`}
                                      onClick={(e) => handlePillarClick(e, rightCat.id)}
                                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-600 hover:text-orange-700"
                                    >
                                      <span>Explore {rightCat.title} Page</span>
                                      <ArrowRight className="w-3.5 h-3.5" />
                                    </a>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  )}
                </div>

                {/* Desktop Full-Width Content Panels (hidden on mobile, visible on md+) */}
                <div className="hidden md:block">
                  <AnimatePresence initial={false}>
                    {isLeftOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="border border-slate-150 rounded-2xl overflow-hidden shadow-sm bg-slate-50/20"
                      >
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/10 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl border ${leftCat.accentColor}`}>
                              <leftCat.icon className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                                {leftCat.title} Features
                              </h4>
                              <p className="text-[11px] text-slate-500 font-medium">
                                {leftCat.subtitle}
                              </p>
                            </div>
                          </div>
                          {PILLARS_BY_ID[leftCat.id] && (
                            <a
                              href={`/${PILLARS_BY_ID[leftCat.id].slug}`}
                              onClick={(e) => handlePillarClick(e, leftCat.id)}
                              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-600 hover:text-orange-700 transition-colors"
                            >
                              <span>Explore {leftCat.title} Page</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                        <div className="p-6 bg-white">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                            {leftCat.items.map((item, itemIdx) => {
                              const ItemIcon = item.icon;
                              return (
                                <motion.div
                                  key={item.title}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: itemIdx * 0.03 }}
                                  className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/30 hover:bg-slate-50/80 transition-all duration-200"
                                >
                                  <div className={`p-2 rounded-xl shrink-0 mt-0.5 border ${leftCat.accentColor}`}>
                                    <ItemIcon className="w-4 h-4" />
                                  </div>
                                  <div className="space-y-1">
                                    <h4 className="text-xs font-extrabold text-slate-900">
                                      {item.title}
                                    </h4>
                                    <p className="text-[11px] leading-relaxed font-medium text-slate-500">
                                      {item.desc}
                                    </p>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {isRightOpen && rightCat && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="border border-slate-150 rounded-2xl overflow-hidden shadow-sm bg-slate-50/20"
                      >
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/10 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl border ${rightCat.accentColor}`}>
                              <rightCat.icon className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                                {rightCat.title} Features
                              </h4>
                              <p className="text-[11px] text-slate-500 font-medium">
                                {rightCat.subtitle}
                              </p>
                            </div>
                          </div>
                          {PILLARS_BY_ID[rightCat.id] && (
                            <a
                              href={`/${PILLARS_BY_ID[rightCat.id].slug}`}
                              onClick={(e) => handlePillarClick(e, rightCat.id)}
                              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-orange-600 hover:text-orange-700 transition-colors"
                            >
                              <span>Explore {rightCat.title} Page</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                        <div className="p-6 bg-white">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                            {rightCat.items.map((item, itemIdx) => {
                              const ItemIcon = item.icon;
                              return (
                                <motion.div
                                  key={item.title}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: itemIdx * 0.03 }}
                                  className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/30 hover:bg-slate-50/80 transition-all duration-200"
                                >
                                  <div className={`p-2 rounded-xl shrink-0 mt-0.5 border ${rightCat.accentColor}`}>
                                    <ItemIcon className="w-4 h-4" />
                                  </div>
                                  <div className="space-y-1">
                                    <h4 className="text-xs font-extrabold text-slate-900">
                                      {item.title}
                                    </h4>
                                    <p className="text-[11px] leading-relaxed font-medium text-slate-500">
                                      {item.desc}
                                    </p>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Pillar Pages Directory for Direct Navigation & Crawlability */}
        {showPillarDirectory && (
          <nav aria-label="Explore Individual Conversion Pillars" className="mt-10 pt-6 border-t border-slate-200/70">
            <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 text-center mb-3">
              Explore Dedicated Pillar Guides
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              {PILLARS_DATA.map((p) => (
                <a
                  key={p.slug}
                  href={`/${p.slug}`}
                  onClick={(e) => {
                    if (!onNavigatePillar) return;
                    e.preventDefault();
                    onNavigatePillar(p.slug);
                  }}
                  className="text-xs font-bold text-slate-600 hover:text-orange-600 hover:underline underline-offset-4 transition-colors"
                >
                  {p.name}
                </a>
              ))}
            </div>
          </nav>
        )}

      </div>
    </section>
  );
}
