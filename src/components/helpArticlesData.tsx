import React from 'react';
import { 
  BookOpen, Settings, Activity, DollarSign, HelpCircle, 
  CheckCircle2, AlertCircle, Info, ShieldAlert, Gift, 
  Percent, Sparkles, TrendingUp, RefreshCw, BarChart2, Zap,
  GripVertical, Layers, CreditCard, ShoppingBag, ArrowRight,
  GitBranch
} from 'lucide-react';

export interface Article {
  id: string;
  title: string;
  category: string;
  summary: string;
  readTime: string;
  lastUpdated: string;
  content: React.ReactNode;
  keywords?: string[];
}

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

export interface Category {
  id: string;
  title: string;
  desc: string;
  icon: React.ComponentType<any>;
  color: string;
  badgeColor: string;
}

export const categories: Category[] = [
  { 
    id: 'get-started', 
    title: 'Getting Started', 
    desc: 'All basic steps to set up Upsellity AI, install, or start active trial campaigns.', 
    icon: BookOpen, 
    color: 'text-orange-500 bg-orange-50/50 border border-orange-100',
    badgeColor: 'bg-orange-100 text-orange-800'
  },
  { 
    id: 'theme-integration', 
    title: 'Themes', 
    desc: 'Connect our high-AOV cart drawer bridge, manage embeds, and configure layout options on your Shopify themes.', 
    icon: Settings, 
    color: 'text-indigo-500 bg-indigo-50/50 border border-indigo-100',
    badgeColor: 'bg-indigo-100 text-indigo-800'
  },
  { 
    id: 'cart-drawer', 
    title: 'Cart Drawer', 
    desc: 'Configure properties, coupon fields, totals summaries, and cart features.', 
    icon: RefreshCw, 
    color: 'text-emerald-500 bg-emerald-50/50 border border-emerald-100',
    badgeColor: 'bg-emerald-100 text-emerald-800'
  },
  { 
    id: 'nudges', 
    title: 'Nudges Upsell & Cross-sell', 
    desc: 'Set up automated popups, upgrade recommendations, and accessory cross-sells.', 
    icon: Zap, 
    color: 'text-amber-500 bg-amber-50/50 border border-amber-100',
    badgeColor: 'bg-amber-100 text-amber-800'
  },
  {
    id: 'nudge-intent',
    title: 'Nudge Intent',
    desc: 'Configure manual and session-based recommendation popups with advanced trigger conditions.',
    icon: Sparkles,
    color: 'text-fuchsia-500 bg-fuchsia-50/50 border border-fuchsia-100',
    badgeColor: 'bg-fuchsia-100 text-fuchsia-800'
  },
  {
    id: 'blocks',
    title: 'Blocks Feature',
    desc: 'Add and configure interactive promotions, recommendations, and upsells on your storefront.',
    icon: Layers,
    color: 'text-sky-500 bg-sky-50/50 border border-sky-100',
    badgeColor: 'bg-sky-100 text-sky-800'
  },
  { 
    id: 'billing-account', 
    title: 'Billing & Account', 
    desc: 'Predictable flat-fee schedules, uninstalls, support, and trial boundaries.', 
    icon: DollarSign, 
    color: 'text-blue-500 bg-blue-50/50 border border-blue-100',
    badgeColor: 'bg-blue-100 text-blue-800'
  },
  {
    id: 'grows-business',
    title: 'How Upsellity Grows Your Business',
    desc: 'Understand how Upsellity increases store revenue, lifts Average Order Value, and choosing strategies.',
    icon: TrendingUp,
    color: 'text-violet-500 bg-violet-50/50 border border-violet-100',
    badgeColor: 'bg-violet-100 text-violet-800'
  },
  {
    id: 'versions-rollouts',
    title: 'Version & Roll Outs',
    desc: 'Configure multiple app versions and set up percentage rollouts or Customer Segment targeting.',
    icon: GitBranch,
    color: 'text-pink-500 bg-pink-50/50 border border-pink-100',
    badgeColor: 'bg-pink-100 text-pink-800'
  },
  {
    id: 'fbt',
    title: 'Frequently Bought Together',
    desc: 'Configure manual, AI, and hybrid recommendations with custom bundle discounts.',
    icon: ShoppingBag,
    color: 'text-pink-500 bg-pink-50/50 border border-pink-100',
    badgeColor: 'bg-pink-100 text-pink-800'
  }
];

// Reusable micro-styled block components to guarantee perfect layout & zero duplicate bullets
interface InfoBoxProps {
  type?: 'info' | 'warning' | 'tip' | 'success';
  title?: string;
  children: React.ReactNode;
}

const InfoBox: React.FC<InfoBoxProps> = ({ type = 'info', title, children }) => {
  const styles = {
    info: {
      bg: 'bg-sky-50/50 border-sky-100',
      text: 'text-sky-850',
      iconColor: 'text-sky-550',
      icon: Info
    },
    warning: {
      bg: 'bg-amber-50/50 border-amber-100',
      text: 'text-amber-900',
      iconColor: 'text-amber-600',
      icon: AlertCircle
    },
    tip: {
      bg: 'bg-orange-50/50 border-orange-100',
      text: 'text-orange-900',
      iconColor: 'text-orange-600',
      icon: Sparkles
    },
    success: {
      bg: 'bg-emerald-50/50 border-emerald-100',
      text: 'text-emerald-900',
      iconColor: 'text-emerald-600',
      icon: CheckCircle2
    }
  };

  const current = styles[type];
  const Icon = current.icon;

  return (
    <div className={`p-4 md:p-5 rounded-2xl border ${current.bg} flex gap-3.5 items-start my-4 shadow-3xs`}>
      <Icon className={`w-4.5 h-4.5 ${current.iconColor} shrink-0 mt-0.5`} />
      <div className="space-y-1 text-left">
        {title && <p className={`text-xs font-black uppercase tracking-wider ${current.iconColor}`}>{title}</p>}
        <div className={`text-xs md:text-sm font-semibold leading-relaxed ${current.text}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

interface StepListProps {
  steps: string[];
  themeColor?: 'orange' | 'indigo' | 'emerald' | 'amber' | 'blue' | 'sky' | 'fuchsia' | 'pink';
}

const StepList: React.FC<StepListProps> = ({ steps, themeColor = 'orange' }) => {
  const colorMap = {
    orange: {
      badge: 'bg-orange-50 text-orange-600 border-orange-100',
      ring: 'group-hover:border-orange-400'
    },
    indigo: {
      badge: 'bg-indigo-50 text-indigo-600 border-indigo-100',
      ring: 'group-hover:border-indigo-400'
    },
    emerald: {
      badge: 'bg-emerald-50 text-emerald-600 border-emerald-100',
      ring: 'group-hover:border-emerald-400'
    },
    amber: {
      badge: 'bg-amber-50 text-amber-600 border-amber-100',
      ring: 'group-hover:border-amber-400'
    },
    blue: {
      badge: 'bg-blue-50 text-blue-600 border-blue-100',
      ring: 'group-hover:border-blue-400'
    },
    sky: {
      badge: 'bg-sky-50 text-sky-600 border-sky-100',
      ring: 'group-hover:border-sky-400'
    },
    fuchsia: {
      badge: 'bg-fuchsia-50 text-fuchsia-600 border-fuchsia-100',
      ring: 'group-hover:border-fuchsia-400'
    },
    pink: {
      badge: 'bg-pink-50 text-pink-600 border-pink-100',
      ring: 'group-hover:border-pink-400'
    }
  };

  const selectedColor = colorMap[themeColor] || colorMap.orange;

  return (
    <div className="space-y-3.5 my-5 text-left">
      {steps.map((step, idx) => (
        <div key={idx} className="flex gap-4 items-start group">
          <div className={`flex items-center justify-center font-mono text-[11px] font-black border rounded-xl w-6.5 h-6.5 shrink-0 mt-0.5 shadow-3xs transition-all ${selectedColor.badge} ${selectedColor.ring}`}>
            {idx + 1}
          </div>
          <p className="text-xs md:text-sm text-slate-750 leading-relaxed font-semibold pt-1">
            {step}
          </p>
        </div>
      ))}
    </div>
  );
};

interface BulletListProps {
  items: (string | React.ReactNode)[];
  themeColor?: 'orange' | 'indigo' | 'emerald' | 'amber' | 'blue' | 'sky' | 'fuchsia' | 'pink';
}

const BulletList: React.FC<BulletListProps> = ({ items, themeColor = 'orange' }) => {
  const colorMap = {
    orange: 'bg-orange-500',
    indigo: 'bg-indigo-500',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    blue: 'bg-blue-500',
    sky: 'bg-sky-500',
    fuchsia: 'bg-fuchsia-500',
    pink: 'bg-pink-500'
  };

  const bulletBg = colorMap[themeColor] || colorMap.orange;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 my-5 text-left">
      {items.map((item, idx) => (
        <div key={idx} className="p-3 bg-slate-50/60 border border-slate-150/70 rounded-xl flex gap-3 items-center hover:bg-white hover:border-slate-200/90 transition-all shadow-3xs">
          <span className={`w-2 h-2 rounded-full ${bulletBg} shrink-0`} />
          <p className="text-xs md:text-sm text-slate-750 font-bold leading-normal">
            {item}
          </p>
        </div>
      ))}
    </div>
  );
};

interface SectionHeaderProps {
  title: string;
  themeColor?: 'orange' | 'indigo' | 'emerald' | 'amber' | 'blue' | 'sky' | 'fuchsia' | 'pink';
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, themeColor = 'orange' }) => {
  const colorMap = {
    orange: 'border-orange-500 text-orange-900',
    indigo: 'border-indigo-500 text-indigo-900',
    emerald: 'border-emerald-500 text-emerald-900',
    amber: 'border-amber-500 text-amber-900',
    blue: 'border-blue-500 text-blue-900',
    sky: 'border-sky-500 text-sky-950',
    fuchsia: 'border-fuchsia-500 text-fuchsia-900',
    pink: 'border-pink-500 text-pink-900'
  };

  const borderColor = colorMap[themeColor] || colorMap.orange;

  return (
    <h3 className={`text-sm md:text-base font-black tracking-tight uppercase border-l-3 pl-3.5 my-6 ${borderColor} font-sans text-left`}>
      {title}
    </h3>
  );
};

export const articles: Article[] = [
  // Getting Started
  {
    id: 'install-upsellity-on-shopify',
    title: 'How to Install Upsellity AI on Your Shopify Store',
    category: 'get-started',
    summary: 'Upsellity can be installed directly from the Shopify App Store and connected to your store within a few minutes.',
    readTime: '2 min read',
    lastUpdated: 'Updated 2 days ago',
    keywords: ['install', 'setup', 'shopify', 'integrate', 'get started', 'onboarding', 'configure'],
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Upsellity can be installed directly from the Shopify App Store and connected to your store within a few minutes.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Once installed, you’ll be able to configure upsells, cross-sells, bundles, rewards, and cart optimization features designed to help increase your store’s Average Order Value (AOV).
        </p>

        <SectionHeader title="Steps" themeColor="orange" />
        
        <StepList 
          themeColor="orange"
          steps={[
            'Go to Shopify Admin → Apps',
            'Click Shopify App Store',
            'Search for Upsellity',
            'Click Install',
            'Review and approve permissions',
            'Choose a plan or start the free trial'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-4">
          After installation, you’ll automatically be redirected to the Upsellity dashboard, where you can begin setting up your cart and storefront features.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <InfoBox type="info" title="Estimated setup time">
            Requires only <strong>2–5 minutes</strong> to complete.
          </InfoBox>
          <InfoBox type="tip" title="Tip">
            First-time users can follow the onboarding steps inside the dashboard to quickly activate their first feature.
          </InfoBox>
        </div>
      </div>
    )
  },
  {
    id: 'how-to-edit-configured-features',
    title: 'How to Edit Your Upsellity AI Configured Features',
    category: 'get-started',
    summary: 'Learn how to easily update and edit any configured Upsellity features, products, styling, or rules at any time.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    keywords: ['edit', 'modify', 'change', 'configure', 'update', 'settings', 'style', 'rules'],
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Once you've configured an Upsellity feature, you can edit it at any time. Whether you want to update products, discounts, styling, layouts, trigger conditions, or any other settings, simply open the feature configuration, make your changes, and save them.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Your updates will be reflected on your storefront immediately after saving.
        </p>

        <SectionHeader title="How to Edit an Existing Feature" themeColor="orange" />
        <StepList 
          themeColor="orange"
          steps={[
            'Go to Upsellity.',
            'Open the feature you want to edit.',
            'Depending on the feature: Click Configure (for Cart Drawer features) or Click Edit Rule (for rule-based features such as FBT, Nudges, Gifting, etc.).',
            'Make the required changes, such as products/collections, discounts, titles, colors/styling, layout, display settings, or trigger conditions.',
            'Click Save or Update.'
          ]}
        />

        <SectionHeader title="Which Features Can I Edit?" themeColor="orange" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          You can edit every feature available in Upsellity, including:
        </p>

        <div className="space-y-4 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <div>
            <span className="font-black text-slate-800">🛒 Cart Drawer Features:</span>
            <div className="pl-4 mt-1 text-slate-550 font-semibold grid grid-cols-2 gap-1 text-[11px] md:text-xs">
              <span>• Promotional Banner</span>
              <span>• Cart Milestones</span>
              <span>• Free Shipping Message</span>
              <span>• Free Gifts</span>
              <span>• Product Recommendations</span>
              <span>• Savings Display</span>
              <span>• Coupon Code Field</span>
              <span>• Free Shipping Progress Bar</span>
              <span>• Cart Totals</span>
            </div>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">🛍️ Storefront Blocks:</span>
            <div className="pl-4 mt-1 text-slate-550 font-semibold grid grid-cols-2 gap-1 text-[11px] md:text-xs">
              <span>• Promotional Banner</span>
              <span>• Milestone</span>
              <span>• Gifting</span>
              <span>• Frequently Bought Together (FBT)</span>
              <span>• Nudge Upsell</span>
              <span>• Nudge Cross-sell</span>
              <span>• Nudge Intent</span>
            </div>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">⚙️ Other Features:</span>
            <div className="pl-4 mt-1 text-slate-550 font-semibold grid grid-cols-2 gap-1 text-[11px] md:text-xs">
              <span>• Versions</span>
              <span>• Rollout</span>
              <span>• Checkout Integration</span>
              <span>• Discount Settings</span>
            </div>
          </div>
        </div>

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This allows you to continuously optimize your store without recreating your configurations from scratch.
        </p>

        <SectionHeader title="Will Editing Affect My Existing Configuration?" themeColor="orange" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          No. Editing a feature simply updates its existing configuration.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Your feature remains active, and only the settings you change will be updated. There is no need to recreate the feature unless you want to build a completely different version.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          If you're using Versions, remember to edit the correct version before saving your changes.
        </p>

        <InfoBox type="tip" title="Pro Tip">
          If you want to test different offers, layouts, or configurations without affecting your live setup, create a new <strong>Version</strong> instead of editing your existing one. You can then use <strong>Rollout</strong> to show different versions to specific customer segments or a percentage of your store visitors for safe A/B testing.
        </InfoBox>
      </div>
    )
  },
  
  // Theme Integration
  {
    id: 'enable-upsellity-in-your-cart',
    title: 'How to Enable the Upsellity AI Cart Drawer on Your Store',
    category: 'theme-integration',
    summary: 'Before Upsellity Cart Drawer can appear on your storefront, the app needs to connect to your Shopify theme using the Upsellity Bridge.',
    readTime: '2 min read',
    lastUpdated: 'Updated 2 days ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Before Upsellity Cart Drawer can appear on your storefront, the app needs to connect to your Shopify theme using the Upsellity Bridge.
        </p>
        
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This is a one-time setup required for features such as:
        </p>

        <BulletList 
          themeColor="indigo"
          items={[
            'Cart milestones',
            'Free gifts',
            'Promotional banners',
            'Product recommendations'
          ]}
        />

        <SectionHeader title="Steps" themeColor="indigo" />

        <StepList 
          themeColor="indigo"
          steps={[
            'Open the Upsellity app from Shopify Admin',
            'On the dashboard, click Enable Upsellity Bridge',
            'Turn the App Embed toggle ON',
            'Click Save'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-4">
          Once enabled, Upsellity will be able to display its Cart Drawer on your store.
        </p>

        <InfoBox type="success" title="Note">
          This step only needs to be completed once unless your Shopify theme is changed.
        </InfoBox>
      </div>
    )
  },

  // Cart Drawer
  {
    id: 'change-cart-type-to-page',
    title: 'Why Should I Change My Cart Type to Page?',
    category: 'theme-integration',
    summary: 'Some Shopify themes use different cart formats. Upsellity works best when your theme cart type is set to Page.',
    readTime: '2 min read',
    lastUpdated: 'Updated 2 days ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Some Shopify themes use different cart formats such as Drawer, Popup, or Page carts.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Upsellity works best when the cart type is set to <strong>Page</strong>.
        </p>

        <SectionHeader title="Steps" themeColor="indigo" />

        <StepList 
          themeColor="indigo"
          steps={[
            'Go to Shopify Admin → Online Store → Themes',
            'Click Customize',
            'Open Theme Settings',
            'Select Cart',
            'Set cart type to Page',
            'Click Save'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-4">
          Once updated, Upsellity will be able to replace or enhance your default Shopify cart with the Upsellity configured cart experience.
        </p>

        <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 my-5 shadow-3xs">
          <div className="flex gap-3 items-center">
            <ShoppingBag className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="text-xs font-black text-slate-900 leading-none">Configure Your Cart Drawer</p>
              <p className="text-[10px] text-slate-500 font-semibold mt-1">Open the customization dashboard instantly</p>
            </div>
          </div>
          <button 
            onClick={() => {
              const dashboardEl = document.getElementById('help-centre-wrapper');
              if (dashboardEl) {
                dashboardEl.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1 shrink-0"
          >
            <span>👉 Configure your cart here</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <InfoBox type="tip" title="Tip">
          If the cart still does not appear, refresh your storefront and ensure the Upsellity Bridge is enabled.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'how-to-enable-different-checkout-provider',
    title: 'How to Connect Your Checkout Provider with the Upsellity AI Cart Drawer',
    category: 'cart-drawer',
    summary: 'To maintain a consistent experience, Upsellity supports integrations with Razorpay Magic, GoKwik, or other providers.',
    readTime: '3 min read',
    lastUpdated: 'Updated 2 days ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Many Shopify stores use third-party checkout providers such as Razorpay Magic Checkout, GoKwik, or other custom checkout solutions instead of the default Shopify checkout.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          To maintain a consistent checkout experience for both merchants and customers, Upsellity includes a Checkout Integration feature inside the Cart Drawer.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This feature allows your Upsellity cart drawer to continue using your existing checkout provider even after enabling the Upsellity AI Cart Drawer.
        </p>

        <SectionHeader title="Supported Checkout Providers" themeColor="emerald" />
        
        <BulletList 
          themeColor="emerald"
          items={[
            'Shopify Native Checkout',
            'Razorpay Magic Checkout',
            'GoKwik',
            'Other supported integrations (if available)'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          This ensures customers are redirected to the same checkout flow they are already familiar with.
        </p>

        <SectionHeader title="How to Configure Checkout Integration" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Go to: Upsellity → Cart Drawer',
            'Scroll to the: Checkout Integration section',
            'Under: Checkout Provider, select your preferred payment or checkout provider',
            'Click: Save'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Once saved, the Upsellity cart drawer will automatically use the selected checkout provider.
        </p>

        <SectionHeader title="Why Use Checkout Integration?" themeColor="emerald" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 my-4">
          {[
            'Keep the existing checkout experience unchanged',
            'Continue using optimized checkout providers',
            'Maintain customer familiarity and trust',
            'Reduce friction during checkout',
            'Avoid disrupting current payment flows'
          ].map((benefit, idx) => (
            <div key={idx} className="p-3 bg-slate-50 border border-slate-150 rounded-xl flex gap-3 items-start">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-705 font-semibold leading-normal">{benefit}</p>
            </div>
          ))}
        </div>

        <p className="text-xs md:text-sm text-slate-500 font-semibold leading-relaxed">
          This is especially useful for stores already optimized around providers like GoKwik or Razorpay.
        </p>

        <SectionHeader title="Example Use Case" themeColor="emerald" />
        
        <div className="p-4 bg-sky-50/40 border border-sky-100 rounded-2xl space-y-1.5">
          <p className="text-xs text-slate-650 font-medium leading-relaxed">
            If your store already uses GoKwik Checkout and you enable the Upsellity Cart Drawer:
          </p>
          <BulletList 
            themeColor="blue"
            items={[
              'Customers will still continue to the GoKwik checkout flow',
              'Your existing payment and conversion setup remains unchanged',
              'You get the benefits of Upsellity features without changing your checkout experience'
            ]}
          />
        </div>

        <InfoBox type="warning" title="Important Note">
          After changing the checkout provider: Click Save before testing, refresh your storefront cart if needed, and make sure your checkout provider is already active on your Shopify store. If the selected provider is not properly configured on Shopify, checkout redirection may not work correctly.
        </InfoBox>
      </div>
    )
  },

  // 11 NEW Cart Drawer articles
  {
    id: 'cart-features',
    title: 'How to Configure Cart Drawer Features in Upsellity AI',
    category: 'cart-drawer',
    summary: 'Upsellity includes multiple cart features such as promotional banners, free gifts, product recommendations, milestone rewards, coupon fields, and progress bars.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity includes multiple cart features such as:
        </p>

        <BulletList 
          themeColor="emerald"
          items={[
            'Promotional banners',
            'Free gifts',
            'Product recommendations',
            'Milestone rewards',
            'Coupon fields',
            'Shipping progress bars'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Each feature must be configured before it becomes visible to customers.
        </p>

        <SectionHeader title="Steps" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Open Upsellity → Cart Drawer',
            'Locate the feature you want to use',
            'Click Configure',
            'Adjust settings such as offers, messages, rules, or products',
            'Click Save'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Once configured, the feature will automatically appear inside your store cart.
        </p>

        <InfoBox type="tip" title="Tip">
          Combining multiple cart features together often creates a more engaging and higher-converting cart experience.
        </InfoBox>

        <SectionHeader title="Synergy Examples" themeColor="emerald" />
        <BulletList 
          themeColor="emerald"
          items={[
            'Milestones + Free Gifts',
            'Product Recommendations + Upsells',
            'Shipping Progress Bar + Discounts'
          ]}
        />

        <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 my-5 shadow-3xs">
          <div className="flex gap-3 items-center">
            <HelpCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <p className="text-xs font-black text-slate-900 leading-none">Cart Not Showing on your store?</p>
              <p className="text-[10px] text-slate-500 font-semibold mt-1">If your cart is not appearing after configuration, resolve it instantly</p>
            </div>
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById('help-centre-wrapper');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1 shrink-0"
          >
            <span>👉 Check cart type here</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    )
  },
  {
    id: 'cart-promotional-banner',
    title: 'How to Configure the Promotional Banner in the Upsellity AI Cart Drawer',
    category: 'cart-drawer',
    summary: 'The Promotional Banner lets you display promotional messages, offers, or announcements directly inside the cart drawer.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Promotional Banner lets you display promotional messages, offers, or announcements directly inside the cart drawer.
        </p>
        
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can use:
        </p>

        <BulletList 
          themeColor="emerald"
          items={[
            'Images',
            'Videos (MP4, YouTube, Vimeo)',
            'Multiple slides (carousel)',
            'CTA buttons',
            'Auto-rotation'
          ]}
        />

        <SectionHeader title="Steps" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Inside Promotional Banner settings, click Add Slide',
            'Upload image or video',
            'Add Slide title, Description, CTA button text, and Button link',
            'Click Save'
          ]}
        />

        <InfoBox type="success" title="Manage Slides">
          You can edit slides anytime, delete slides, or add multiple slides for a carousel.
        </InfoBox>

        <SectionHeader title="Carousel Settings" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">You can customize how slides behave:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Auto-Rotate Slides: Automatically cycles through slides.',
            'Show Dot Indicators: Displays navigation dots below the banner.',
            'Show Navigation Arrows: Displays left/right arrows.'
          ]}
        />

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Use Promotional Banner to:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Promote limited-time offers',
            'Announce seasonal sales',
            'Highlight free shipping',
            'Promote bundles',
            'Drive traffic to collections',
            'Push clearance products'
          ]}
        />
      </div>
    )
  },
  {
    id: 'cart-milestones',
    title: 'How to Configure Cart Milestones in the Upsellity AI Cart Drawer',
    category: 'cart-drawer',
    summary: 'Cart Milestones lets you reward customers when their cart reaches specific value thresholds (e.g., discount, free shipping, gift).',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Cart Milestones lets you reward customers when their cart reaches specific value thresholds (e.g., discount, free shipping, gift).
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          It encourages higher order value by showing progress toward rewards inside the cart.
        </p>

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can:
        </p>

        <BulletList 
          themeColor="emerald"
          items={[
            'Add up to 3 milestones',
            'Set cart value targets',
            'Assign rewards (discount, shipping, etc.)',
            'Show progress bar',
            'Recommend products to reach milestones'
          ]}
        />

        <SectionHeader title="Steps" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Open Cart Milestones',
            'Click Add Milestone (or Edit existing)',
            'Set Target cart value, Reward type/value, and Milestone label/icon',
            'Click Save'
          ]}
        />

        <InfoBox type="info" title="Manage Milestones">
          You can edit milestones anytime, reorder milestones by value, or disable/delete milestones.
        </InfoBox>

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Use Cart Milestones to:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Offer free shipping thresholds',
            'Give cart value discounts',
            'Unlock gifts at higher spend',
            'Encourage bundle purchases',
            'Increase AOV with tiered rewards'
          ]}
        />
      </div>
    )
  },
  {
    id: 'free-shipping-message',
    title: 'How to Configure the Free Shipping Message in the Upsellity AI Cart Drawer',
    category: 'cart-drawer',
    summary: 'Free Shipping Message displays a dynamic message in the cart to encourage customers to reach a target value.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Free Shipping Message displays a dynamic message in the cart to encourage customers to reach a target (e.g., free shipping, free gift, promotion).
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          The message updates automatically based on cart value.
        </p>

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can use it to show:
        </p>

        <BulletList 
          themeColor="emerald"
          items={[
            'Free shipping thresholds',
            'Free gift eligibility',
            'Cart-value promotions',
            'Limited-time offers',
            'Important cart notices'
          ]}
        />

        <SectionHeader title="Steps" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Open Free Shipping Message',
            'Set Free shipping threshold amount, Before threshold message, After threshold message, and Achieved message',
            'Customize colors and icon (optional)',
            'Click Save'
          ]}
        />

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Use Free Shipping Message to:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Push customers to shipping threshold',
            'Promote cart-value rewards',
            'Highlight active offers/Free Gifts'
          ]}
        />
      </div>
    )
  },
  {
    id: 'cart-free-gifts',
    title: 'How to Configure Free Gifts in the Upsellity AI Cart Drawer',
    category: 'cart-drawer',
    summary: 'Cart Free Gifts lets you offer free products that customers can unlock when their cart meets specific conditions.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Cart Free Gifts lets you offer free products that customers can unlock when their cart meets specific conditions.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Customers can choose a free gift directly inside the cart when eligible.
        </p>

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can:
        </p>

        <BulletList 
          themeColor="emerald"
          items={[
            'Offer gifts on cart value, quantity, or products',
            'Let customers choose from multiple gifts',
            'Create multiple gift offers'
          ]}
        />

        <SectionHeader title="Steps" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Open Free Gifts',
            'Click Add Free Gift (or Edit existing)',
            'Set Gift offer name, Trigger type, Trigger condition/value, and Gift products (up to 3)',
            'Click Save'
          ]}
        />

        <InfoBox type="info" title="Note">
          If only one gift product is added, it will be automatically added to the cart once the condition is met.
        </InfoBox>

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Use Free Gifts to:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Offer gift above cart value',
            'Reward bundle purchases',
            'Promote slow-moving products',
            'Increase average order value',
            'Run seasonal gift promotions',
            'Incentivize specific product purchases'
          ]}
        />
      </div>
    )
  },
  {
    id: 'cart-product-recommendations',
    title: 'How to Configure Product Recommendations in the Upsellity AI Cart Drawer',
    category: 'cart-drawer',
    summary: 'Product Recommendations shows suggested products inside the cart drawer to encourage additional purchases.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Product Recommendations shows suggested products inside the cart drawer to encourage additional purchases.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Customers can add recommended items directly from the cart.
        </p>

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can:
        </p>

        <BulletList 
          themeColor="emerald"
          items={[
            'Show related, Complimentary or manual products',
            'Allow quick add-to-cart'
          ]}
        />

        <SectionHeader title="Steps" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Open Product Recommendations',
            'Set Section title, Maximum products to show, Layout, and Recommendation type (Related, Complimentary or Manual)',
            'Select products to recommend (If You Choose Manual)',
            'Click Save'
          ]}
        />

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Use Product Recommendations to:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Cross-sell complementary items',
            'Promote add-ons or accessories',
            'Surface popular products',
            'Increase AAV',
            'Highlight discounted items',
            'Encourage impulse buys'
          ]}
        />
      </div>
    )
  },
  {
    id: 'cart-savings-display',
    title: 'How to Configure the Savings Display in the Upsellity AI Cart Drawer',
    category: 'cart-drawer',
    summary: 'Savings Display shows customers how much they saved on their purchase directly in the cart.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Savings Display shows customers how much they saved on their purchase directly in the cart.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          It reinforces discounts and encourages checkout by highlighting value.
        </p>

        <SectionHeader title="Steps" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Open Savings Display',
            'Set Message, Position, and Colors (optional)',
            'Click Save'
          ]}
        />

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Use Savings Display to:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Highlight discounts applied',
            'Reinforce deal value',
            'Increase checkout confidence',
            'Emphasize bundle savings',
            'Show promotional savings'
          ]}
        />
      </div>
    )
  },
  {
    id: 'cart-coupon-code-field',
    title: 'How to Configure the Coupon Code Field in the Upsellity AI Cart Drawer',
    category: 'cart-drawer',
    summary: 'Coupon Code Field allows customers to enter and apply discount codes directly in the cart drawer.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Coupon Code Field allows customers to enter and apply discount codes directly in the cart drawer.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          It can also automatically apply the best available discount and display available offers.
        </p>

        <SectionHeader title="Steps" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Open Coupon Code Field',
            'Set Placeholder text, Button text, Success & error messages, Auto-apply option (optional), and Show offers option (optional)',
            'Click Save'
          ]}
        />

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Use Coupon Code Field to:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Surface available discounts',
            'Auto-apply best offers',
            'Improve conversion rate'
          ]}
        />
      </div>
    )
  },
  {
    id: 'cart-free-shipping-progress-bar',
    title: 'How to Configure the Free Shipping Progress Bar in the Upsellity AI Cart Drawer',
    category: 'cart-drawer',
    summary: 'Free Shipping Progress Bar shows customers how close they are to unlocking free shipping directly in the cart.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Free Shipping Progress Bar shows customers how close they are to unlocking free shipping directly in the cart.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          It updates automatically as cart value or item count increases.
        </p>

        <SectionHeader title="Steps" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Open Free Shipping Progress Bar',
            'Set Threshold mode, Threshold amount, Messages, and Colors (optional)',
            'Click Save'
          ]}
        />

        <SectionHeader title="Threshold Settings" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Threshold Mode:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Cart Total Amount - based on cart value',
            'Item Count - based on number of items',
            'Free Shipping Threshold Amount - Target value or quantity required to unlock free shipping.'
          ]}
        />

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Use Free Shipping Progress Bar to:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Push customers to shipping threshold',
            'Increase cart value',
            'Encourage adding items',
            'Reinforce free shipping incentive',
            'Reduce cart abandonment'
          ]}
        />
      </div>
    )
  },
  {
    id: 'cart-totals',
    title: 'How to Configure Cart Totals in the Upsellity AI Cart Drawer',
    category: 'cart-drawer',
    summary: 'Cart Totals displays a detailed price summary inside the cart drawer, including subtotal, discounts, and final total.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Cart Totals displays a detailed price summary inside the cart drawer, including subtotal, discounts, and final total.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          It helps customers clearly understand pricing and savings before checkout.
        </p>

        <SectionHeader title="Steps" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Open Cart Totals',
            'Select display options',
            'Customize labels (optional)',
            'Click Save'
          ]}
        />

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Use Cart Totals to:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Show transparent pricing',
            'Highlight savings clearly',
            'Reinforce discounts',
            'Reduce checkout confusion',
            'Build purchase confidence'
          ]}
        />
      </div>
    )
  },
  {
    id: 'enable-or-disable-cart-features',
    title: 'How to Enable or Disable Features in the Upsellity AI Cart Drawer',
    category: 'cart-drawer',
    summary: 'Upsellity allows you to enable or disable cart features anytime without removing their configuration.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity allows you to enable or disable cart features anytime without removing their configuration.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This is useful when testing promotions, seasonal offers, or different upsell strategies.
        </p>

        <SectionHeader title="Steps" themeColor="emerald" />

        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Locate the feature you want to manage',
            'Click Enable or Disable',
            'Click Save'
          ]}
        />

        <InfoBox type="success" title="Note">
          Disabled features can be re-enabled anytime without needing to configure them again.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'rearrange-cart-drawer-features',
    title: 'How to Rearrange Features Inside the Upsellity Cart Drawer',
    category: 'cart-drawer',
    summary: 'Upsellity allows you to customize the order in which features appear inside your Cart Drawer using simple drag-and-drop.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity allows you to customize the order in which features appear inside your Cart Drawer. Using simple drag-and-drop, you can place your most important features exactly where you want them, creating the shopping experience that best suits your store.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          For example, you can choose to display your Milestones before Free Gifts, move Product Recommendations higher in the cart, or place your Promotional Banner at the very top.
        </p>

        <SectionHeader title="How to Rearrange Cart Drawer Features" themeColor="emerald" />
        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer.',
            'Locate the feature you want to move.',
            'Click and hold the drag handle (⋮⋮) next to the feature.',
            'Drag the feature to your preferred position within the list.',
            'Release it once it\'s in the desired location.',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Your Cart Drawer will now display the features in the new order.
        </p>

        <SectionHeader title="Why Rearrange Features?" themeColor="emerald" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          Changing the feature order allows you to customize your customer\'s shopping experience. For example, you may want to:
        </p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Show a Promotional Banner at the top of the cart.',
            'Display Milestones before other offers to encourage higher spending.',
            'Place Free Gifts closer to the checkout button.',
            'Highlight Product Recommendations earlier in the shopping journey.',
            'Move the most important offers where customers are more likely to notice them.'
          ]}
        />

        <SectionHeader title="Does Rearranging Affect My Configuration?" themeColor="emerald" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          No. Rearranging only changes the display order of features inside the Cart Drawer.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Your feature settings, products, discounts, styling, and configurations remain unchanged.
        </p>

        <InfoBox type="tip" title="Pro Tip">
          Experiment with different feature placements to find the layout that works best for your customers. Placing your highest-impact features earlier in the Cart Drawer can improve visibility, encourage engagement, and help increase Average Order Value (AOV).
        </InfoBox>
      </div>
    )
  },

  {
    id: 'troubleshooting-cart-drawer-not-showing',
    title: 'Troubleshooting: Cart Drawer Not Showing',
    category: 'cart-drawer',
    summary: 'If your Upsellity Cart Drawer is not appearing on your storefront, it can usually be resolved by reconnecting the cart and verifying that the Upsellity Bridge is enabled.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          If your Upsellity Cart Drawer is not appearing on your storefront, it can usually be resolved by reconnecting the cart and verifying that the Upsellity Bridge is enabled.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Try the following steps:
        </p>

        <SectionHeader title="Solution 1: Refresh the Cart Drawer" themeColor="emerald" />
        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer.',
            'Turn the Cart Drawer Off and then On again.',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This refreshes the cart configuration and resolves most setup issues.
        </p>

        <SectionHeader title="Solution 2: Verify the Upsellity Bridge" themeColor="emerald" />
        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Shopify Admin → Online Store → Themes → Customize.',
            'Open App Embeds.',
            'Make sure the Upsellity Bridge is enabled.',
            'If it is already enabled, turn it Off, then On again.',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This reconnects the Upsellity Cart Drawer with your Shopify theme.
        </p>

        <SectionHeader title="Still Not Working?" themeColor="emerald" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          If the Cart Drawer is still not showing after trying the steps above:
        </p>
        <div className="space-y-2 pl-4 text-xs md:text-sm text-slate-650 font-semibold">
          <p>• Ensure your cart type has been configured correctly.</p>
          <p>• Refresh your storefront and test again.</p>
          <p>• If you've recently changed your Shopify theme, re-enable the Upsellity Bridge for the new theme.</p>
        </div>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold pt-2">
          If the issue persists, contact our support team at <a href="mailto:connect@upsellity.com" className="text-emerald-600 hover:underline">connect@upsellity.com</a> or via <a href="https://api.whatsapp.com/send/?phone=919990606669&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline font-bold">WhatsApp</a>, and we'll be happy to help.
        </p>
      </div>
    )
  },

  {
    id: 'how-does-upsellity-free-trial-work',
    title: 'How Does the Upsellity AI Free Trial Work?',
    category: 'billing-account',
    summary: 'Upsellity AI offers a 10-day free trial that gives you access to all features available in the app without restrictions.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity AI offers a <strong>10-day free trial</strong> that gives you access to all features available in the app without restrictions.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          During the trial period, you can fully explore and test the Upsellity experience on your Shopify store, including:
        </p>

        <BulletList 
          themeColor="blue"
          items={[
            'AI Cart Drawer',
            'Frequently Bought Together (FBT)',
            'Upsell & Cross-sell Nudges',
            'Milestones & Rewards',
            'Free Gifts',
            'Product Recommendations',
            'Promotional Banners',
            'Rollout & A/B Testing Features',
            'Storefront Blocks',
            'Checkout Integrations',
            'And more'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This allows merchants to properly test different upsell strategies, customer experiences, and cart customizations before choosing a plan.
        </p>

        <SectionHeader title="What Can I Do During the Free Trial?" themeColor="blue" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          You can:
        </p>

        <StepList 
          themeColor="blue"
          steps={[
            'Configure all available features',
            'Test features on your live store',
            'Create multiple cart versions',
            'Add storefront blocks',
            'Use rollout and targeting features',
            'Experiment with upsell and cross-sell strategies',
            'Analyze how features fit your store experience'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          The trial is designed to help you understand how Upsellity can improve:
        </p>

        <BulletList 
          themeColor="blue"
          items={[
            'Average Order Value (AOV)',
            'Conversion rate',
            'Customer engagement',
            'Cart experience'
          ]}
        />

        <SectionHeader title="Are There Any Feature Limitations?" themeColor="blue" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          No, The free trial provides access to the complete Upsellity experience so you can evaluate the app properly before upgrading.
        </p>

        <SectionHeader title="What Happens After the Trial Ends?" themeColor="blue" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Once the free trial ends:
        </p>
        
        <div className="space-y-3 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left">
          {[
            'Your selected plan will begin (if chosen)',
            'Features may pause if no active plan is selected',
            'Your existing configurations remain saved unless removed manually'
          ].map((text, idx) => (
            <div key={idx} className="flex gap-3 items-start">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0 mt-1.5" />
              <p className="text-xs text-slate-700 font-semibold leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-4">
          You can continue using Upsellity by selecting the plan that best fits your store needs.
        </p>
      </div>
    )
  },
  {
    id: 'how-does-upsellity-pricing-work',
    title: 'How Does Upsellity Pricing Work?',
    category: 'billing-account',
    summary: 'Upsellity offers simple, predictable flat-fee pricing with a single plan that includes all 25+ features and unlimited usage.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity keeps pricing simple.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Instead of splitting features across multiple expensive plans, Upsellity offers a single universal plan that gives you access to the complete platform, including all 25+ features, AI tools, rollout systems, cart customization, gifting, milestones, FBT, nudges, and more.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          There are no feature restrictions, hidden upgrades, or pricing increases as your business grows. Whether you are a small store testing upsells or a high-volume brand optimizing conversions, you get the same full-feature experience.
        </p>

        <SectionHeader title="What’s Included in the Plan?" themeColor="blue" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">With Upsellity, you get access to:</p>
        <BulletList 
          themeColor="blue"
          items={[
            'All Cart Drawer features',
            'All Storefront Blocks',
            'AI Product Recommendations',
            'Frequently Bought Together (FBT)',
            'Upsell & Cross-sell Nudges',
            'Cart Milestones & Rewards',
            'Free Gift Campaigns',
            'Rollout & A/B Testing',
            'Customer Segment Targeting',
            'Native Discount Engine',
            'Checkout Integrations',
            'Unlimited Version Creation',
            'Unlimited Orders',
            'Ongoing Feature Updates'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-2">
          Everything is included in one plan without needing additional add-ons.
        </p>

        <SectionHeader title="Free Trial" themeColor="blue" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity includes a 10-day free trial with full access to the complete suite.
        </p>
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">During the trial, you can:</p>
        <BulletList 
          themeColor="blue"
          items={[
            'Test all features',
            'Configure your cart and blocks',
            'Run upsell campaigns',
            'Create milestones and gifting flows',
            'Explore AI recommendations',
            'Use rollout and targeting features'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          There are no locked features during the trial period.
        </p>

        <SectionHeader title="Monthly & Annual Pricing" themeColor="blue" />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
          <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-3xs text-left">
            <p className="text-xs font-black uppercase text-slate-400 tracking-wider">Monthly Plan</p>
            <p className="text-2xl font-black text-slate-900 mt-1">$64<span className="text-xs font-semibold text-slate-450">/mo</span></p>
            <p className="text-xs text-slate-550 font-semibold mt-3 leading-relaxed">
              Perfect for stores getting started or testing new conversion strategies.
            </p>
          </div>
          <div className="p-4 bg-blue-50/40 border border-blue-100 rounded-2xl shadow-3xs text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-600 text-white font-mono text-[8px] font-black uppercase px-2 py-0.5 rounded-bl-lg">Save Equivalent of 40+ Days</div>
            <p className="text-xs font-black uppercase text-blue-600 tracking-wider">Annual Plan</p>
            <p className="text-2xl font-black text-slate-900 mt-1">$703<span className="text-xs font-semibold text-slate-450">/yr</span></p>
            <p className="text-xs text-slate-550 font-semibold mt-3 leading-relaxed">
              The annual plan offers additional savings compared to monthly billing.
            </p>
          </div>
        </div>

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-4">
          By choosing yearly billing, merchants effectively save the equivalent of around 40+ days of Upsellity usage compared to paying monthly throughout the year.
        </p>

        <SectionHeader title="Why Upsellity Uses a Single Plan" themeColor="blue" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Many upsell apps lock important features behind higher tiers or increase pricing as your store grows.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity is designed differently. The goal is to give merchants access to the complete growth toolkit from day one, so you can focus on increasing revenue instead of worrying about plan limitations.
        </p>
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">This means:</p>
        <BulletList 
          themeColor="blue"
          items={[
            'No feature gating',
            'No forced upgrades',
            'No per-feature pricing',
            'No scaling penalties as orders grow'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You get the full power of Upsellity at one predictable price.
        </p>

        <SectionHeader title="Best For" themeColor="blue" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Upsellity pricing works especially well for:</p>
        <BulletList 
          themeColor="blue"
          items={[
            'Growing Shopify brands',
            'Stores scaling with ads',
            'Merchants testing offers frequently',
            'Brands running A/B experiments',
            'Stores focused on increasing AOV',
            'Teams wanting multiple upsell strategies in one app'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-500 font-semibold mt-2">
          This makes Upsellity a cost-effective alternative to using multiple separate upsell apps together.
        </p>
      </div>
    )
  },
  {
    id: 'how-do-i-uninstall-the-upsellity-app',
    title: 'How Do I Uninstall the Upsellity App?',
    category: 'billing-account',
    summary: 'You can uninstall Upsellity at any time directly from your Shopify admin panel.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          You can uninstall Upsellity at any time directly from your Shopify admin panel. Once the app is removed, all Upsellity features will stop running on your store.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Uninstalling the app will not affect your Shopify checkout, theme functionality, or other apps installed on your store.
        </p>

        <SectionHeader title="Steps to Uninstall" themeColor="blue" />
        
        <StepList 
          themeColor="blue"
          steps={[
            'Go to Shopify Admin',
            'Click Apps',
            'Locate Upsellity in your installed apps list',
            'Click the ⋯ (three dots) next to the app',
            'Select Uninstall',
            'Confirm the uninstall request'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Once the uninstall is complete, Upsellity will be removed from your store.
        </p>

        <InfoBox type="tip" title="Tip">
          If you are uninstalling the app temporarily, you can reinstall it later from the Shopify App Store.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'what-happens-to-my-store-after-uninstalling-upsellity',
    title: 'What Happens to My Store After Uninstalling Upsellity?',
    category: 'billing-account',
    summary: 'When Upsellity is uninstalled, all Upsellity-powered features will automatically stop appearing on your storefront.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          When Upsellity is uninstalled, all Upsellity-powered features will automatically stop appearing on your storefront.
        </p>
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">This includes features such as:</p>
        <BulletList 
          themeColor="blue"
          items={[
            'Cart drawer enhancements',
            'Upsell and cross-sell nudges',
            'Promotional banners',
            'Product recommendation blocks',
            'Free gift offers',
            'Cart milestones and progress bars'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Your Shopify store will simply return to its default cart and theme behavior.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Upsellity is designed to work safely with Shopify themes, so uninstalling the app will not affect your checkout process or existing store functionality.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          If you decide to reinstall Upsellity later, you can set up your cart features and blocks again from the app dashboard.
        </p>

        <InfoBox type="warning" title="Note">
          If you made custom placements of Upsellity blocks inside your theme editor, you may want to remove those blocks manually after uninstalling.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'how-can-i-contact-upsellity-support',
    title: 'How Can I Contact Upsellity Support?',
    category: 'billing-account',
    summary: 'Our support team is available to help with setup, configuration, or troubleshooting through live chat and email support.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          If you need assistance with setup, configuration, or troubleshooting, the Upsellity support team is available to help.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can reach our team through the following channels:
        </p>

        <SectionHeader title="Live Chat" themeColor="blue" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can access live chat support directly inside the Upsellity app or on our website.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This is the fastest way to get help with setup questions or configuration issues.
        </p>

        <SectionHeader title="Email Support" themeColor="blue" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can also contact us by email at:
        </p>
        <div className="p-4 bg-blue-50/40 border border-blue-100 rounded-2xl inline-block shadow-3xs font-mono text-xs text-blue-700 font-bold">
          <a href="mailto:connect@upsellity.com" className="hover:underline">connect@upsellity.com</a>
        </div>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-2">
          Our team will review your request and respond as soon as possible.
        </p>

        <SectionHeader title="WhatsApp Support" themeColor="blue" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can chat with our team on WhatsApp for instant assistance:
        </p>
        <div className="p-4 bg-blue-50/40 border border-blue-100 rounded-2xl inline-block shadow-3xs font-mono text-xs text-blue-700 font-bold hover:border-emerald-300 hover:bg-emerald-50/40 transition-all">
          <a href="https://api.whatsapp.com/send/?phone=919990606669&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1.5">
            <span>Chat on WhatsApp (+91-9990606669)</span>
          </a>
        </div>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-2">
          Get connected directly with one of our engineers.
        </p>

        <InfoBox type="tip" title="Tip">
          When contacting support, include your store URL and a short description of the issue so we can assist you faster.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'enable-discounts-in-upsellity',
    title: 'How to Enable Automatic Discounts in Upsellity AI',
    category: 'get-started',
    summary: 'Upsellity uses Shopifys automatic discount system to power milestone rewards, free gifts, and bundled discounts.',
    readTime: '2 min read',
    lastUpdated: 'Updated 2 days ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity uses Shopify’s automatic discount system to power features such as:
        </p>

        <BulletList 
          themeColor="orange"
          items={[
            'Frequently Bought Together (FBT)',
            'Upsell & Cross-sell Offers',
            'Bundle Discounts',
            'Milestone Rewards',
            'Free Gift Promotions',
            'Cart-Based Offers'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          To make these features work correctly, Upsellity requires permission to create and manage automatic discounts inside your Shopify store.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Once enabled, Upsellity will automatically handle the discount logic for all supported features, so you do not need to manually create separate Shopify discounts for each offer or configuration.
        </p>

        <SectionHeader title="Why Is This Required?" themeColor="orange" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 my-3 text-left">
          {[
            'Apply bundle discounts automatically',
            'Offer milestone rewards',
            'Add free gifts',
            'Show discounted upsell offers',
            'Handle feature-specific promotions'
          ].map((req, idx) => (
            <div key={idx} className="p-3 bg-slate-50/60 border border-slate-150 rounded-xl flex gap-2.5 items-start">
              <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-700 font-semibold leading-normal">{req}</p>
            </div>
          ))}
        </div>

        <p className="text-xs md:text-sm text-slate-500 font-semibold leading-relaxed">
          Without enabling Upsellity Discounts, some offers may not function as expected.
        </p>

        <SectionHeader title="How to Enable Upsellity Discounts" themeColor="orange" />

        <StepList 
          themeColor="orange"
          steps={[
            'Go to: Upsellity → Dashboard',
            'Locate: Upsellity App Discount',
            'Click: Enable'
          ]}
        />

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Once enabled, Upsellity will automatically manage required discounts for your configured features.
        </p>

        <SectionHeader title="What Happens After Enabling?" themeColor="orange" />
        
        <div className="space-y-3 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left">
          {[
            'Discounts are automatically generated when needed',
            'Features like FBT and milestone rewards work correctly',
            'Discount logic is managed in the background',
            'You can continue configuring offers normally inside Upsellity'
          ].map((happens, idx) => (
            <div key={idx} className="flex gap-3 items-start">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full shrink-0 mt-1.5" />
              <p className="text-xs text-slate-700 font-semibold leading-relaxed">{happens}</p>
            </div>
          ))}
        </div>

        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-4">
          This creates a smoother setup experience and removes the need for manual discount creation.
        </p>

        <InfoBox type="warning" title="Important Note">
          Upsellity only creates discounts required for the features you configure inside the app. If you disable Upsellity App Discount, discount-based features may stop functioning properly.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'how-to-add-blocks-on-your-store',
    title: 'How to Add Upsellity AI Blocks to Your Store Theme',
    category: 'blocks',
    summary: 'Upsellity blocks allow you to display promotions, recommendations, and upsell offers directly on your storefront.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity blocks allow you to display promotions, recommendations, and upsell offers directly on your storefront.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Unlike the popup nudges, these blocks live natively inside your theme layout, providing a seamless shopping experience.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Blocks can be placed on:
        </p>

        <BulletList 
          themeColor="sky"
          items={[
            'Homepage sections',
            'Product pages',
            'Collection pages',
            'Cart pages',
            'Custom theme sections'
          ]}
        />

        <SectionHeader title="Steps" themeColor="sky" />

        <StepList 
          themeColor="sky"
          steps={[
            'Go to Shopify Admin → Online Store → Themes',
            'Click Customize',
            'Open the page template where you want to place the block (e.g., Default Product)',
            'Click + Add Block or + Add Section in the sidebar outline',
            'Go to the Apps tab or search for Upsellity',
            'Select the Upsellity block you want to add',
            'Drag to position and Click Save'
          ]}
        />

        <InfoBox type="warning" title="Important Notice">
          Blocks must first be configured inside the Upsellity app before they can display correctly on your store.
        </InfoBox>

        <div className="p-4 bg-sky-50/50 border border-sky-100 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 my-5 shadow-3xs">
          <div className="flex gap-3 items-center">
            <Layers className="w-5 h-5 text-sky-600 shrink-0" />
            <div>
              <p className="text-xs font-black text-slate-900 leading-none">Configure Blocks Inside App</p>
              <p className="text-[10px] text-slate-500 font-semibold mt-1">Configure offers, logic, and products before publishing</p>
            </div>
          </div>
          <button 
            onClick={() => {
              const dashboardEl = document.getElementById('help-centre-wrapper');
              if (dashboardEl) {
                dashboardEl.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-1 shrink-0 text-left"
          >
            <span>👉 Configure blocks here</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <SectionHeader title="Explore Specific Block Types" themeColor="sky" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Learn more about each dedicated block type:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            { title: '📢 How to Configure the Promotional Banner Block in Upsellity AI', id: 'promotional-banner-block' },
            { title: '📈 How to Configure the Milestone Block in Upsellity AI', id: 'milestone-block' },
            { title: '🎁 How to Configure the Gifting Block in Upsellity AI', id: 'gifting-block' },
            { title: '📦 How to Configure the Frequently Bought Together (FBT) Block in Upsellity AI', id: 'fbt-block' },
            { title: '⚡ How to Configure the Nudge Upsell Block in Upsellity AI', id: 'nudge-upsell-block' },
            { title: '🔌 How to Configure the Nudge Cross-sell Block in Upsellity AI', id: 'nudge-cross-sell-block' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => window.dispatchEvent(new CustomEvent('help-navigate', { detail: { articleId: item.id } }))}
              className="p-3 text-left bg-white border border-slate-200/80 hover:border-sky-400 rounded-xl text-xs font-bold text-slate-700 hover:text-sky-600 transition shadow-3xs cursor-pointer flex items-center justify-between"
            >
              <span>{item.title}</span>
              <ArrowRight className="w-3 h-3 text-slate-400" />
            </button>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'promotional-banner-block',
    title: 'How to Configure the Promotional Banner Block in Upsellity AI',
    category: 'blocks',
    summary: 'Promotional Banner Block lets you display promotional banners, announcements, or videos anywhere on your storefront using Shopify theme blocks.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Promotional Banner Block lets you display stunning promotional banners, announcement text, or video clips anywhere on your storefront using theme app blocks.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          It is highly customizable and can be styled to seamlessly fit your existing site branding.
        </p>

        <SectionHeader title="Best Use Cases" themeColor="sky" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">It is ideal for highlighting:</p>
        <BulletList 
          themeColor="sky"
          items={[
            'Active sales and discounts',
            'New product launches',
            'Seasonal holiday campaigns',
            'Brand overview videos',
            'Special collection promotions'
          ]}
        />

        <SectionHeader title="Steps to Setup" themeColor="sky" />
        <StepList 
          themeColor="sky"
          steps={[
            'Go to Shopify Admin → Online Store → Themes',
            'Click Customize on your theme',
            'Open the template where you want the banner (e.g., Homepage or Product page)',
            'Click + Add Block or + Add Section in the sidebar layout',
            'Select Apps → Upsellity Promotional Banner Block',
            'Adjust settings in the theme customizer panel (images, colors, overlay texts, button links)',
            'Click Save'
          ]}
        />

        <InfoBox type="tip" title="Pro Tip">
          You can pre-configure banners with specific scheduling criteria inside the Upsellity app dashboard, so they only appear during sales windows or specific campaign times.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'milestone-block',
    title: 'How to Configure the Milestone Block in Upsellity AI',
    category: 'blocks',
    summary: 'Milestone Block allows you to display a progress bar toward milestones (like free shipping or discounts) directly on product pages or homepages.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Milestone Block helps you display an elegant, interactive progress bar showing progress toward tier rewards directly on any storefront template.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This incentivizes visitors to add more items to their cart right from the start, significantly increasing Average Order Value (AOV).
        </p>

        <SectionHeader title="Best Use Cases" themeColor="sky" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Use Milestone Block to promote:</p>
        <BulletList 
          themeColor="sky"
          items={[
            'Free shipping targets',
            'Tiered discounts (e.g. Spend $50 save 10%)',
            'Free mystery gift eligibility',
            'Loyalty points milestone tiering'
          ]}
        />

        <SectionHeader title="Steps to Setup" themeColor="sky" />
        <StepList 
          themeColor="sky"
          steps={[
            'Go to Shopify Admin → Online Store → Themes',
            'Click Customize',
            'Navigate to the page where you want to embed the bar (highly recommended: Product detail pages)',
            'Click + Add Block in the product outline',
            'Select Apps → Upsellity Milestone Block',
            'Drag the block right above or below the buy buttons for maximum visibility',
            'Click Save'
          ]}
        />

        <InfoBox type="success" title="Automatic Sync">
          The milestone values, progress, and thresholds are fully synchronized with the configurations you establish inside your main Upsellity App Dashboard.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'gifting-block',
    title: 'How to Configure the Gifting Block in Upsellity AI',
    category: 'blocks',
    summary: 'Gifting Block lets you offer free gifts to customers when they buy specific products or hit target cart values, displayable directly on product pages.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Gifting Block highlights free gift campaigns and rewards directly on your store product details, giving users a clear purchase incentive.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Customers can view the qualification status and select their preferred gift item right on the product page.
        </p>

        <SectionHeader title="Best Use Cases" themeColor="sky" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Excellent for:</p>
        <BulletList 
          themeColor="sky"
          items={[
            'Promoting "Buy Product X, Get a Free Gift" campaigns',
            'Clearing slow-moving stock by giving them away as qualifying gifts',
            'Seasonal marketing promotions (e.g., Free accessory with purchase)'
          ]}
        />

        <SectionHeader title="Steps to Setup" themeColor="sky" />
        <StepList 
          themeColor="sky"
          steps={[
            'Go to Shopify Admin → Online Store → Themes',
            'Click Customize',
            'Open your default Product template',
            'In the product sidebar outline, click + Add Block',
            'Select Apps → Upsellity Gifting Block',
            'Adjust any margins or custom spacing to match your product layout',
            'Click Save'
          ]}
        />

        <InfoBox type="info" title="Configuration Reminder">
          Ensure you have created active gift rules inside Upsellity → Free Gifts beforehand, so the block knows exactly which gifts to offer and when!
        </InfoBox>
      </div>
    )
  },
  {
    id: 'fbt-block',
    title: 'How to Configure the Frequently Bought Together (FBT) Block in Upsellity AI',
    category: 'fbt',
    summary: 'Frequently Bought Together (FBT) Block lets you display recommended bundle products directly on your product pages with a single Add to Cart button.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Frequently Bought Together (FBT) Block is a high-impact storefront conversion module that displays related items bundled with the current product.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Customers can quickly check/uncheck checkboxes for secondary recommended items and purchase the entire bundle using a single "Add to Cart" button.
        </p>

        <SectionHeader title="Best Use Cases" themeColor="pink" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Utilize FBT Blocks to:</p>
        <BulletList 
          themeColor="pink"
          items={[
            'Create instant package deals (e.g. Phone + Charger + Case)',
            'Implement automatic bundle percentage savings',
            'Display AI-recommended complementary outfits on apparel pages'
          ]}
        />

        <SectionHeader title="Steps to Setup" themeColor="pink" />
        <StepList 
          themeColor="pink"
          steps={[
            'Go to Shopify Admin → Online Store → Themes',
            'Click Customize',
            'Open the Product page template',
            'In the sidebar, click + Add Block under the Product Information section',
            'Select Apps → Upsellity Frequently Bought Together',
            'Position the block underneath the main product buy details for best conversions',
            'Click Save'
          ]}
        />

        <InfoBox type="tip" title="Bundled Discounts">
          Enable automatic bundle discount codes inside the Upsellity app dashboard to motivate customers to accept the full bundle offer.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'add-nudge-upsell-cross-sell-shopify-theme',
    title: 'How to Add Nudge Upsell & Nudge Cross-sell Blocks to Your Shopify Theme',
    category: 'nudges',
    summary: 'After configuring your Nudge Upsell or Nudge Cross-sell block in Upsellity, learn how to add the block to your Shopify theme so it can appear on your storefront.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          After configuring your Nudge Upsell or Nudge Cross-sell block in Upsellity, you'll need to add the block to your Shopify theme so it can appear on your storefront.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          These blocks are typically added near the Add to Cart (ATC) button on the Product Display Page (PDP), where customers are most likely to interact with them.
        </p>

        <SectionHeader title="How to Add the Block" themeColor="amber" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Steps</p>
        <StepList 
          themeColor="amber"
          steps={[
            'Go to Shopify Admin → Online Store → Themes.',
            'Click Customize on your active theme.',
            'Open a Product Page (PDP).',
            'Navigate to the section containing the Add to Cart button.',
            'Click Add Block.',
            'Select: Upsellity → Nudge Upsell, or Upsellity → Nudge Cross-sell',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-3">
          Your Nudge block is now connected to your storefront.
        </p>

        <SectionHeader title="How It Works" themeColor="amber" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Once added, the Nudge will appear based on the trigger you've configured inside Upsellity.
        </p>
        <p className="text-xs md:text-sm text-slate-550 font-semibold mt-2">
          Depending on your settings, the popup can be displayed when a customer:
        </p>
        <BulletList 
          themeColor="amber"
          items={[
            'Clicks the Add to Cart button on a Product Page (PDP), or',
            'Clicks the Checkout button from the cart.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-2">
          The products and offers shown will follow the configuration and trigger rules you've set in the Upsellity app.
        </p>

        <InfoBox type="tip" title="Tip">
          For the best customer experience, place the Nudge block close to the Add to Cart button on your Product Page. This ensures the popup is triggered at the right moment, helping you increase Average Order Value (AOV) through timely upsell and cross-sell offers.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'nudge-upsell-block',
    title: 'How to Configure the Nudge Upsell Block in Upsellity AI',
    category: 'nudges',
    summary: 'The Nudge Upsell feature helps you recommend better or higher-value products at key purchase moments, encouraging customers to upgrade their purchase and increase your Average Order Value (AOV).',
    readTime: '4 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Nudge Upsell feature helps you recommend better or higher-value products at key purchase moments, encouraging customers to upgrade their purchase and increase your Average Order Value (AOV).
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can create multiple rules to show different upsell offers based on the product being viewed or the collection it belongs to.
        </p>

        <SectionHeader title="How to Configure Nudge Upsell" themeColor="amber" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Steps</p>
        <StepList 
          themeColor="amber"
          steps={[
            'Go to Upsellity → Nudge Upsell.',
            'Scroll down to the Rules section.',
            'Click Add Rule.',
            'Choose When to Show This Rule: For a Specific Product – Show the nudge only when a selected product is added to the cart; For Products in a Collection – Show the nudge for every product within a selected collection.',
            'Select the product or collection that will trigger the nudge.',
            'Choose the Trigger Point: Add to Cart, Buy It Now, or Checkout.',
            '(Optional) Enable Discount for this Nudge Rule and configure the discount type and value.',
            'Under Products to Show in Popup, select the products you want to recommend as upsell alternatives.',
            'Click Add Rule or Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-3">
          Your upsell rule is now configured.
        </p>

        <SectionHeader title="Customize the Nudge Popup" themeColor="amber" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          After creating your rule, you can further customize how the popup appears to your customers.
        </p>
        <p className="text-xs md:text-sm text-slate-550 font-semibold mt-2">
          You can modify:
        </p>
        <BulletList 
          themeColor="amber"
          items={[
            'Popup title and subtitle',
            'Button text',
            'Layout',
            'Theme preset',
            'Colors',
            'Animations',
            'Product display settings',
            'Variant selector',
            'Discount visibility',
            'Selection mode',
            'Other display preferences'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-3">
          Click Save after making your changes.
        </p>

        <SectionHeader title="When Will the Nudge Appear?" themeColor="amber" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mt-2">
          The popup will appear when the configured trigger conditions are met. For example:
        </p>
        <BulletList 
          themeColor="amber"
          items={[
            'A customer clicks Add to Cart on a specific product.',
            'A customer clicks Buy It Now.',
            'A customer clicks Checkout.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-3">
          Upsellity will then display the products you\'ve configured for that rule, along with any discount you\'ve applied.
        </p>

        <SectionHeader title="Best Use Cases" themeColor="amber" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mt-2">
          Nudge Upsell works best when you want to:
        </p>
        <BulletList 
          themeColor="amber"
          items={[
            'Upgrade customers to premium or higher-value products.',
            'Promote newer or better product variants.',
            'Increase Average Order Value (AOV).',
            'Offer exclusive upgrade discounts at high-intent moments.',
            'Create different upsell experiences for different products or collections.'
          ]}
        />

        <InfoBox type="success" title="Example">
          <p className="text-xs md:text-sm font-semibold text-slate-800">
            A customer adds a 128 GB Smartphone to their cart. You can configure a Nudge Upsell that appears on Add to Cart, recommending the 256 GB version with a 10% discount. This encourages customers to upgrade their purchase while providing additional value.
          </p>
        </InfoBox>

        <InfoBox type="tip" title="Tip">
          Create multiple rules for different products or collections to deliver personalized upsell offers across your store. The more relevant the recommendation, the higher the chances of increasing conversions and Average Order Value (AOV).
        </InfoBox>
      </div>
    )
  },
  {
    id: 'nudge-cross-sell-block',
    title: 'How to Configure the Nudge Cross-sell Block in Upsellity AI',
    category: 'nudges',
    summary: 'The Nudge Cross-sell feature helps you recommend complementary products at key purchase moments, encouraging customers to add additional items to their order and increase their Average Order Value (AOV).',
    readTime: '4 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Nudge Cross-sell feature helps you recommend complementary products at key purchase moments, encouraging customers to add additional items to their order and increase their Average Order Value (AOV).
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Unlike Upsell, which encourages customers to replace their selected product with a better alternative, Cross-sell allows customers to purchase the recommended products alongside their original selection.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can create multiple rules to display different cross-sell offers based on specific products, collections, or across your entire store.
        </p>

        <SectionHeader title="How to Configure Nudge Cross-sell" themeColor="amber" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Steps</p>
        <StepList 
          themeColor="amber"
          steps={[
            'Go to Upsellity → Nudge Cross-sell.',
            'Scroll down to the Rules section.',
            'Click Add Rule.',
            'Choose When to Show This Rule: For a Specific Product – Show the nudge only when a selected product is added to the cart; For Products in a Collection – Show the nudge for every product within a selected collection; For All Products – Show the same cross-sell recommendations regardless of which product the customer is purchasing.',
            'Select the product or collection (if applicable).',
            'Choose the Trigger Point: Add to Cart, Buy It Now, or Checkout.',
            '(Optional) Enable Discount for this Nudge Rule and configure the discount type and value.',
            'Under Products to Show in Popup, select the complementary products you want to recommend.',
            'Click Add Rule or Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-3">
          Your Cross-sell rule is now configured.
        </p>

        <SectionHeader title="Customize the Nudge Popup" themeColor="amber" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          After creating your rule, you can customize how the popup appears to your customers.
        </p>
        <p className="text-xs md:text-sm text-slate-550 font-semibold mt-2">
          You can modify:
        </p>
        <BulletList 
          themeColor="amber"
          items={[
            'Popup title and subtitle',
            'Button text',
            'Layout',
            'Theme preset',
            'Colors',
            'Animations',
            'Product display settings',
            'Variant selector',
            'Discount visibility',
            'Selection mode',
            'Other display preferences'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-3">
          Click Save after making your changes.
        </p>

        <SectionHeader title="When Will the Nudge Appear?" themeColor="amber" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mt-2">
          The popup will appear when the configured trigger conditions are met. For example:
        </p>
        <BulletList 
          themeColor="amber"
          items={[
            'A customer clicks Add to Cart.',
            'A customer clicks Buy It Now.',
            'A customer clicks Checkout.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-3">
          Upsellity will then display the complementary products you\'ve configured, allowing customers to add them to their purchase without replacing their original product.
        </p>

        <SectionHeader title="Best Use Cases" themeColor="amber" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mt-2">
          Nudge Cross-sell works best when you want to:
        </p>
        <BulletList 
          themeColor="amber"
          items={[
            'Recommend complementary or related products.',
            'Sell accessories alongside a main product.',
            'Increase Average Order Value (AOV).',
            'Promote bundles and add-ons.',
            'Display the same recommendations across your entire store using the For All Products rule.',
            'Create personalized cross-sell offers for specific products or collections.'
          ]}
        />

        <InfoBox type="success" title="Example">
          <p className="text-xs md:text-sm font-semibold text-slate-800">
            A customer adds a Smartphone to their cart. Instead of replacing the smartphone, the Cross-sell popup recommends: Phone Case, Tempered Glass, Fast Charger. The customer can add one or more of these products to their order, increasing the overall cart value.
          </p>
        </InfoBox>

        <InfoBox type="tip" title="Tip">
          Use For All Products when you want to promote the same accessories or offers across your entire store. For more targeted recommendations, create separate rules for specific products or collections to deliver more relevant cross-sell suggestions.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'enable-disable-nudge-upsell-cross-sell',
    title: 'How to Enable or Disable Nudge Upsell & Nudge Cross-sell',
    category: 'nudges',
    summary: 'You can enable or disable the Nudge Upsell and Nudge Cross-sell features at any time without deleting your configuration.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          You can enable or disable the Nudge Upsell and Nudge Cross-sell features at any time without deleting your configuration.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Disabling a feature temporarily hides it from your storefront while keeping all of your rules, products, and settings saved. You can re-enable it whenever you\'re ready.
        </p>

        <SectionHeader title="How to Enable or Disable the Feature" themeColor="amber" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">Steps</p>
        <StepList 
          themeColor="amber"
          steps={[
            'Go to Upsellity → Nudge Upsell or Upsellity → Nudge Cross-sell.',
            'At the top of the page, locate the Enable or Disable button.',
            'Click the button to change the feature\'s status.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-3">
          Your changes are applied immediately.
        </p>

        <SectionHeader title="What Happens When You Disable the Feature?" themeColor="amber" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mt-2">
          When a feature is disabled:
        </p>
        <BulletList 
          themeColor="amber"
          items={[
            'The Nudge popup will no longer appear on your storefront.',
            'All configured rules and settings remain saved.',
            'No products or configurations are deleted.',
            'You can enable the feature again at any time with a single click.'
          ]}
        />

        <InfoBox type="tip" title="Tip">
          If you want to temporarily pause your upsell or cross-sell campaigns without losing your configuration, simply disable the feature instead of deleting your rules. This allows you to quickly resume your campaigns whenever needed.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'enable-or-disable-store-blocks',
    title: 'How to Enable or Disable Upsellity AI Store Blocks',
    category: 'blocks',
    summary: 'Enable or disable any of your storefront app blocks at any time directly through the Shopify Theme Editor.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity gives you the flexibility to show or hide blocks on your storefront at any time through the standard Shopify theme editor interface.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This allows you to quickly change store layouts for seasonal promotions without losing configuration settings.
        </p>

        <SectionHeader title="Steps to Hide/Disable Blocks" themeColor="sky" />
        <StepList 
          themeColor="sky"
          steps={[
            'Go to Shopify Admin → Online Store → Themes',
            'Click Customize on your live theme editor',
            'Locate the Upsellity block in your sidebar outline',
            'Hover on the block item and click the Eye Icon to toggle visibility to hidden',
            'Alternatively, click the block and select Remove Block at the bottom of the settings side panel',
            'Click Save to apply live storefront changes'
          ]}
        />

        <InfoBox type="success" title="Note">
          Hiding or removing a theme block from the Shopify Editor simply prevents it from rendering on the storefront. All offer structures, bundle items, and rules remain securely saved inside the Upsellity app dashboard.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'setup-unlock-rewards-cart-milestones',
    title: 'How to Set Up Unlock Rewards in Cart Milestones',
    category: 'cart-drawer',
    summary: 'Unlock Rewards is a smart upsell recommendation feature inside Cart Milestones that helps customers reach the next reward faster.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Unlock Rewards is a smart upsell recommendation feature inside Cart Milestones that helps customers reach the next reward faster.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          When a customer is close to unlocking a milestone reward, Upsellity automatically recommends products around the remaining cart value needed to unlock it.
        </p>
        <InfoBox type="info" title="Example Scenario">
          If a customer is ₹120 away from unlocking a free gift or discount, Upsellity can recommend products priced around ₹120 or higher, helping customers quickly reach the milestone. This creates a smoother shopping experience while naturally increasing Average Order Value (AOV).
        </InfoBox>

        <SectionHeader title="How Unlock Rewards Works" themeColor="emerald" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          When customers click on the unlock rewards button, a product recommendation carousel appears directly inside the milestone section.
        </p>
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">These recommendations are selected based on:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Remaining amount needed to unlock the reward',
            'Product eligibility settings',
            'Selected collection or All Products on your store'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Customers can instantly add recommended items to their cart without leaving the cart drawer.
        </p>

        <SectionHeader title="How to Configure Unlock Rewards" themeColor="emerald" />
        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer → Cart Milestones',
            'Click Add Milestone or edit an existing milestone',
            'Scroll down to Product Recommendations (Upsell)',
            'Configure your desired eligibility source option'
          ]}
        />

        <SectionHeader title="Eligibility Source Options" themeColor="emerald" />
        <div className="space-y-4 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4">
          <div>
            <p className="text-xs font-black text-emerald-800 uppercase tracking-wider">📦 Collection</p>
            <p className="text-xs text-slate-550 font-semibold mt-1 leading-relaxed">
              Show recommendations only from a selected Shopify collection. Best for category-specific upsells, seasonal collections, or targeted product recommendations (e.g., Accessories, Skincare, Winter Collection).
            </p>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <p className="text-xs font-black text-emerald-800 uppercase tracking-wider">🌐 All Products</p>
            <p className="text-xs text-slate-550 font-semibold mt-1 leading-relaxed">
              Allow Upsellity to recommend products from your entire store catalog. Best for general upselling, stores with smaller catalogs, or broad product discovery. Products are typically shown based on the remaining milestone amount.
            </p>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <p className="text-xs font-black text-emerald-800 uppercase tracking-wider">❌ None</p>
            <p className="text-xs text-slate-550 font-semibold mt-1 leading-relaxed">
              Disables Unlock Reward recommendations for that milestone. Customers will still see milestone progress, but no suggested products will appear.
            </p>
          </div>
        </div>

        <SectionHeader title="Upsell Text Customization" themeColor="emerald" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can also customize the text shown inside the Unlock Reward section to match your store branding and campaign messaging:
        </p>
        <BulletList 
          themeColor="emerald"
          items={[
            'View All Link Text',
            'Unlock Button Text',
            'Recommendation header text (e.g., “Unlock Reward”, “Complete Your Bundle”, “Add More & Save”)'
          ]}
        />

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <BulletList 
          themeColor="emerald"
          items={[
            'Help customers reach free shipping faster',
            'Increase cart value naturally',
            'Promote lower-priced add-on products',
            'Reduce cart abandonment',
            'Improve milestone engagement',
            'Encourage impulse purchases'
          ]}
        />
      </div>
    )
  },
  {
    id: 'add-videos-cart-drawer',
    title: 'How to Add Videos in The Cart Drawer',
    category: 'cart-drawer',
    summary: 'Upsellity allows you to display videos directly inside the cart drawer using the Promotional Banner feature.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity allows you to display videos directly inside the cart drawer using the Promotional Banner feature.
        </p>
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">This is highly useful for:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Product promotions',
            'Brand videos',
            'Seasonal campaigns',
            'Launch announcements',
            'Limited-time offers',
            'Educational or demo videos'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Videos can be added as standalone slides or combined with image banners to create a rotating carousel experience inside the cart.
        </p>

        <SectionHeader title="Supported Video Sources" themeColor="emerald" />
        <BulletList 
          themeColor="emerald"
          items={[
            'YouTube links',
            'Vimeo links',
            'Direct MP4 video URLs',
            'Shopify Files URLs'
          ]}
        />

        <SectionHeader title="How to Configure Videos in Cart Promotional Banner" themeColor="emerald" />
        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Open Promotional Banner and click Configure',
            'Inside the Slides section, click Add Slide',
            'Paste your video URL into the Media URL field (YouTube, Vimeo, or direct/Shopify-hosted URL)',
            'Add Slide title, description, CTA button text, and CTA button URL (all optional)',
            'Click Add Slide and then Click Save'
          ]}
        />

        <SectionHeader title="How to Upload Videos to Shopify Files" themeColor="emerald" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          If you want to use your own hosted video:
        </p>
        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Shopify Admin → Content → Files',
            'Click Upload Files and upload your video',
            'Copy the generated file URL',
            'Paste the URL into the Media URL field inside Upsellity'
          ]}
        />

        <SectionHeader title="Create a Video Carousel" themeColor="emerald" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can add multiple video or image slides to create a rotating promotional carousel. The carousel supports multiple videos, image + video combinations, auto-rotation, navigation arrows, and dot indicators.
        </p>

        <SectionHeader title="Recommended Video Settings" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">For best performance:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Use short videos (5–15 seconds)',
            'Use MP4 format when possible',
            'Keep file sizes optimized',
            'Use 16:9 aspect ratio',
            'Avoid extremely large video files'
          ]}
        />
        <InfoBox type="success" title="Performance Advantage">
          Optimizing your files helps the cart load much faster and creates a smoother storefront shopping experience.
        </InfoBox>

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <BulletList 
          themeColor="emerald"
          items={[
            'Showcase product demos',
            'Announce upcoming launches',
            'Promote flash sales',
            'Highlight bundles or offers',
            'Build brand awareness',
            'Explain product benefits quickly'
          ]}
        />
      </div>
    )
  },
  {
    id: 'setup-dynamic-text-banner-cart',
    title: 'How Can I Set Up a Dynamic Text Banner on My Cart?',
    category: 'cart-drawer',
    summary: 'You can create dynamic promotional text banners inside your cart using the Free Shipping Message feature in Upsellity.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          You can create dynamic promotional text banners inside your cart using the Free Shipping Message feature in Upsellity.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Although the feature is commonly used for free shipping messages, it can also be fully customized to display: free gift offers, cart value promotions, seasonal announcements, limited-time offers, reward unlock messages, or important checkout notices.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          The message updates automatically based on the customer’s live cart value, creating a highly interactive and personalized cart experience.
        </p>

        <SectionHeader title="How to Configure a Dynamic Text Banner" themeColor="emerald" />
        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Open Free Shipping Message',
            'Set your Free Shipping Threshold (e.g., ₹2500)',
            'Configure your Before Threshold Message, After Threshold Message, and Achieved Message',
            'Customize background color, text color, border color, and icon/emoji if desired'
          ]}
        />

        <SectionHeader title="Dynamic Variables You Can Use" themeColor="emerald" />
        <div className="overflow-x-auto my-4 border border-slate-150 rounded-2xl text-left">
          <table className="min-w-full divide-y divide-slate-150 text-xs md:text-sm font-semibold">
            <thead className="bg-slate-50 font-black text-slate-500 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-4 py-3">Variable</th>
                <th className="px-4 py-3">What It Shows</th>
                <th className="px-4 py-3">Example Usage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 text-slate-700 bg-white">
              <tr>
                <td className="px-4 py-3 font-mono text-emerald-600 font-bold">{`{threshold}`}</td>
                <td className="px-4 py-3">Target cart threshold amount</td>
                <td className="px-4 py-3">"Surprise Gift on Orders Above {`{threshold}`}"</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-emerald-600 font-bold">{`{remaining}`}</td>
                <td className="px-4 py-3">Remaining amount needed to hit target</td>
                <td className="px-4 py-3 font-semibold text-slate-500">"{`{remaining}`} away from free gift!"</td>
              </tr>
            </tbody>
          </table>
        </div>

        <InfoBox type="tip" title="Automatic Sync">
          These variables update in real time as items are added or removed from the shopping cart.
        </InfoBox>

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <BulletList 
          themeColor="emerald"
          items={[
            'Promote free gifts',
            'Announce shipping rewards',
            'Push cart-value offers',
            'Highlight limited-time promotions',
            'Encourage higher spending',
            'Reduce cart abandonment'
          ]}
        />
      </div>
    )
  },
  {
    id: 'add-multiple-gift-levels-cart',
    title: 'How to Add Multiple Gift Levels in the Cart',
    category: 'cart-drawer',
    summary: 'Upsellity allows you to create multiple free gift offers for different cart values inside the cart drawer.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity allows you to create multiple free gift offers for different cart values inside the cart drawer. This means customers can unlock different gifts depending on how much they spend.
        </p>
        <InfoBox type="tip" title="Example Gift Structure">
          Spend ₹999 → Unlock Free Sample Product<br/>
          Spend ₹2500 → Unlock Premium Gift<br/>
          Spend ₹5000 → Unlock Exclusive VIP Gift Bundle
        </InfoBox>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This helps encourage customers to increase their cart value in order to unlock better rewards.
        </p>

        <SectionHeader title="Why Use Multiple Gift Levels?" themeColor="emerald" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Different cart values do not always deserve the same reward. By creating tiered gift offers, you can:
        </p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Encourage higher spending',
            'Create reward progression',
            'Promote premium products',
            'Improve customer engagement',
            'Increase Average Order Value (AOV)'
          ]}
        />

        <SectionHeader title="How to Configure Multiple Gift Levels" themeColor="emerald" />
        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer → Free Gifts',
            'Click Add Free Gift',
            'Configure your first gift offer (name, trigger, threshold spend, gift products)',
            'Click Add and Save',
            'Click Add Free Gift again to configure your second higher-threshold tier'
          ]}
        />

        <SectionHeader title="Trigger Types Available" themeColor="emerald" />
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">You can create gift levels using different conditions such as:</p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Minimum Spend (most popular)',
            'Minimum Quantity of products',
            'Specific Products added to cart',
            'Specific Collections selected'
          ]}
        />

        <SectionHeader title="Gift Selection Behavior" themeColor="emerald" />
        <div className="space-y-4 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4">
          <div>
            <p className="text-xs font-black text-emerald-800 uppercase tracking-wider">🎁 Single Gift Product</p>
            <p className="text-xs text-slate-550 font-semibold mt-1 leading-relaxed">
              If only one gift product is configured, it is automatically added to the customer's cart once the condition is met. No customer decision-making is needed.
            </p>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <p className="text-xs font-black text-emerald-800 uppercase tracking-wider">🗂️ Multiple Gift Products</p>
            <p className="text-xs text-slate-550 font-semibold mt-1 leading-relaxed">
              If multiple gift options are configured for a tier, customers can view and select their preferred gift choice directly from the interactive cart drawer panel.
            </p>
          </div>
        </div>

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <BulletList 
          themeColor="emerald"
          items={[
            'Reward bigger purchases',
            'Create tiered seasonal promotions',
            'Run festive campaigns',
            'Promote new premium items as trial gifts',
            'Increase cart value progressively',
            'Improve overall conversion rates'
          ]}
        />
      </div>
    )
  },
  {
    id: 'show-ai-recommendations-cart',
    title: 'How Can I Show AI-Based Product Recommendations Inside My Cart?',
    category: 'cart-drawer',
    summary: 'Upsellity allows you to display AI-based product recommendations directly inside the cart drawer to encourage additional purchases and increase Average Order Value (AOV).',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity allows you to display AI-based product recommendations directly inside the cart drawer to encourage additional purchases and increase Average Order Value (AOV).
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          These recommendations are automatically generated based on the products customers add to their cart, helping shoppers discover related or complementary items without manually configuring every product.
        </p>

        <SectionHeader title="Types of AI Recommendations Available" themeColor="emerald" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
          <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-3xs text-left">
            <p className="text-xs font-black uppercase text-emerald-600 tracking-wider">Related Products</p>
            <p className="text-xs text-slate-550 font-semibold mt-2 leading-relaxed">
              Shows products that are similar or related to the item added in the cart.<br/>
              <span className="font-mono text-[10px] text-slate-400">Example: Running Shoes → Sports Socks</span>
            </p>
          </div>
          <div className="p-4 bg-emerald-50/40 border border-emerald-100 rounded-2xl shadow-3xs text-left">
            <p className="text-xs font-black uppercase text-emerald-800 tracking-wider">Complementary Products</p>
            <p className="text-xs text-slate-550 font-semibold mt-2 leading-relaxed">
              Shows products that naturally pair well with the cart item.<br/>
              <span className="font-mono text-[10px] text-slate-400">Example: Phone → Charger → Protective Case</span>
            </p>
          </div>
        </div>

        <SectionHeader title="How to Configure AI-Based Recommendations" themeColor="emerald" />
        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer → Product Recommendations',
            'Open the Product Recommendations configuration',
            'In the Recommendation Type dropdown, select Related Products OR Complementary Products',
            'Configure section title, maximum products to show, layout style, and variant selector',
            'Click Save'
          ]}
        />

        <SectionHeader title="Manual vs AI Recommendations" themeColor="emerald" />
        <div className="space-y-4 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <div>
            <span className="font-black text-slate-800">Manual Selection: </span>
            <span className="text-slate-550 font-semibold">You manually choose exactly which products or collections to recommend.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">Related Products (AI): </span>
            <span className="text-slate-550 font-semibold">Upsellity automatically suggests similar styles or variants based on browser behavior.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">Complementary Products (AI): </span>
            <span className="text-slate-550 font-semibold">Upsellity automatically suggests accessories commonly bought together.</span>
          </div>
        </div>

        <SectionHeader title="Best Use Cases" themeColor="emerald" />
        <BulletList 
          themeColor="emerald"
          items={[
            'Increase cart value naturally',
            'Cross-sell accessories and add-ons',
            'Improve product discovery',
            'Surface relevant products automatically',
            'Reduce manual recommendation setup',
            'Encourage impulse purchases'
          ]}
        />
      </div>
    )
  },
  {
    id: 'use-milestone-gifting-without-cart-drawer',
    title: 'What If I Only Want to Use Milestone and Gifting Features Without Using the Upsellity Cart Drawer?',
    category: 'cart-drawer',
    summary: 'You can still use Upsellity’s Milestone and Gifting features even if you do not want to fully replace your existing cart with the Upsellity Cart Drawer.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          You can still use Upsellity’s Milestone and Gifting features even if you do not want to fully replace your existing cart with the Upsellity Cart Drawer.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Upsellity provides these features in three different ways:
        </p>
        <BulletList 
          themeColor="emerald"
          items={[
            'As part of the main Upsellity Cart Drawer',
            'As standalone Shopify Theme Blocks',
            'As embedded custom code snippets for older themes'
          ]}
        />

        <SectionHeader title="Option 1: Use Milestone & Gifting as Shopify Theme Blocks" themeColor="emerald" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          If your store uses a Shopify Online Store 2.0 theme that supports app blocks inside the cart, you can directly place Milestone and Gifting blocks into your existing cart.
        </p>
        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Milestone Block OR Gifting Block',
            'Configure the feature style and rewards as needed, then click Save',
            'Go to Shopify Admin → Online Store → Themes → Customize',
            'Open the page or drawer template where you want the block',
            'Click Add Block, select Upsellity → Milestone Block or Gifting Block, and Save changes'
          ]}
        />

        <InfoBox type="warning" title="Theme Support Note">
          Adding blocks directly inside your cart depends on whether your Shopify theme supports app blocks in the cart area. Some themes only support them on Product Pages or Homepage templates.
        </InfoBox>

        <SectionHeader title="Option 2: Place Milestone & Gifting on Other Pages" themeColor="emerald" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Even if your theme does not support app blocks inside the cart drawer, you can place them on other high-traffic storefront templates:
        </p>
        <BulletList 
          themeColor="emerald"
          items={[
            'Product Detail Pages (PDP) near the Buy buttons',
            'Homepage promotional rows',
            'Collection Pages to incentivize clicks',
            'Dedicated cart templates or shopping bag pages'
          ]}
        />

        <SectionHeader title="Option 3: Use Only Milestone & Gifting Inside Upsellity Cart Drawer" themeColor="emerald" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          If you want these features directly inside the cart experience but want a lightweight look, you can enable the Upsellity Cart Drawer and use ONLY the Milestone and Gifting features while keeping all other features disabled.
        </p>
        <StepList 
          themeColor="emerald"
          steps={[
            'Go to Upsellity → Cart Drawer',
            'Enable and configure: Cart Milestones & Free Gifts',
            'Keep all other upsell/banner/recommender features toggled to disabled',
            'Save changes. Your cart will now render as a clean, reward-focused drawer'
          ]}
        />
      </div>
    )
  },
  {
    id: 'how-nudges-increase-aov',
    title: 'How Do Upsell and Cross-Sell Nudges Help Increase Average Order Value (AOV)?',
    category: 'nudges',
    summary: 'Upsell and Cross-sell Nudges help increase Average Order Value (AOV) by showing customers relevant purchase suggestions at high buying-intent moments.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsell and Cross-sell Nudges help increase Average Order Value (AOV) by showing customers relevant purchase suggestions at the moment they are most likely to buy.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          These nudges appear when customers: click Add to Cart (ATC) or proceed to Checkout. These are considered high-intent buying moments, making them one of the best opportunities to increase cart value without disrupting the shopping experience.
        </p>

        <SectionHeader title="How Upsell Nudges Increase AOV" themeColor="amber" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Upsell nudges encourage customers to upgrade to a better, premium, or higher-value version of the product they are already interested in.
        </p>
        <InfoBox type="success" title="Example">
          A customer adds a 6GB RAM / 128GB Storage Mobile Phone to cart. A high-intent nudge suggests upgrading to the 8GB RAM / 256GB Storage version for just a slightly higher price with a special discount.
        </InfoBox>
        <p className="text-xs md:text-sm text-slate-550 font-semibold mb-2">This works especially well for:</p>
        <BulletList 
          themeColor="amber"
          items={[
            'Premium product variants',
            'Larger packs / Bulk volumes',
            'Newer / Advanced models',
            'Higher-margin products'
          ]}
        />

        <SectionHeader title="How Cross-Sell Nudges Increase AOV" themeColor="amber" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Cross-sell nudges recommend complementary or related products that go well with the item being purchased.
        </p>
        <BulletList 
          themeColor="amber"
          items={[
            'Phone → Tempered Glass Protective Cover',
            'Shoes → Sport Socks / Shoe Polish Cleaner',
            'Shampoo → Organic Conditioner'
          ]}
        />

        <SectionHeader title="Why These Nudges Work Well" themeColor="amber" />
        <BulletList 
          themeColor="amber"
          items={[
            'Appear at high buying-intent moments',
            'Show highly relevant automated recommendations',
            'Reduce product discovery friction',
            'Encourage impulse purchases with single-click additions'
          ]}
        />

        <InfoBox type="tip" title="Pro Tip">
          Use Upsell to improve individual product quality and value, and use Cross-sell to increase the total number of items in the cart basket size. Combining both strategies significantly improves conversion rates.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'not-sure-fbt-products',
    title: 'What If I’m Not Sure Which Products to Show in Frequently Bought Together (FBT)?',
    category: 'fbt',
    summary: 'If you are not sure which products should be bundled together, Upsellity provides an AI-powered recommendation mode that automatically creates Frequently Bought Together (FBT) bundles.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          If you are not sure which products should be bundled together, Upsellity provides an AI-powered recommendation mode that automatically creates Frequently Bought Together (FBT) bundles for you.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Instead of manually selecting products, Upsellity AI analyzes product relationships and recommends items that are commonly relevant or complementary to the main product.
        </p>

        <SectionHeader title="Benefits of AI Recommendation Mode" themeColor="pink" />
        <BulletList 
          themeColor="pink"
          items={[
            'Launch FBT quickly',
            'Reduce manual setup work',
            'Automatically generate dynamic recommendations',
            'Improve product discovery',
            'Increase Average Order Value (AOV)'
          ]}
        />

        <SectionHeader title="How AI-Based FBT Works" themeColor="pink" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          When AI Recommendation Mode is enabled:
        </p>
        <BulletList 
          themeColor="pink"
          items={[
            'Upsellity automatically suggests bundle products based on live store data',
            'Customers see relevant add-on items together with checkbox selections',
            'Bundle discounts are applied automatically based on your central setting panel'
          ]}
        />

        <SectionHeader title="How to Enable AI-Based FBT" themeColor="pink" />
        <StepList 
          themeColor="pink"
          steps={[
            'Go to Upsellity → Frequently Bought Together (FBT)',
            'Open the Product Selection section',
            'In Recommendation Type, select AI Only',
            'Choose your algorithm, discount type, and percentage/value',
            'Click Save'
          ]}
        />

        <SectionHeader title="Available Recommendation Modes" themeColor="emerald" />
        <div className="space-y-4 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <div>
            <span className="font-black text-slate-800">Manual Only: </span>
            <span className="text-slate-550 font-semibold">You manually select all associated bundle items for every product.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">AI Only: </span>
            <span className="text-slate-550 font-semibold">Upsellity automatically creates perfect matching bundles using AI algorithms.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">Hybrid (Manual + AI): </span>
            <span className="text-slate-550 font-semibold">Combines your selected custom bundles with automated backup suggestions.</span>
          </div>
        </div>

        <InfoBox type="tip" title="Pro Tip">
          If you already know some high-performing bundles, use Hybrid (Manual + AI). This allows you to keep your best manual bundles while letting AI fill in the blanks automatically!
        </InfoBox>
      </div>
    )
  },
  {
    id: 'change-shopify-theme-affects-configuration',
    title: 'What Happens If I Change My Shopify Theme? Will It Affect My Upsellity Configuration?',
    category: 'theme-integration',
    summary: 'Changing your Shopify theme does not delete or reset your Upsellity configurations, but you may need to re-enable the App Embed and re-add blocks.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          No! Changing your Shopify theme does not delete or reset your Upsellity configurations.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Your configured features, offers, rules, milestones, gifts, nudges, and cart settings remain safely stored inside the Upsellity secure cloud database.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          However, after changing themes, you will need to re-enable the App Embed (Bridge) and re-add Upsellity blocks inside the new theme layout since Shopify themes manage configurations separately.
        </p>

        <SectionHeader title="Re-Enable Upsellity Cart Drawer After Theme Change" themeColor="indigo" />
        <StepList 
          themeColor="indigo"
          steps={[
            'Go to Shopify Admin → Online Store → Themes',
            'Click Customize on your new theme',
            'Open App Embeds (top-left tab in customize sidebar)',
            'Enable the Upsellity App Embed / Bridge',
            'Click Save'
          ]}
        />

        <SectionHeader title="Re-Add Upsellity Blocks on the New Theme" themeColor="indigo" />
        <StepList 
          themeColor="indigo"
          steps={[
            'Go to Shopify Admin → Online Store → Themes → Customize',
            'Open the page where you want the block (e.g., Product page)',
            'Click + Add Block in your layout section',
            'Go to the Apps tab, select the Upsellity block you want to add (e.g., FBT, Milestones)',
            'Click Save to publish changes'
          ]}
        />

        <SectionHeader title="Recommended Placement for Blocks" themeColor="indigo" />
        <div className="space-y-4 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <div>
            <span className="font-black text-slate-800">Promotional Banner: </span>
            <span className="text-slate-550 font-semibold">Top or bottom of homepage, collection pages, or active product announcement rows.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">Frequently Bought Together: </span>
            <span className="text-slate-550 font-semibold">Product template page, positioned immediately beneath the primary ATC buy button.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">Milestones & Gifting: </span>
            <span className="text-slate-550 font-semibold">At the top of the shopping cart template, or directly on Product Detail Pages to incentivize cart build.</span>
          </div>
        </div>

        <InfoBox type="tip" title="Pro Tip">
          Before publishing a new theme live to your storefront, preview it first to verify that the App Embed is enabled and all blocks appear correctly to visitors.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'how-upsellity-helps-increase-revenue',
    title: 'How Can Upsellity Help Increase My Store’s Revenue?',
    category: 'grows-business',
    summary: 'Upsellity helps increase store revenue by encouraging customers to add more items to their cart before completing checkout.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity helps increase store revenue by encouraging customers to add more items to their cart before completing checkout.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          The app introduces smart upsell and cross-sell opportunities throughout the shopping journey using features such as:
        </p>

        <SectionHeader title="Key Revenue-Driving Features" themeColor="indigo" />
        <BulletList 
          themeColor="indigo"
          items={[
            'Upsell nudges to upgrade choices',
            'Cross-sell recommendations for complementary items',
            'Bundle offers to buy relevant products together',
            'Milestone rewards to encourage cart build',
            'Free gifts that incentivize higher spend',
            'Cart-based promotions and banners'
          ]}
        />

        <SectionHeader title="Key Purchase Moments" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          These features present relevant offers and product suggestions at key moments when customers are most likely to purchase more:
        </p>
        <StepList 
          themeColor="indigo"
          steps={[
            'When a customer adds an item to cart (active buying interest)',
            'When they are close to unlocking free shipping (strong motivation to add more)',
            'When they qualify for a free gift or milestone reward (progressive reward satisfaction)'
          ]}
        />

        <InfoBox type="success" title="Outcome">
          By reducing friction and highlighting valuable offers, Upsellity helps merchants guide shoppers toward higher-value purchases while improving the overall shopping experience.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'features-to-increase-aov',
    title: 'What Features in Upsellity Help Increase Average Order Value (AOV)?',
    category: 'grows-business',
    summary: 'Upsellity includes several built-in features designed specifically to increase Average Order Value (AOV) by encouraging customers to purchase additional products or unlock rewards.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity includes several built-in features designed specifically to increase Average Order Value (AOV) by encouraging customers to purchase additional products or unlock rewards.
        </p>

        <SectionHeader title="AOV Boosting Features" themeColor="indigo" />
        <div className="space-y-4 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <div>
            <span className="font-black text-slate-800">📦 Frequently Bought Together (FBT) bundles: </span>
            <span className="text-slate-550 font-semibold">Recommend products commonly purchased together to increase bundle purchases.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">⚡ Upsell and Cross-sell nudges: </span>
            <span className="text-slate-550 font-semibold">Suggest upgrades or complementary items during the shopping journey.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">🏆 Cart milestone rewards: </span>
            <span className="text-slate-550 font-semibold">Encourage customers to spend more to unlock discounts, gifts, or free shipping.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">🎁 Free gift offers: </span>
            <span className="text-slate-550 font-semibold">Reward customers when they reach specific cart conditions.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">🚚 Free shipping progress bar: </span>
            <span className="text-slate-550 font-semibold">Show customers how close they are to unlocking free shipping in real time.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">🌟 Product recommendations: </span>
            <span className="text-slate-550 font-semibold">Display relevant personalized products inside the cart drawer.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">🚩 Promotional banners and offers: </span>
            <span className="text-slate-550 font-semibold">Highlight limited-time promotions directly inside the active cart.</span>
          </div>
        </div>

        <InfoBox type="tip" title="Combining Features">
          By combining these features, merchants can create powerful visual incentives that naturally encourage larger purchases, increasing the overall value of each store order.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'how-to-choose-upsell-strategy',
    title: 'How Should I Choose the Right Upsell Strategy?',
    category: 'grows-business',
    summary: 'The right upsell strategy depends on what you want to offer, when you want to show it, and where it fits within the shopping journey.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The right upsell strategy depends on: what you want to offer customers, when you want to show the offer, and where it fits within the shopping journey. Different strategies work best for different store goals.
        </p>

        <SectionHeader title="Understanding the Strategies" themeColor="indigo" />
        <div className="space-y-4 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <div>
            <span className="font-black text-slate-800">📈 Upsell: </span>
            <span className="text-slate-550 font-semibold">Use upsells when you want customers to upgrade to a higher-value or premium version of the product they selected. (e.g., Basic product → Premium version)</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">🔗 Cross-sell: </span>
            <span className="text-slate-550 font-semibold">Use cross-sell offers to recommend complementary products or accessories that go well with the selected item. (e.g., Phone → Protective case or charger)</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">📦 Bundles / Frequently Bought Together (FBT): </span>
            <span className="text-slate-550 font-semibold">Bundles allow you to sell multiple related products together at a better value, encouraging customers to buy more items in a single purchase. (e.g., Shirt + Pants + Belt)</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-black text-slate-800">🏆 Milestones & Rewards: </span>
            <span className="text-slate-550 font-semibold">Milestones encourage customers to increase their cart value by unlocking rewards such as: discounts, free gifts, or free shipping. This creates an engaging, gamified shopping experience.</span>
          </div>
        </div>

        <InfoBox type="info" title="Choosing the Right Match">
          Choosing the right combination of these strategies helps merchants increase Average Order Value (AOV) while maintaining a smooth, helpful, and highly contextual shopping experience for customers.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'median-uplift-across-clients',
    title: 'What’s your median uplift across clients, not best case(20-40%)?',
    category: 'grows-business',
    summary: 'Learn about Upsellity’s real-world median Average Order Value (AOV) uplift across clients.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity delivers consistent performance across a wide variety of merchants.
        </p>
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <p className="text-slate-800 font-bold mb-1">~25% growth in AOV.</p>
          <p className="text-slate-550 font-semibold">
            While best-case scenarios can reach 20% to 40% growth depending on catalog breadth, the median uplift across our active client base is consistently around 25%.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'how-upsellity-ensures-aov-improvement',
    title: 'How exactly does Upsellity ensure AOV improvement? What’s the mechanism, not the features?',
    category: 'grows-business',
    summary: 'Understand the behavioral mechanism behind how Upsellity influences customer checkout decisions to lift AOV.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Instead of just displaying random options, Upsellity focuses on a highly strategic behavioral intervention mechanism.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Upsellity blocks intervene right when the user lands on the product display page, the exact moment they are making a binary decision: <span className="font-bold text-slate-850">Should I buy or not?</span>
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          At this critical stage, Upsellity steps in to influence that decision by presenting:
        </p>
        <BulletList 
          themeColor="indigo"
          items={[
            'Tailored context-aware discounts',
            'Curated combinations and matching combos',
            'Bundled upsell offers'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          These are designed to highlight higher-value products and make the purchase feel more compelling, ultimately nudging the user toward buying - and buying more.
        </p>
      </div>
    )
  },
  {
    id: 'impact-on-conversion-rate',
    title: 'What’s the impact on conversion rate? I don’t want higher AOV if my checkout drop-offs increase.',
    category: 'grows-business',
    summary: 'Learn why Upsellity drives higher Average Order Value (AOV) while also boosting checkout conversion rates by 10-15%.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          We understand that a higher AOV is counterproductive if your checkout drop-offs increase. That is why Upsellity is built to optimize both.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          The Upsellity cart drawer along with its interactive nudges and bundles, is designed to actively engage users through a highly personalized and gamified experience. This makes the recommendations feel relevant and engaging rather than intrusive.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Because these interactions are tailored to the user and seamlessly integrated into the shopping flow, they tend to convert faster than standard, static experiences.
        </p>
        <InfoBox type="success" title="Conversion Lift">
          As a result, merchants can typically expect a <span className="font-bold">10–15% uplift in conversion rates</span>.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'incremental-lift-vs-pulling-forward',
    title: 'How much of that lift is truly incremental vs just pulling forward purchases?',
    category: 'grows-business',
    summary: 'Discover how much of Upsellity’s Average Order Value (AOV) and conversion lift is genuinely incremental revenue.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity is designed to generate genuine, net-new purchase value rather than just shifting the timing of future demand.
        </p>
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <p className="text-slate-800 font-bold mb-1">10-15% lift</p>
          <p className="text-slate-550 font-semibold">
            By matching shoppers with immediate, relevant complementary items and unlockable cart milestone gifts, Upsellity converts latent purchasing power on-the-spot, leading to a true 10-15% increase in lifetime incremental revenue.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'what-makes-upsellity-better-than-competitors',
    title: 'If competitors already offer bundles, cart upsells, and recommendations, what’s meaningfully better in Upsellity?',
    category: 'grows-business',
    summary: 'See how Upsellity goes beyond static upsell and bundle tools by unifying personalization, experimentation, and rollouts.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Yes - while many competitors offer upsells and bundles, most of them are fundamentally static. They operate on a “one rule fits all” approach, where the same logic is applied across all users, regardless of context or intent.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Some tools go a step further by offering A/B testing, segment-based targeting, or custom rollouts - but these capabilities are usually fragmented. Very few platforms bring all three together into a single, unified system.
        </p>

        <SectionHeader title="The Upsellity Advantage" themeColor="indigo" />
        <BulletList 
          themeColor="indigo"
          items={[
            'Unified platform: Upsellity combines dynamic personalization, experimentation, and targeted rollouts in one place allowing merchants to continuously optimize what each user sees, instead of relying on fixed rules.',
            'Exceptional ROI: This comprehensive suite comes at roughly one-fourth of the typical monthly competitor cost, making it significantly more efficient from a return-on-investment standpoint.',
            'Sleek and Premium UI: The advanced, sleek, and clean UI enhances the overall shopping experience. It makes interactions feel premium and intuitive, which builds trust and naturally contributes to higher conversion rates.'
          ]}
        />
      </div>
    )
  },
  {
    id: 'how-upsellity-improves-arpu-over-time',
    title: 'How does this go beyond AOV and actually improve ARPU over time?',
    category: 'grows-business',
    summary: 'Learn how segment-targeted PDP offers and cohort-level optimization increase Average Revenue Per User (ARPU) and margins.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity is designed to go beyond single-purchase value and sustainably lift Average Revenue Per User (ARPU) over time.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          With a segment-targeted approach at the PDP level, you can configure discounts, bundles, and offers at an individual user level rather than applying a one-size-fits-all rule.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Over time, as more data is collected and analyzed, these offers can be further optimized at a user cohort level allowing you to fine-tune discounting strategies, improve conversion efficiency, and ultimately increase margins while still driving higher AOV.
        </p>
      </div>
    )
  },
  {
    id: 'which-categories-does-upsellity-work-for',
    title: 'Which categories does this actually work for? Where has it not worked?',
    category: 'grows-business',
    summary: 'Discover which product catalogs and categories are the strongest fit for Upsellity’s bundling and cross-sell features.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Any category with a decent breadth of products and multiple subcategories (or a decent number of products and categories) tends to perform exceptionally well with Upsellity.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This is because more products mean more opportunities for:
        </p>
        <BulletList 
          themeColor="indigo"
          items={[
            'Relevant cross-sells',
            'Logical bundles',
            'Meaningful upgrades'
          ]}
        />

        <SectionHeader title="Top Performing Categories" themeColor="indigo" />
        <div className="space-y-3 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <div>
            <span className="font-bold text-slate-800">👕 Fashion & apparel:</span>
            <span className="text-slate-550 font-semibold"> Promotes size/style variants, complete-the-look combos, and custom styling.</span>
          </div>
          <div>
            <span className="font-bold text-slate-800">💄 Beauty & personal care:</span>
            <span className="text-slate-550 font-semibold"> Ideal for routine curation, step-by-step regimens, and accessory add-ons.</span>
          </div>
          <div>
            <span className="font-bold text-slate-800">🔌 Electronics & accessories:</span>
            <span className="text-slate-550 font-semibold"> Drives compatibility-based upsells (e.g., chargers, cases, utility add-ons).</span>
          </div>
          <div>
            <span className="font-bold text-slate-800">🍳 Home & kitchen:</span>
            <span className="text-slate-550 font-semibold"> Promotes matching sets, bundled items, and utility attachments.</span>
          </div>
        </div>

        <InfoBox type="info" title="General Rule of Thumb">
          In general, if a catalog allows for natural product relationships or combinations, it’s a strong fit, since that’s what drives higher AOV and better conversion.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'load-time-impact-on-cart-checkout',
    title: 'What’s the load time impact on cart/checkout? Any latency hit kills conversion.',
    category: 'grows-business',
    summary: 'Understand how Upsellity ensures minimal load time impact and zero checkout latency to protect your conversion funnel.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Protecting your storefront performance is critical, as any latency hit kills conversion.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Under the Shopify norms, latency is largely independent of Upsellity and is primarily influenced by the store’s theme and overall frontend implementation.
        </p>
        <InfoBox type="success" title="Lightweight & Asynchronous">
          Upsellity’s modern script design operates lightweightly and asynchronously to ensure that your checkout and cart loading times are unaffected.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'why-replace-existing-apps-with-upsellity',
    title: 'If I already use 2–3 apps for this, why should I replace my stack with you?',
    category: 'grows-business',
    summary: 'Learn why consolidating your app stack into Upsellity saves money, improves performance, and unifies your customer experience.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          We offer a consolidated solution that brings together the capabilities of multiple cart, upsell and bundling apps into one platform, without any surge pricing or added costs as you scale.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          In fact, merchants typically pay up to 3×-5× more when using separate tools, while Upsellity delivers the same (and more) at nearly one-third of the cost.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Beyond pricing, the combination of a sleek, intuitive UI, advanced segment-level targeting, and a seamless user experience sets it apart - creating a smoother journey for shoppers and stronger conversion outcomes for merchants.
        </p>
      </div>
    )
  },
  {
    id: 'implementation-time-and-measurable-results',
    title: 'How long to implement, and how soon do I see measurable results?',
    category: 'grows-business',
    summary: 'Find out how fast you can set up Upsellity and when you can expect to see measurable lifts in AOV and revenue.',
    readTime: '2 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Setting up and launching Upsellity is quick and seamless.
        </p>
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm space-y-3 text-slate-700">
          <div>
            <span className="font-bold text-slate-900">⏱️ Implementation:</span>
            <span className="text-slate-550 font-semibold"> Implementation takes less than 5 minutes, with no complex setup or code edits required.</span>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-bold text-slate-900">📈 Measurable Results:</span>
            <span className="text-slate-550 font-semibold"> Once the features go live, results are visible almost immediately allowing you to start optimizing the experience, conversions and revenue growth.</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'data-needed-for-personalization',
    title: 'What kind of data do you need for personalization to actually work?',
    category: 'grows-business',
    summary: 'Learn how Upsellity leverages Shopify Customer Segments to target personalized offers without complex integration requirements.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity works on top of the customer segments available within Shopify. The platform is designed in a way that if a merchant can create a segment inside the Shopify dashboard, we can target it within Upsellity.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Since Shopify supports virtually unlimited segment combinations, merchants can personalize offers based on a wide range of customer behaviors and attributes - such as:
        </p>
        <BulletList 
          themeColor="indigo"
          items={[
            'Purchase history and past order count',
            'Order values and lifetime customer spend',
            'Product affinity and selected collection tags',
            'Geography, city, state, or country',
            'Returning vs. new user statuses',
            'Active email subscribers and campaign audiences'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          In short, Upsellity doesn’t restrict segmentation logic, it extends and activates the segmentation capabilities already available within Shopify.
        </p>
      </div>
    )
  },
  {
    id: 'real-case-studies-to-verify',
    title: 'Do you have real case studies I can verify & not just claims?',
    category: 'grows-business',
    summary: 'Get information on active clients, early feedback, and when detailed case studies will be published.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          We believe in transparent, verifiable results for all of our partner merchants.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          We’re still a relatively new platform and are actively working with early clients who have deployed the product to build detailed, measurable case studies. That said, the initial response across brands using Upsellity has been consistently positive so far, particularly in terms of:
        </p>
        <BulletList 
          themeColor="indigo"
          items={[
            'Improved customer engagement',
            'Higher cart interaction rates',
            'Better conversion flow performance',
            'Increase in AOV and upsell acceptance'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          As more brands scale with the platform, we’re also working on publishing more detailed case studies.
        </p>
      </div>
    )
  },
  {
    id: 'what-are-versions-rollouts',
    title: 'What Are Versions & Rollout Features in Upsellity AI?',
    category: 'versions-rollouts',
    summary: 'Upsellity AI includes powerful Versioning and Rollout features that allow merchants to create multiple shopping experiences and show them to different groups of customers.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity AI includes powerful Versioning and Rollout features that allow merchants to create multiple shopping experiences and show them to different groups of customers.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          These features help you personalize offers, test strategies, and optimize conversions without affecting all visitors at once.
        </p>

        <SectionHeader title="What Are Versions?" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          Versions allow you to create multiple variations of Upsellity features with different configurations such as:
        </p>
        <BulletList 
          themeColor="indigo"
          items={[
            'Custom designs and theme layouts',
            'Tailored discounts or percentage price drops',
            'Unique milestone tier triggers and rewards',
            'Custom product recommendations inside the cart',
            'Different milestone reward strategies',
            'Custom promotional and banner offers'
          ]}
        />

        <SectionHeader title="Example Use Cases" themeColor="indigo" />
        <BulletList 
          themeColor="indigo"
          items={[
            'One cart version optimized specifically for new visitors',
            'A returning customer version showing loyalty perks',
            'A festive or seasonal campaign offer version',
            'A premium upsell tier for high-intent shoppers',
            'Varying discount configurations for extensive performance testing'
          ]}
        />

        <InfoBox type="success" title="Audience Alignment">
          By leveraging versions, you can perfectly deliver the right message, pricing model, and overall shopping experience to the right audience at the right time.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'how-do-customers-see-versions',
    title: 'How Can I Show Different Versions to Different Customers?',
    category: 'versions-rollouts',
    summary: 'Learn how the Rollout feature controls which customers see which version of your cart or offers using percentage splits or Shopify Customer Segments.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Rollout controls which customers see which version. This is where the core targeting rules of Upsellity come together.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Upsellity currently supports 2 distinct rollout methods:
        </p>

        <SectionHeader title="1. Percentage-Based Rollout (A/B Testing)" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Percentage rollout allows you to show a version to a selected percentage of your store visitors.
        </p>
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-3 text-xs md:text-sm text-slate-700 space-y-2">
          <p className="font-bold"><span className="text-slate-900">Example Split:</span> Version A → 50% | Version B → 50%</p>
          <p className="text-slate-550 font-semibold">
            If 100 visitors come to your store, 50 will see Version A and 50 will see Version B. This is perfect for A/B testing layouts, comparing discount ranges, or testing upsell strategies safely.
          </p>
        </div>
        <InfoBox type="info" title="Deterministic Hashing">
          Upsellity uses deterministic hashing technology to ensure returning visitors consistently see the same assigned version they were originally designated.
        </InfoBox>

        <SectionHeader title="2. Customer Segment Targeting" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Segment targeting allows you to show specific versions to specific customer groups using Shopify Customer Segments.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          This includes targeting categories such as:
        </p>
        <BulletList 
          themeColor="indigo"
          items={[
            'High-tier VIP customers',
            'Returning shoppers with past purchases',
            'Customers in specific geo-locations (e.g., Delhi)',
            'Shoppers with high average spend histories',
            'Email list subscribers',
            'Visitors with abandoned checkouts'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You can create any target customer segment inside Shopify and then assign custom Upsellity versions specifically to that audience.
        </p>
      </div>
    )
  },
  {
    id: 'combine-versions-rollouts',
    title: 'Can I Combine Multiple Versions with Rollouts?',
    category: 'versions-rollouts',
    summary: 'Yes. You can combine multiple versions with different rollout strategies to create advanced targeting setups.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Yes. You can combine multiple versions with different rollout strategies to create advanced targeting setups.
        </p>

        <SectionHeader title="Advanced Combo Scenarios" themeColor="indigo" />
        <BulletList 
          themeColor="indigo"
          items={[
            'Show one personalized cart design only to VIP customers',
            'Show a streamlined, lightweight cart version to new, first-time users',
            'Run a 20% rollout test for a brand-new milestone reward offer',
            'Test varying FBT discounts on separate designated audiences simultaneously'
          ]}
        />

        <InfoBox type="tip" title="Experiment and Optimize">
          This hybrid approach gives you complete control and maximum flexibility to experiment, evaluate, and optimize your store performance over time.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'why-use-versions-rollout',
    title: 'Why Use Versions & Rollout?',
    category: 'versions-rollouts',
    summary: 'Discover how versions and rollout strategies help merchants increase conversions, improve AOV, and safely test marketing campaigns.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Instead of showing the same experience to every customer, Upsellity allows you to intelligently customize the shopping journey for different audiences.
        </p>

        <SectionHeader title="Key Benefits" themeColor="indigo" />
        <BulletList 
          themeColor="indigo"
          items={[
            'Increase overall store conversions',
            'Improve Average Order Value (AOV) via targeted incentives',
            'Deliver highly personalized customer experiences',
            'Safely test and evaluate brand new milestone offers',
            'Run parallel A/B tests on layouts',
            'Gradually launch seasonal promotional campaigns',
            'Minimize business risk when deploying major visual updates'
          ]}
        />

        <InfoBox type="success" title="Maximize Results">
          By tailoring the customer experience to specific segments, merchants can optimize conversion paths and ensure every user sees the most relevant offers.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'different-carts-different-segments',
    title: 'Can I Show Different Carts to Different Customer Segments?',
    category: 'versions-rollouts',
    summary: 'Yes. Upsellity allows you to create multiple cart versions and show them to different groups of customers using rollout targeting.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Yes. Upsellity allows you to create multiple cart versions and show them to different groups of customers using rollout targeting.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This makes it possible to test different cart layouts, promotional offers, and upsell strategies without affecting all visitors at the same time. By controlling which customers see each version, merchants can safely experiment and identify which cart experience performs best.
        </p>

        <SectionHeader title="Creating Multiple Cart Versions" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          Each version can contain different configurations such as milestone rewards, free gifts, product recommendations, or promotional banners. Follow these steps to set up:
        </p>
        <StepList 
          themeColor="indigo"
          steps={[
            'Go to Upsellity → Cart Drawer in your dashboard.',
            'Click on "Version" in the top bar.',
            'Click the "Create New Version" button.',
            'Enter the Name, Description, and a Unique ID for the version.',
            'Click Save to instantiate your new cart layout.'
          ]}
        />

        <SectionHeader title="Configuring Rollout Targeting" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          Once your versions are configured, assign who sees them:
        </p>
        <StepList 
          themeColor="indigo"
          steps={[
            'Go to Upsellity → Cart Drawer.',
            'Click on "Configure Rollout".',
            'For each version, choose your preferred targeting mode (Percentage-based or Customer Segment).',
            'Set the rollout percentages or choose your designated customer segments.',
            'Click Save Changes to apply.'
          ]}
        />

        <InfoBox type="tip" title="Best Segments to Test">
          Try testing custom carts for "VIP Customers" showing higher tier rewards versus "New Visitors" showing basic, clear milestones.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'ab-testing-work-upsellity',
    title: 'How Does A/B Testing Work in Upsellity AI?',
    category: 'versions-rollouts',
    summary: 'Learn how to run A/B tests inside Upsellity using built-in versioning and rollout tools to find what increases average order value best.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity includes built-in versioning and rollout tools that allow merchants to run A/B tests on their cart experience and upsell strategies.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Instead of showing the same cart setup to all visitors, you can create multiple cart versions and test them with different audiences.
        </p>

        <SectionHeader title="What elements can you A/B test?" themeColor="indigo" />
        <BulletList 
          themeColor="indigo"
          items={[
            'Varying milestone reward thresholds (e.g., $50 vs $75 free shipping)',
            'Different free gift product rewards and incentive items',
            'Different overall cart drawer designs and promotional banner layouts',
            'Product recommendation feeds (Frequently Bought Together vs. Smart AI Recs)'
          ]}
        />

        <InfoBox type="success" title="Metric Tracking">
          By allocating traffic splits (e.g. 50/50), you can directly compare conversion rates, Average Order Value (AOV), and customer engagement to crown the highest-performing cart setup.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'controlled-rollout-why-use',
    title: 'What is Controlled Rollout and Why Should I Use It?',
    category: 'versions-rollouts',
    summary: 'Controlled rollout allows you to gradually release new cart features or layout designs to a small percentage of visitors to mitigate risk.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Controlled rollout allows you to gradually release new cart features, offers, or layouts to a percentage of your store visitors.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Instead of launching changes to your entire audience at once, you can start by exposing them to a smaller portion of traffic first.
        </p>

        <SectionHeader title="Gradual Launch Example" themeColor="indigo" />
        <StepList 
          themeColor="indigo"
          steps={[
            'Show a new milestone promotion to 10% of visitors first.',
            'Evaluate conversion logs, order rates, and customer feedback.',
            'Gradually increase rollout exposure (e.g., 25%, 50%, then 100%) if performance matches or exceeds expectations.'
          ]}
        />

        <InfoBox type="warning" title="Risk Mitigation">
          This gradual approach lets you catch unexpected issues, monitor load performance, and ensure your checkout remains absolutely stable during high-traffic sales.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'show-different-offers-by-location',
    title: 'How Do I Show Different Offers to Customers From Delhi or Any Specific Location?',
    category: 'versions-rollouts',
    summary: 'Upsellity allows you to target specific customer groups based on location, VIP status, purchase behavior, or any Shopify Segment using versions and rollouts.',
    readTime: '4 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity allows you to show different carts, offers, upsells, bundles, milestones, or promotions to specific customer groups using Upsellity Versions and Roll-Out Features.
        </p>

        <SectionHeader title="Step 1: Create a Customer Segment in Shopify" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          Upsellity uses Shopify Customer Segments for targeting. First, instantiate your audience in Shopify:
        </p>
        <StepList 
          themeColor="indigo"
          steps={[
            'Go to Shopify Admin → Customers → Segments.',
            'Click Segments and create a new segment (e.g., City is Delhi, Customer tags include VIP, etc.).',
            'Save your segment with a clear name, such as "People From Delhi".'
          ]}
        />

        <SectionHeader title="Step 2: Create a New Version in Upsellity" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          Now create the version that will contain the localized or personalized offer:
        </p>
        <StepList 
          themeColor="indigo"
          steps={[
            'Go to Upsellity → Cart Drawer.',
            'Click "Version" and click "Create New Version".',
            'Set your Version Key, Name, and Description.',
            'Configure the unique features, banners, gifts, or milestone offers for this location version.'
          ]}
        />

        <SectionHeader title="Step 3: Target the Segment Using Rollout" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          Last, assign this version to your specific Shopify segment:
        </p>
        <StepList 
          themeColor="indigo"
          steps={[
            'Open the "Configure Rollout" dashboard in Upsellity.',
            'Select your new location-specific version.',
            'Choose "Customer Segment Targeting" as the mode.',
            'In the segment dropdown, select "People From Delhi" (or your created segment).',
            'Click Save Changes to deploy.'
          ]}
        />

        <InfoBox type="success" title="Targeting Possibilities">
          This mechanism works for any Shopify Segment filter including city, state, country, purchase history, order count, VIP tags, email subscription status, and more!
        </InfoBox>
      </div>
    )
  },
  {
    id: 'how-to-create-new-version',
    title: 'How to Create a New Version for Any Upsellity AI Feature',
    category: 'versions-rollouts',
    summary: 'Upsellity allows you to create multiple versions of almost every feature to test different offers, layouts, discounts, and strategies.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Upsellity allows you to create multiple versions of almost every feature, making it easy to test different offers, layouts, discounts, and strategies without affecting your existing configuration.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Each version works independently, allowing you to personalize experiences for different customer segments or use them for A/B testing through Rollout.
        </p>

        <SectionHeader title="How to Create a New Version" themeColor="indigo" />
        <StepList 
          themeColor="indigo"
          steps={[
            'Go to the Upsellity feature for which you want to create a new version.',
            'Click the Version dropdown at the top of the page.',
            'Click Create New Version.',
            'Enter: Version Name, Description (optional), and Version Key / Unique ID.',
            'Click Create.',
            'Configure the new version with the products, offers, discounts, or settings you want.',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Your new version is now created and can be managed independently from your existing version.
        </p>

        <SectionHeader title="What Can You Create Versions Of?" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          You can create versions for most Upsellity features, including:
        </p>
        <BulletList 
          themeColor="indigo"
          items={[
            'Cart Drawer',
            'Promotional Banner',
            'Frequently Bought Together (FBT)',
            'Nudge Upsell',
            'Nudge Cross-sell',
            'Nudge Intent',
            'Milestone',
            'Gifting',
            'Product Recommendations'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Each version can have its own configuration, products, discounts, styling, and targeting rules.
        </p>

        <SectionHeader title="Why Create Multiple Versions?" themeColor="indigo" />
        <BulletList 
          themeColor="indigo"
          items={[
            'Test different offers and discounts',
            'Experiment with different layouts',
            'Personalize experiences for different customer segments',
            'Run seasonal or campaign-specific promotions',
            'Perform A/B testing using Rollout',
            'Keep your existing configuration while trying new ideas'
          ]}
        />

        <SectionHeader title="Example Use Case" themeColor="indigo" />
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm space-y-2">
          <p className="text-slate-800 font-bold mb-1">You can create:</p>
          <p className="text-slate-550 font-semibold">• <span className="text-slate-800 font-bold">Version A</span> – 10% discount with Free Gift</p>
          <p className="text-slate-550 font-semibold">• <span className="text-slate-800 font-bold">Version B</span> – 15% bundle discount</p>
          <p className="text-slate-550 font-semibold">• <span className="text-slate-800 font-bold">Version C</span> – Premium product recommendations</p>
          <p className="text-slate-550 font-semibold mt-2">
            Using Rollout, you can decide which customers see each version and compare their performance.
          </p>
        </div>

        <InfoBox type="tip" title="Pro Tip">
          Creating a new version does not replace your existing configuration. It creates a completely separate setup that can be edited, tested, and rolled out independently, giving you full flexibility to experiment without affecting your live experience.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'how-to-roll-out-versions',
    title: 'How to Roll Out Different Versions to Your Customers',
    category: 'versions-rollouts',
    summary: 'Configure Percentage Rollouts or Customer Segments to decide which customers see which configured Upsellity feature version.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          Once you've created multiple versions of an Upsellity feature, you can decide who sees each version using the Rollout feature.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Rollout allows you to display different versions based on either a percentage of visitors or Shopify Customer Segments. This makes it easy to run A/B tests, personalize offers, or gradually launch new campaigns.
        </p>

        <SectionHeader title="How to Configure Rollout" themeColor="indigo" />
        <StepList 
          themeColor="indigo"
          steps={[
            'Go to the Upsellity feature you want to configure.',
            'Click Configure Rollout.',
            'Select the version you want to configure.',
            'Choose a rollout method: Percentage Rollout or Customer Segment.',
            'Configure the rollout settings.',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Your selected version will now be shown to the audience you've configured.
        </p>

        <SectionHeader title="Option 1: Percentage Rollout" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Percentage Rollout allows you to show different versions to a selected percentage of your store visitors.
        </p>
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm space-y-2">
          <p className="text-slate-800 font-bold mb-1">Example Configuration:</p>
          <p className="text-slate-550 font-semibold">• <span className="text-slate-800 font-bold">Version A</span> → 70%</p>
          <p className="text-slate-550 font-semibold">• <span className="text-slate-800 font-bold">Version B</span> → 30%</p>
          <p className="text-slate-550 font-semibold mt-2">
            If 100 customers visit your store, around 70 customers will see Version A and around 30 customers will see Version B.
          </p>
        </div>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This is ideal for A/B testing different offers, layouts, or discounts before rolling them out to all customers.
        </p>

        <SectionHeader title="Option 2: Customer Segment Rollout" themeColor="indigo" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          Customer Segment Rollout allows you to show a version only to specific Shopify Customer Segments.
        </p>
        <StepList 
          themeColor="indigo"
          steps={[
            'Select Customer Segment.',
            'Choose the Shopify Customer Segment you want to target.',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Only customers belonging to that segment will see the selected version. For example, you can target:
        </p>
        <BulletList 
          themeColor="indigo"
          items={[
            'VIP Customers',
            'Returning Customers',
            'Customers from a specific location',
            'First-time buyers',
            'High-value customers',
            'Any custom Shopify segment'
          ]}
        />

        <SectionHeader title="Why Use Rollout?" themeColor="indigo" />
        <BulletList 
          themeColor="indigo"
          items={[
            'Run A/B tests',
            'Personalize customer experiences',
            'Test new offers safely',
            'Launch seasonal campaigns',
            'Show different discounts to different audiences',
            'Optimize conversion rates and Average Order Value (AOV)'
          ]}
        />

        <SectionHeader title="Example Use Case" themeColor="indigo" />
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm space-y-3">
          <p className="text-slate-550 font-semibold">
            Suppose you've created two versions of your Frequently Bought Together (FBT) block:
          </p>
          <p className="text-slate-550 font-semibold pl-4">
            • <span className="text-slate-800 font-bold">Version A</span> offers 10% OFF<br />
            • <span className="text-slate-800 font-bold">Version B</span> offers 15% OFF
          </p>
          <p className="text-slate-550 font-semibold">
            You can show Version A to 50% of visitors and Version B to the other 50%. After collecting results, you can identify which version performs better and roll it out to all customers.
          </p>
          <p className="text-slate-550 font-semibold">
            Alternatively, you could show Version A only to VIP Customers and Version B only to First-Time Customers to deliver more relevant offers to different customer groups.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'how-to-configure-nudge-intent',
    title: 'How Do I Configure the Nudge Intent?',
    category: 'nudge-intent',
    summary: 'The Nudge Intent helps you recommend products to customers at the right moment in their shopping journey with complete control over sources and triggers.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Nudge Intent helps you recommend products to customers at the right moment in their shopping journey. You can choose which products to recommend, decide when the intent should appear, apply discounts, and fully customize its appearance to match your store.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Whether you want to manually promote specific products or automatically recommend products based on a customer's browsing session, the Nudge Intent gives you complete control over the experience.
        </p>
 
        <SectionHeader title="How to Configure the Nudge Intent" themeColor="fuchsia" />
        <StepList 
          themeColor="fuchsia"
          steps={[
            'Go to Upsellity → Nudge Intent.',
            'Enable the feature if it isn\'t already enabled.',
            'Configure the intent details: Intent Title, Intent Subtitle, Maximum Products to Display, and Intent Delay.',
            'Choose your Recommendation Source (Manual or Session-Based).',
            'Configure your discount (optional): Discount Type and Discount Percentage or Value.',
            'If you\'re using Session-Based Recommendations, you can also: Choose how many recently viewed products to consider, and Add Fallback Products for visitors without browsing history.',
            'Configure the intent Trigger Rules: AND Rule (appears only after all enabled conditions are met) or OR Rule (appears as soon as any enabled condition is met).',
            'Set your trigger conditions, such as: Minimum products viewed, Minimum time spent on the page, and Maximum intent displays per session.',
            'Customize the intent appearance: Theme Preset, Layout, Animations, Variant Selector, Checkbox Mode, and Discount Visibility.',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-2">
          Your Nudge Intent is now ready and will appear based on the rules and settings you've configured.
        </p>
      </div>
    )
  },
  {
    id: 'understanding-nudge-intent-recommendation-sources',
    title: 'Understanding Recommendation Sources & Trigger Rules',
    category: 'nudge-intent',
    summary: 'Learn about Manual and Session-Based recommendation sources, and how AND and OR trigger rules work in Nudge Intent.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <SectionHeader title="Manual Recommendations" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Choose the exact products you want to display in the popup. This is ideal for promoting best sellers, seasonal products, new launches, or special offers.
        </p>
 
        <SectionHeader title="Session-Based Recommendations" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Upsellity automatically recommends products based on what the customer has viewed during their current browsing session. If no browsing history is available, the intent can display your configured Fallback Products instead.
        </p>
 
        <SectionHeader title="Understanding Trigger Rules" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          The intent appears only when your configured conditions are met:
        </p>
        <div className="space-y-3 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <div>
            <span className="font-bold text-slate-900">⚡ AND Rule:</span>
            <span className="text-slate-550 font-semibold"> Every enabled condition must be satisfied before the intent becomes eligible to appear.</span>
            <p className="text-[11px] text-slate-450 mt-1 pl-4">Example: Customer views 3 products AND Customer spends 10 seconds on your store → The intent appears only after both conditions are met.</p>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-bold text-slate-900">🌟 OR Rule:</span>
            <span className="text-slate-550 font-semibold"> The intent becomes eligible as soon as any enabled condition is met.</span>
            <p className="text-[11px] text-slate-450 mt-1 pl-4">Example: Customer views 3 products OR Customer spends 10 seconds on your store → The intent appears when either one of these conditions is satisfied.</p>
          </div>
        </div>
 
        <SectionHeader title="Best Use Cases" themeColor="fuchsia" />
        <BulletList 
          themeColor="fuchsia"
          items={[
            'Recommend recently viewed products',
            'Promote best-selling or seasonal products',
            'Encourage customers to add more items before checkout',
            'Offer limited-time discounts',
            'Personalize recommendations based on customer browsing behavior',
            'Increase Average Order Value (AOV) with timely product suggestions'
          ]}
        />
      </div>
    )
  },
  {
    id: 'manual-recs-or-rule-nudge-intent',
    title: 'How to Configure Manual Recommendations with OR Rule in Nudge Intent',
    category: 'nudge-intent',
    summary: 'Choose exactly which products should appear in your Nudge Intent popup and trigger it as soon as any single condition is met.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Manual Recommendation source allows you to choose exactly which products should appear in your Nudge Intent popup. Combined with the OR Rule, you can control when the popup becomes eligible to appear while keeping complete control over what products are shown.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          With the OR Rule, the popup becomes eligible to appear as soon as any one of the enabled conditions is met. This helps you engage visitors earlier in their shopping journey without requiring every condition to be satisfied.
        </p>

        <SectionHeader title="How to Configure Manual Recommendations with OR Rule" themeColor="fuchsia" />
        <StepList 
          themeColor="fuchsia"
          steps={[
            'Go to Upsellity → Nudge Intent.',
            'Under Recommendation Source, select Manual.',
            'Add the products you want to recommend manually.',
            'Scroll to Popup Trigger Rules.',
            'Under Condition Match, select OR (any enabled condition can pass).',
            'Enable the trigger conditions you want to use, such as Product-view Condition and Time-spent Condition.',
            'Configure the values for each enabled condition.',
            'Set the Maximum Popup Shows Per Session.',
            'Customize the popup appearance if required (layout, animations, colors, variant selector, etc.).',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-2">
          Your Nudge Intent popup is now configured.
        </p>

        <SectionHeader title="How the OR Rule Works" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          The OR Rule checks all enabled conditions independently. The popup becomes eligible to appear as soon as any one of those conditions is satisfied.
        </p>
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-3 text-xs md:text-sm">
          <p className="font-bold text-slate-800 mb-1">Example Config:</p>
          <p className="text-slate-550 font-semibold">• Product Views: 3</p>
          <p className="text-slate-550 font-semibold">• Time on Page: 10 seconds</p>
          <p className="text-slate-550 font-semibold">• Condition Match: OR</p>
          <p className="text-slate-550 font-semibold mt-2 text-slate-600">
            The popup will appear if the visitor views 3 products OR stays on the page for 10 seconds. The customer does not need to satisfy both conditions.
          </p>
        </div>

        <SectionHeader title="When Should You Use the OR Rule?" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          The OR Rule works best when you want to reach visitors sooner in their shopping journey. It's especially useful when:
        </p>
        <BulletList 
          themeColor="fuchsia"
          items={[
            'You want offers to appear after a visitor spends some time browsing.',
            'You want to target customers who quickly explore multiple products.',
            'You want to increase popup visibility without making the trigger conditions too restrictive.',
            'You\'re running promotional or seasonal campaigns that need higher exposure.'
          ]}
        />

        <SectionHeader title="Example Use Case" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You're running a 10% OFF promotion on selected products. You configure the recommendation source as Manual and pick your products. Then you set the match rule to OR with 3 product views or 10 seconds on the page. Now, if a visitor either browses 3 products or spends 10 seconds on your store, the Nudge Intent popup will appear with your selected products.
        </p>

        <InfoBox type="tip" title="Pro Tip">
          Use Manual Recommendations + OR Rule when you want complete control over the products displayed while allowing the popup to appear as soon as a visitor shows either browsing interest or engagement time. This helps you maximize visibility without waiting for multiple conditions to be met.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'manual-recs-and-rule-nudge-intent',
    title: 'How to Configure Manual Recommendations with AND Rule in Nudge Intent',
    category: 'nudge-intent',
    summary: 'Configure manual product recommendations with strict trigger boundaries to only display popups after ALL conditions are met.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Manual Recommendation source allows you to choose exactly which products should appear in your Nudge Intent popup. Combined with the AND Rule, you can precisely control when the popup is shown by requiring visitors to meet all selected conditions before it becomes eligible to appear.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This is ideal for showing offers only to highly engaged visitors who have demonstrated genuine purchase intent.
        </p>

        <SectionHeader title="How to Configure Manual Recommendations with AND Rule" themeColor="fuchsia" />
        <StepList 
          themeColor="fuchsia"
          steps={[
            'Go to Upsellity → Nudge Intent.',
            'Under Recommendation Source, select Manual.',
            'Add the products you want to recommend manually.',
            'Scroll down to Popup Trigger Rules.',
            'Under Condition Match, select AND (all enabled conditions must pass).',
            'Enable the trigger conditions you want to use, such as Product-view Condition and Time-spent Condition.',
            'Configure the required values for each enabled condition.',
            'Set the Maximum Popup Shows Per Session.',
            'Customize the popup appearance if required (layout, animations, colors, variant selector, etc.).',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-2">
          Your Nudge Intent popup is now configured.
        </p>

        <SectionHeader title="How the AND Rule Works" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          The AND Rule requires every enabled condition to be satisfied before the popup becomes eligible to appear. Unlike the OR Rule, meeting just one condition is not enough. The visitor must satisfy all configured conditions.
        </p>
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-3 text-xs md:text-sm">
          <p className="font-bold text-slate-800 mb-1">Example Config:</p>
          <p className="text-slate-550 font-semibold">• Product Views: 3</p>
          <p className="text-slate-550 font-semibold">• Time on Page: 10 seconds</p>
          <p className="text-slate-550 font-semibold">• Condition Match: AND</p>
          <p className="text-slate-550 font-semibold mt-2 text-slate-600">
            The popup will appear only after the visitor has viewed at least 3 products AND has spent at least 10 seconds on your store. If either condition is not met, the popup will not appear.
          </p>
        </div>

        <SectionHeader title="When Should You Use the AND Rule?" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          The AND Rule is best when you want to target visitors who have shown stronger buying intent. It's especially useful when:
        </p>
        <BulletList 
          themeColor="fuchsia"
          items={[
            'You only want to show offers to highly engaged visitors.',
            'You want to avoid displaying popups too early.',
            'You\'re offering high-value discounts or exclusive promotions.',
            'You want to reduce popup frequency while improving relevance.',
            'You\'re targeting customers who have spent time exploring your products.'
          ]}
        />

        <SectionHeader title="Example Use Case" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          You're offering 15% OFF on selected premium products. Configure your recommendation source to Manual, select your premium products, set condition match to AND, with 3 product views and 10 seconds of time on page. Now, the popup will only appear after a visitor has viewed at least three products and spent at least ten seconds browsing your store, ensuring the offer is shown to visitors with stronger purchase intent.
        </p>

        <InfoBox type="tip" title="Pro Tip">
          Use Manual Recommendations + AND Rule when you want complete control over both which products are shown and when they appear. Requiring visitors to satisfy multiple engagement conditions helps deliver offers at the right moment, making the popup feel more relevant and less intrusive.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'session-recs-and-rule-nudge-intent',
    title: 'How to Configure Session-Based Recommendations with AND Rule in Nudge Intent',
    category: 'nudge-intent',
    summary: 'Let Upsellity dynamically recommend products viewed during the customer\'s session once all trigger conditions are fully satisfied.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Session-Based Recommendation source automatically recommends products based on a customer's browsing activity during their current session. Combined with the AND Rule, the popup is displayed only after all configured conditions are met.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This setup is ideal for showing highly relevant recommendations to visitors who have demonstrated strong purchase intent.
        </p>

        <SectionHeader title="How to Configure Session-Based Recommendations with AND Rule" themeColor="fuchsia" />
        <StepList 
          themeColor="fuchsia"
          steps={[
            'Go to Upsellity → Nudge Intent.',
            'Under Recommendation Source, select Session-Based.',
            'Configure: Discount Type & Discount Value (optional), Number of Products from Customer\'s Browsing History, and Fallback Products (optional).',
            'Scroll down to Popup Trigger Rules.',
            'Under Condition Match, select AND.',
            'Enable and configure your trigger conditions, such as Product Views and Time Spent on Store.',
            'Set the Maximum Popup Shows Per Session.',
            'Customize the popup appearance if required.',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-2">
          Your Nudge Intent popup is now ready.
        </p>

        <SectionHeader title="How Session-Based Recommendations Work" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Instead of manually selecting products, Upsellity automatically recommends products that the customer has viewed during their current browsing session. Since the AND Rule requires visitors to meet all configured conditions before the popup appears, Upsellity will usually have enough browsing history to generate recommendations automatically.
        </p>

        <SectionHeader title="When Are Fallback Products Needed?" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Fallback products are generally not required when your Product View condition is set to 2 or more, as Upsellity can recommend products the customer has already viewed.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Fallback products are recommended only when the Product View condition is 1. This is because the product currently being viewed isn't considered a previously viewed product until the customer navigates to another page. In this scenario, Upsellity may not have enough browsing history and will display your configured fallback products instead.
        </p>

        <SectionHeader title="How the AND Rule Works" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          The AND Rule requires every enabled condition to be satisfied before the popup becomes eligible to appear.
        </p>
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-3 text-xs md:text-sm">
          <p className="font-bold text-slate-800 mb-1">Example Scenario:</p>
          <p className="text-slate-550 font-semibold">• Product Views: 3</p>
          <p className="text-slate-550 font-semibold">• Time Spent on Store: 10 seconds</p>
          <p className="text-slate-550 font-semibold">• Condition Match: AND</p>
          <p className="text-slate-550 font-semibold mt-2 text-slate-600">
            The popup will appear only after the customer has viewed at least 3 products AND has spent at least 10 seconds on your store. If either condition is not met, the popup will not appear.
          </p>
        </div>

        <SectionHeader title="Best Use Cases" themeColor="fuchsia" />
        <BulletList 
          themeColor="fuchsia"
          items={[
            'Recommend products based on browsing history.',
            'Show personalized offers only to engaged visitors.',
            'Display highly relevant product suggestions.',
            'Avoid showing popups too early.',
            'Increase Average Order Value (AOV) with contextual recommendations.'
          ]}
        />

        <SectionHeader title="Example Use Case" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          A customer browses several products on your store. After they have viewed three products and spent ten seconds browsing, Upsellity displays a popup recommending products from their browsing session along with your configured offer or discount.
        </p>

        <InfoBox type="tip" title="Pro Tip">
          Use Session-Based Recommendations + AND Rule when you want to target visitors who have shown genuine interest in your products. By waiting until all conditions are met, the popup feels more relevant and is more likely to generate additional sales.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'session-recs-or-rule-nudge-intent',
    title: 'How to Configure Session-Based Recommendations with OR Rule in Nudge Intent',
    category: 'nudge-intent',
    summary: 'Show dynamically compiled recently viewed product recommendations as soon as any single trigger condition is met.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Session-Based Recommendation source automatically recommends products based on a customer's browsing activity during their current session. Combined with the OR Rule, the popup becomes eligible to appear as soon as any one of your selected trigger conditions is met.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This is ideal for reaching customers earlier in their shopping journey while still showing personalized product recommendations.
        </p>

        <SectionHeader title="How to Configure Session-Based Recommendations with OR Rule" themeColor="fuchsia" />
        <StepList 
          themeColor="fuchsia"
          steps={[
            'Go to Upsellity → Nudge Intent.',
            'Under Recommendation Source, select Session-Based.',
            'Configure the Session-Based settings: Products from Customer\'s Browsing History and Fallback Products (optional).',
            'Scroll down to Popup Trigger Rules.',
            'Under Condition Match, select OR (any enabled condition can pass).',
            'Enable the trigger conditions you want to use, such as Product-view Condition and Time-spent Condition.',
            'Configure the required values for each enabled condition.',
            'Set the Maximum Popup Shows Per Session.',
            'Customize the popup appearance if required (layout, animations, colors, variant selector, etc.).',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-2">
          Your Nudge Intent popup is now configured.
        </p>

        <SectionHeader title="How Session-Based Recommendations Work" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Instead of manually selecting products, Upsellity automatically recommends products based on what the customer has viewed during their current browsing session. If a customer hasn't viewed any products yet, Upsellity can display your configured Fallback Products instead. This ensures the popup always has relevant products to recommend.
        </p>

        <SectionHeader title="How the OR Rule Works" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          The OR Rule requires any one of the enabled conditions to be satisfied before the popup becomes eligible to appear.
        </p>
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-3 text-xs md:text-sm">
          <p className="font-bold text-slate-800 mb-1">Example Config:</p>
          <p className="text-slate-550 font-semibold">• Product Views: 3</p>
          <p className="text-slate-550 font-semibold">• Time on Store: 10 seconds</p>
          <p className="text-slate-550 font-semibold">• Condition Match: OR</p>
          <p className="text-slate-550 font-semibold mt-2 text-slate-600">
            The popup will appear when the visitor views at least 3 products OR spends at least 10 seconds on your store. The customer does not need to satisfy both conditions.
          </p>
        </div>

        <SectionHeader title="When Should You Use Session-Based + OR Rule?" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          This configuration is ideal when you want to:
        </p>
        <BulletList 
          themeColor="fuchsia"
          items={[
            'Show personalized recommendations earlier in the customer journey.',
            'Reach visitors after either browsing multiple products or spending time on your store.',
            'Increase popup visibility without requiring multiple conditions.',
            'Promote products based on each customer\'s browsing behavior.',
            'Improve Average Order Value (AOV) with timely recommendations.'
          ]}
        />

        <SectionHeader title="Example Use Case" themeColor="fuchsia" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          A customer lands on your store and starts browsing. As soon as they either view three products or spend ten seconds on your store, Upsellity displays a popup recommending products from their browsing session. If no browsing history is available, the popup will instead display your configured Fallback Products.
        </p>

        <InfoBox type="tip" title="Pro Tip">
          Use Session-Based Recommendations + OR Rule when you want to engage visitors as early as possible with personalized product suggestions. This combination helps maximize popup visibility while ensuring customers see recommendations that are relevant to their browsing behavior.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'fbt-manual-recommendations',
    title: 'How to Configure the Frequently Bought Together (FBT) Block with Manual Rules',
    category: 'fbt',
    summary: 'The Manual Recommendation mode allows you to create your own Frequently Bought Together (FBT) bundles by selecting exactly which products should be recommended together.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Manual Recommendation mode allows you to create your own Frequently Bought Together (FBT) bundles by selecting exactly which products should be recommended together. This is ideal when you already know which products complement each other and want full control over the bundle shown to your customers.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Unlike AI recommendations, Manual Only always displays the products you select.
        </p>

        <SectionHeader title="How to Configure Manual FBT" themeColor="pink" />
        <StepList 
          themeColor="pink"
          steps={[
            'Go to Upsellity → Frequently Bought Together Block.',
            'Under Recommendation Type, select Manual Only.',
            'Click Add Rule.',
            'Choose where the FBT module should appear: Specific Products or All Products.',
            'Select the products you want to recommend in the bundle.',
            'Configure your bundle settings: Discount Type and Discount Value or Percentage.',
            'Customize the module appearance: Section Title, Description, Layout, Colors, and Button Text.',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Your manual FBT bundle is now ready and will appear on the products you've selected.
        </p>

        <SectionHeader title="Best Use Cases" themeColor="pink" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          Manual FBT is ideal when you want to:
        </p>
        <BulletList 
          themeColor="pink"
          items={[
            'Bundle complementary products together',
            'Recommend accessories with a main product',
            'Create curated product combinations',
            'Run seasonal or promotional bundles',
            'Highlight high-converting product combinations',
            'Offer fixed bundles with custom discounts'
          ]}
        />

        <SectionHeader title="Example" themeColor="pink" />
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm space-y-2">
          <p className="text-slate-800 font-bold mb-1">Suppose a customer is viewing a Coffee Machine:</p>
          <p className="text-slate-550 font-semibold pl-4">
            You can manually create an FBT bundle that recommends:<br />
            • Coffee Machine<br />
            • Coffee Beans<br />
            • Milk Frother<br />
            • Cleaning Kit
          </p>
          <p className="text-slate-550 font-semibold mt-2">
            Customers can add the entire bundle with a single click, making it easier to purchase related products while increasing your Average Order Value (AOV).
          </p>
        </div>

        <InfoBox type="tip" title="Pro Tip">
          Use Manual Only when you already know which products sell well together and want complete control over the recommendations.
          If you'd rather let Upsellity automatically generate product bundles, switch the Recommendation Type to AI Only or Hybrid (Manual + AI) instead. This allows Upsellity to recommend products based on product relationships while still giving you flexibility.
        </InfoBox>
      </div>
    )
  },
  {
    id: 'fbt-ai-recommendations',
    title: 'How to Configure the Frequently Bought Together (FBT) Block with AI Recommendations',
    category: 'fbt',
    summary: 'The AI Recommendation mode automatically generates Frequently Bought Together (FBT) bundles using Upsellity\'s recommendation engine.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The AI Recommendation mode automatically generates Frequently Bought Together (FBT) bundles using Upsellity's recommendation engine. Instead of manually creating product rules, Upsellity intelligently suggests products that are most relevant to the item a customer is viewing.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This is the easiest way to set up FBT and is recommended for stores with large product catalogs or merchants who want dynamic product recommendations.
        </p>

        <SectionHeader title="How to Configure AI FBT" themeColor="pink" />
        <StepList 
          themeColor="pink"
          steps={[
            'Go to Upsellity → Frequently Bought Together Block.',
            'Under Recommendation Type, select AI Only.',
            'Choose the Recommendation Algorithm: Related Products or Complementary Products.',
            'Select your preferred Discount Type.',
            'Enter the Discount Value or Discount Percentage.',
            'Customize the bundle design if required (title, layout, colors, button text, etc.).',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-2">
          Your Frequently Bought Together block will now automatically display AI-generated product recommendations on your storefront.
        </p>

        <SectionHeader title="Understanding the Recommendation Algorithms" themeColor="pink" />
        <div className="space-y-3 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <div>
            <span className="font-bold text-slate-900">🔄 Related Products:</span>
            <span className="text-slate-550 font-semibold"> Shows products that are similar to the current product a customer is viewing.</span>
            <p className="text-[11px] text-slate-450 mt-1 pl-4">Example: If a customer is viewing a Running Shoe, Upsellity may recommend: Similar Running Shoes, Sports Shoes, or Training Shoes. This is useful when you want customers to explore alternative or similar products.</p>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-bold text-slate-900">⚡ Complementary Products:</span>
            <span className="text-slate-550 font-semibold"> Shows products that naturally go together with the current product.</span>
            <p className="text-[11px] text-slate-450 mt-1 pl-4">Example: If a customer is viewing a Running Shoe, Upsellity may recommend: Shoe Cleaner, Running Socks, Shoe Insoles, or Sports Water Bottle. This is ideal for increasing Average Order Value (AOV) by suggesting products customers are likely to purchase together.</p>
          </div>
        </div>

        <SectionHeader title="Best Use Cases" themeColor="pink" />
        <BulletList 
          themeColor="pink"
          items={[
            'Automatically generate product bundles',
            'Save time by avoiding manual configuration',
            'Display dynamic recommendations across your store',
            'Increase Average Order Value (AOV)',
            'Scale recommendations for large product catalogs',
            'Continuously show relevant products without creating individual rules'
          ]}
        />

        <InfoBox type="tip" title="Pro Tip">
          Use AI Only if you want Upsellity to manage your product recommendations automatically.
          If you'd like complete control over which products appear together, use Manual Only. If you want to combine manually selected products with AI-generated recommendations, choose Hybrid (Manual + AI).
        </InfoBox>
      </div>
    )
  },
  {
    id: 'fbt-hybrid-recommendations',
    title: 'How to Configure the Frequently Bought Together (FBT) Block with Hybrid Recommendations',
    category: 'fbt',
    summary: 'The Hybrid (Manual + AI) recommendation mode combines manually created Frequently Bought Together (FBT) bundles with Upsellity\'s AI-powered recommendations.',
    readTime: '3 min read',
    lastUpdated: 'Updated 1 day ago',
    content: (
      <div className="space-y-4">
        <p className="text-xs md:text-sm leading-relaxed text-slate-655 font-semibold">
          The Hybrid (Manual + AI) recommendation mode combines manually created Frequently Bought Together (FBT) bundles with Upsellity's AI-powered recommendations.
        </p>
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          This mode is ideal when you want complete control over important product bundles while still allowing AI to automatically recommend additional products whenever needed. Hybrid gives you the flexibility of Manual Recommendations along with the scalability of AI Recommendations, helping you increase Average Order Value (AOV) without manually creating bundles for every product in your catalog.
        </p>

        <SectionHeader title="Step 1: Configure the AI Recommendation Settings" themeColor="pink" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          The AI configuration determines how Upsellity generates products whenever AI recommendations are used.
        </p>
        <StepList 
          themeColor="pink"
          steps={[
            'Go to Upsellity → Frequently Bought Together Block.',
            'Under Recommendation Type, select AI Only.',
            'Choose your preferred Recommendation Algorithm: Related Products or Complementary Products.',
            'Configure the AI Discount: Discount Type and Discount Value or Percentage.',
            '(Optional) Enable Smart Variant Matching to automatically recommend matching variants based on the customer\'s selected variant.',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm text-slate-500 font-semibold italic pl-4 border-l-2 border-slate-200 mt-2">
          Note: These AI settings will also be used by Hybrid Recommendations whenever AI-generated products are displayed.
        </p>

        <SectionHeader title="Step 2: Configure Manual Rules" themeColor="pink" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Now configure the products you want complete control over.
        </p>
        <StepList 
          themeColor="pink"
          steps={[
            'Change Recommendation Type to Hybrid (Manual + AI).',
            'Click Add Rule.',
            'Select the product (or products) where the FBT module should appear.',
            'Add the products you want to recommend manually.',
            'Configure the Manual Rule Discount: Discount Type and Discount Value or Percentage.',
            'Customize the bundle module if required: Section Title, Description, Layout, Colors, and Button Text.',
            'Click Save.'
          ]}
        />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mt-2">
          Your Hybrid FBT setup is now ready.
        </p>

        <SectionHeader title="How Hybrid Recommendations Work" themeColor="pink" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold">
          Hybrid mode always gives priority to your Manual Rules. Whenever a customer visits a product that has a Manual Rule configured, Upsellity displays the manually selected products. If the number of manually configured products is less than the Maximum Products to Show, Upsellity automatically fills the remaining spaces using AI recommendations.
        </p>
        <div className="bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm space-y-2">
          <p className="text-slate-800 font-bold mb-1">Example Configuration:</p>
          <p className="text-slate-550 font-semibold">• Maximum Products to Show: 5</p>
          <p className="text-slate-550 font-semibold">• Manual Products Added: 4</p>
          <p className="text-slate-550 font-semibold mt-2">
            When a customer views that product, the first 4 products come from your Manual Rule, and the 5th product is automatically selected by Upsellity's AI using your selected Recommendation Algorithm. This allows you to maintain control over your primary bundle while letting AI intelligently complete it.
          </p>
        </div>

        <SectionHeader title="How Discounts Work in Hybrid Mode" themeColor="pink" />
        <p className="text-xs md:text-sm leading-relaxed text-slate-650 font-semibold mb-2">
          Hybrid mode uses two different discount configurations, depending on where the recommendation comes from.
        </p>
        <div className="space-y-3 bg-slate-50 border border-slate-150 p-4.5 rounded-2xl text-left my-4 text-xs md:text-sm">
          <div>
            <span className="font-bold text-slate-900">🎯 Scenario 1: Products with a Manual Rule</span>
            <p className="text-slate-550 font-semibold mt-1 pl-4">
              If a product has a Manual Rule configured, all manually selected products use the Manual Rule Discount. Any AI-filled products added to complete that bundle also inherit the same Manual Rule Discount.
            </p>
          </div>
          <div className="border-t border-slate-200/60 pt-3">
            <span className="font-bold text-slate-900">🤖 Scenario 2: Products with AI rule</span>
            <p className="text-slate-550 font-semibold mt-1 pl-4">
              If no Manual Rule exists for a product, Upsellity automatically creates a complete AI-powered FBT bundle. Every product in that bundle uses the AI Discount configured in the AI Only Configurations.
            </p>
          </div>
        </div>

        <SectionHeader title="Best Use Cases" themeColor="pink" />
        <BulletList 
          themeColor="pink"
          items={[
            'Promote important products using Manual Rules.',
            'Allow AI to complete partially configured bundles.',
            'Automatically create bundles for products without Manual Rules.',
            'Reduce manual effort while maintaining control.',
            'Increase Average Order Value (AOV).',
            'Combine curated recommendations with AI automation.'
          ]}
        />
      </div>
    )
  }
];

