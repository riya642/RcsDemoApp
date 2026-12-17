import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';

export const FAQ_ITEMS = [
  // General Category
  {
    q: "What is UpsellityAI?",
    a: "UpsellityAI is the D2C Conversion Operating System unifying 11 connected conversion pillars - Express Checkout, Yue Coins loyalty cashback, 600+ Yue Audiences cohorts, omnichannel Yue Campaigns, Payment Gateway integrations, Yue Banners, Yue Cart Drawer, Revenue Triggers, Spending Rewards, Product Bundling, and Yue Logins - inside a single <35ms architecture.",
    category: "general"
  },
  {
    q: "Do I need any technical knowledge to use UpsellityAI?",
    a: "Not at all! UpsellityAI is built as a no-code Conversion Operating System. Our visual configurator and live preview pane allow you to customize layouts, colors, and typography without writing code. If you need any assistance, our 24/7 engineering support team is always ready to help.",
    category: "general"
  },
  {
    q: "Are there any free trials available for UpsellityAI?",
    a: "Yes! We offer a 10-day free trial for the Upsellity OS suite. You can explore the platform, run controlled rollouts and A/B tests, and measure real AOV lift before committing. Cancel anytime during the trial period with no obligations.",
    category: "general"
  },
  {
    q: "Is my data secure?",
    a: "Absolutely! We maintain industry-standard security measures, comply with GDPR, and all data is encrypted and processed securely across SOC 2 certified commerce infrastructure.",
    category: "general"
  },
  
  // Plans & Pricing Category
  {
    q: "Can I change my plans at anytime and in between?",
    a: "Yes! You can upgrade, switch between monthly and annual billing, or cancel anytime through your billing control panel. Changes take effect immediately with transparent prorated billing.",
    category: "pricing"
  },
  {
    q: "Are orders unlimited across all plan tiers?",
    a: "Yes. UpsellityAI offers unlimited orders, unlimited campaigns, and unlimited experience versions under every Upsellity OS plan with zero GMV revenue tax.",
    category: "pricing"
  },
  {
    q: "What is included in the 10-day free trial?",
    a: "You get unrestricted access to every Upsellity OS conversion pillar during the 10-day free trial period along with onboarding assistance from our engineering team so you can validate ROI live with confidence.",
    category: "pricing"
  },

  // Features & Functionality Category
  {
    q: "What types of conversion experiences can I orchestrate?",
    a: "UpsellityAI unifies all 11 Conversion Pillars in one operating system:\n\n• Express Checkout & Payment Gateway: One-click checkout with Lowest Fee Guaranteed rates\n• Yue Coins: Universal loyalty cashback with automated post-return vesting\n• Yue Audiences & Campaigns: 600+ customer cohorts synced to WhatsApp, SMS, RCS, Email & Ads\n• Yue Cart Drawer & Spending Rewards: 12+ slide-cart blocks, milestone bars & free gifts\n• Revenue Triggers: Five behavioral nudge engines with AND/OR rules\n• Product Bundling: AI, manual & hybrid Frequently Bought Together and BXGY sets\n• Yue Logins: Passwordless OTP authentication and self-serve order hub",
    category: "features"
  },
  {
    q: "How does Upsellity Ai works with my shopify theme?",
    a: "Yes! Upsellity AI is designed to work seamlessly with any Shopify theme. Our Upsellity Cart Drawer offers fully customized, brand-matched functionality that integrates smoothly with other themes while housing all our AI features. We ensure compatibility without disrupting your existing shopping experience.",
    category: "features"
  },
  {
    q: "How does the Ai recommendation engine works?",
    a: "Our AI analyzes shopper behavior patterns, purchase history, browsing activity, and cart contents in real-time to predict which products are most likely to convert. The self-improving algorithm continuously learns from customer interactions to deliver increasingly precise, high-converting offers to specific shopper segments.",
    category: "features"
  },
  {
    q: "Can I customise the appearence to match my brand colours?",
    a: "Our Advanced A/B & Cohort Engine allows you to test different offers, designs, and strategies simultaneously. You can measure the exact incremental revenue lift of each campaign, use controlled rollout to specific customer segments, and target custom audiences (new vs. loyal customers). This ensures you're always showing the most effective offers to maximize conversions.",
    category: "features"
  },
  {
    q: "How does the controlled roll out function works?",
    a: "We believe in testing safely and launching confidently. Staged Rollout means we introduce new campaigns and features gradually to small, controlled audiences before rolling them out fully. This process allows us to rigorously validate every idea using real-world data, guaranteeing that the change delivers a measurable, positive impact (like increased AOV) without risking revenue or user experience. You maintain granular control, ensuring every successful campaign is proven before it goes live to all visitors.",
    category: "features"
  },
  {
    q: "How does the A/B, cohort test feature works?",
    a: "Our Advanced A/B & Cohort Engine allows you to test different offers, designs, and strategies simultaneously. You can measure the exact incremental revenue lift of each campaign, use controlled rollout to specific customer segments, and target custom audiences (new vs. loyal customers). This ensures you're always showing the most effective offers to maximize conversions.",
    category: "features"
  },

  // Result & Analytics Category
  {
    q: "How do I track the performance of my campaigns?",
    a: "Our Advanced Analytics Suite provides comprehensive tracking including impressions, click-through rates, conversion rates, and most importantly net incremental AOV (Average Order Value) and revenue lift.",
    category: "results"
  },
  {
    q: "What is \"incremental AOV\" and why is it important?",
    a: "Incremental AOV represents the additional revenue gained specifically from upsell and cross-sell offers. This metric proves the actual value our platform adds to your business.",
    category: "results"
  },
  {
    q: "Will Upsellity Ai slow down my store?",
    a: "No! We maintain optimal performance with minimal impact on your store's speed. Our proprietary cart drawer and checkout integration uses efficient, asynchronous loading techniques.",
    category: "results"
  },
  {
    q: "How much revenue lift can I expect?",
    a: "While results vary, our customers see an average revenue lift of 40%. The actual impact depends on factors like your product catalog, pricing, and campaign optimization.",
    category: "results"
  },
  {
    q: "How quickly will I see results?",
    a: "You can see results from day one, as the AI starts optimizing immediately. However, the algorithm becomes increasingly effective over time. Most merchants notice significant improvements within the first week.",
    category: "results"
  },
  {
    q: "Do customers find the upsells annoying or pushy?",
    a: "Not at all. Our AI shows relevant, helpful suggestions at the right moments. The personalization based on customer behavior makes the recommendations feel natural rather than intrusive.",
    category: "results"
  },

  // Support & Integration Category
  {
    q: "What kind of support do you offer?",
    a: "We provide 24/7 priority support across all plans. VIP enterprise customers get a dedicated account manager and expert engineering support.",
    category: "support"
  },
  {
    q: "Do you offer implementation assistance?",
    a: "Yes! We provide comprehensive guides, and our support team can help you set up your first campaigns. Enterprise customers receive hands-on assistance from their dedicated account manager.",
    category: "support"
  },
  {
    q: "Can I integrate UpsellityAI with my existing commerce stack?",
    a: "Yes. UpsellityAI integrates seamlessly with your existing ecommerce storefront, analytics, and ad platforms, replacing fragmented point tools cleanly without disrupting checkout or theme stability.",
    category: "support"
  },
  {
    q: "Is my customer and payment data secure?",
    a: "Absolutely! We maintain enterprise-grade security controls, enforce GDPR compliance, and process all storefront and identity events over encrypted, SOC 2 certified infrastructure.",
    category: "support"
  },

  // Cancellations Category
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes! You can cancel at any time with no long-term contracts or cancellation fees by managing your subscription in your Shopify admin panel.",
    category: "cancellations"
  },
  {
    q: "What is your refund policy?",
    a: "Services not yet activated are eligible for full refunds. Activated services may be eligible for partial refunds based on usage. Refunds are processed within 5-7 business days.",
    category: "cancellations"
  },
  {
    q: "What happens to my data if I cancel?",
    a: "Your campaigns will be deactivated, but your configuration and analytics data will be retained for 30 days in case you reactivate. After 30 days, your data is permanently deleted.",
    category: "cancellations"
  }
];

const CATEGORIES = [
  { id: 'general', name: 'General' },
  { id: 'pricing', name: 'Plans & Pricing' },
  { id: 'features', name: 'Features & Functionality' },
  { id: 'results', name: 'Result & Analytics' },
  { id: 'support', name: 'Support & Integration' },
  { id: 'cancellations', name: 'Cancellations & Refunds' }
];

export default function FAQSection({ isPrimaryHeading = false, h1Override }: { isPrimaryHeading?: boolean; h1Override?: string }) {
  const [activeCategory, setActiveCategory] = useState('general');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState<number | null>(0); // Open first item by default

  const toggleFAQ = (index: number) => {
    setActiveIndex(prev => (prev === index ? null : index));
  };

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setActiveIndex(0); // Reset accordion to open the first item
  };

  // Filter items based on search input or active category
  const filteredItems = searchQuery.trim() !== ""
    ? FAQ_ITEMS.filter(item => 
        item.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.a.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : FAQ_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Dynamic JSON-LD structured data for SEO & AI Crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": FAQ_ITEMS.map((item) => ({
              "@type": "Question",
              "name": item.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.a.replace(/\n• /g, ' ').replace(/\n/g, ' ')
              }
            }))
          })
        }}
      />

      {/* Title Section */}
      {isPrimaryHeading ? (
        <h1 className="text-4xl md:text-5.5xl font-black text-slate-900 tracking-tight leading-none mb-8 text-center">
          {h1Override?.trim() || 'Frequently asked questions'}
        </h1>
      ) : (
        <h2 className="text-4xl md:text-5.5xl font-black text-slate-900 tracking-tight leading-none mb-8 text-center">
          Frequently asked questions
        </h2>
      )}

      {/* Modern, elegant search bar (Single-line input matching the screenshot exactly) */}
      <div className="relative mb-10 w-full max-w-xl group mx-auto">
        <input
          type="text"
          placeholder="Looking for something?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent border-b border-slate-300 py-3.5 pr-10 text-sm md:text-base font-normal text-slate-800 placeholder-slate-400 focus:outline-none focus:border-purple-600 transition-colors duration-300"
        />
        <div className="absolute right-2 top-4 text-slate-400 group-focus-within:text-purple-600 transition-colors">
          <Search className="w-4.5 h-4.5" />
        </div>
      </div>

      {/* Tabs navigation block (Exactly horizontal styling mimicking the design) */}
      <div className="border-b border-slate-200/80 mb-10 overflow-x-auto scrollbar-none w-full max-w-4xl">
        <div className="flex gap-6 sm:gap-10 pb-0 min-w-max justify-center mx-auto">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id && searchQuery.trim() === "";
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`relative pb-4 text-sm font-medium transition-all duration-300 cursor-pointer focus:outline-none select-none ${
                  isActive 
                    ? 'text-purple-650 font-semibold' 
                    : 'text-slate-600 hover:text-slate-900 hover:pb-3.5'
                }`}
              >
                {cat.name}
                {isActive && (
                  <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.75 bg-purple-600"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* FAQ Items Accordion Area */}
      <div className="w-full max-w-4xl space-y-4">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, i) => {
            const isOpen = activeIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className={`overflow-hidden bg-white/40 backdrop-blur-sm rounded-2xl border transition-all duration-300 ${
                  isOpen 
                    ? 'border-purple-200 bg-white/90 shadow-[0_12px_24px_-8px_rgba(107,33,168,0.06)]' 
                    : 'border-slate-200/60 hover:border-purple-100/80 hover:bg-white/70'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(i)}
                  className="w-full text-left p-5 md:p-6 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`p-1.5 rounded-xl transition-colors shrink-0 ${
                      isOpen ? 'bg-purple-100 text-purple-600' : 'bg-slate-100/80 text-slate-400'
                    }`}>
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className="text-sm md:text-base font-semibold text-slate-800 leading-snug">
                      {item.q}
                    </span>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-slate-400 shrink-0"
                  >
                    <ChevronDown className="w-4.5 h-4.5" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 md:px-6 pb-6 pt-2 pl-14 text-xs md:text-sm text-slate-600 leading-relaxed max-w-3xl whitespace-pre-line">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        ) : (
          <div className="text-center py-12 bg-slate-50/50 rounded-2xl border border-slate-100">
            <p className="text-sm text-slate-500">No questions found matching "{searchQuery}"</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-3 text-xs text-purple-600 font-semibold hover:underline"
            >
              Clear search query
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
