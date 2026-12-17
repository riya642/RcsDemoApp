import React from 'react';
import { BookOpen, CheckCircle2, Sliders, ExternalLink, RefreshCw, Smartphone, Mail, Phone, HelpCircle } from 'lucide-react';

export default function ImplementationGuideSection() {
  return (
    <div id="implementation-guide-wrapper" className="w-full text-slate-800 font-sans max-w-4xl mx-auto py-4">
      {/* Guide Hero Header */}
      <div id="guide-hero-header" className="text-center mb-12 pb-10 border-b border-slate-200/80">
        <div id="guide-icon-badge" className="w-16 h-16 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
          <BookOpen className="w-8 h-8 text-orange-500" />
        </div>
        <h1 id="guide-title" className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
          Upsellity Ai – Implementation Guide
        </h1>
        <p id="guide-subtitle" className="text-slate-500 text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-medium">
          Follow these steps to set up Upsellity Ai on your Shopify store and start creating high-converting offers in minutes.
        </p>
      </div>

      <div id="guide-steps-container" className="space-y-8">
        
        {/* Step 1 */}
        <section id="step-1" className="bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="absolute top-0 left-0 w-2 h-full bg-orange-500" />
          <div className="flex items-start gap-4">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-7 h-7 rounded-lg flex items-center justify-center border border-orange-100 shrink-0 font-mono">1</span>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Step 1: Install Upsellity Ai</h3>
              <p className="text-xs md:text-sm text-slate-650 leading-relaxed font-medium">
                Go to the Shopify App Store: <a href="https://apps.shopify.com/upsellity-ai" target="_blank" rel="noopener noreferrer" className="font-extrabold text-slate-900 hover:text-orange-600 underline decoration-slate-400 hover:decoration-orange-600 transition">Upsellity Ai – Upsell & Cross-Sell</a>. Click <a href="https://apps.shopify.com/upsellity-ai" target="_blank" rel="noopener noreferrer" className="text-orange-600 font-bold hover:text-orange-500 underline decoration-orange-300 hover:decoration-orange-500 transition">Install App</a>.
              </p>
            </div>
          </div>
        </section>

        {/* Step 2 */}
        <section id="step-2" className="bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="absolute top-0 left-0 w-2 h-full bg-orange-500" />
          <div className="flex items-start gap-4">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-7 h-7 rounded-lg flex items-center justify-center border border-orange-100 shrink-0 font-mono">2</span>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Step 2: Start Free Trial</h3>
              <p className="text-xs md:text-sm text-slate-650 leading-relaxed font-medium">
                On the <span className="font-semibold text-slate-900">Start Free Trial</span> page, select the plan that best fits your store. By default, we offer a <span className="font-extrabold text-slate-950">10-day free trial</span> for all other plans.
              </p>
            </div>
          </div>
        </section>

        {/* Step 3 */}
        <section id="step-3" className="bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="absolute top-0 left-0 w-2 h-full bg-orange-500" />
          <div className="flex items-start gap-4">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-7 h-7 rounded-lg flex items-center justify-center border border-orange-100 shrink-0 font-mono">3</span>
            <div className="space-y-2 w-full">
              <h3 className="text-lg font-bold text-slate-900">Step 3: Approve Subscription</h3>
              <p className="text-xs md:text-sm text-slate-650 leading-relaxed font-medium mb-3">
                Approve the subscription on your Shopify store.
              </p>
              <div id="step-3-note" className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/60 px-4 py-2.5 rounded-xl text-xs font-bold text-amber-800">
                <span className="uppercase text-[9px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded shrink-0">Note</span>
                <span>You will only be charged after your free trial ends.</span>
              </div>
            </div>
          </div>
        </section>

        {/* Step 4 */}
        <section id="step-4" className="bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="absolute top-0 left-0 w-2 h-full bg-orange-500" />
          <div className="flex items-start gap-4">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-7 h-7 rounded-lg flex items-center justify-center border border-orange-100 shrink-0 font-mono">4</span>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Step 4: Automatic Enablement</h3>
              <p className="text-xs md:text-sm text-slate-650 leading-relaxed font-medium">
                Once approved, you will see the app enabled automatically.
              </p>
            </div>
          </div>
        </section>

        {/* Step 5 */}
        <section id="step-5" className="bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="absolute top-0 left-0 w-2 h-full bg-orange-500" />
          <div className="flex items-start gap-4">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-7 h-7 rounded-lg flex items-center justify-center border border-orange-100 shrink-0 font-mono">5</span>
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900">Step 5: Enable the Cart Drawer in Theme Editor</h3>
              <ul className="list-disc list-inside text-xs text-slate-600 space-y-2 pl-1 font-medium">
                <li>Click the <span className="font-bold text-slate-800">cart drawer</span> in the left menu item inside the app.</li>
                <li>Clicking <span className="italic text-slate-900">"Enable Upsellity AI Cart Drawer Bridge"</span> will redirect you to the Shopify Theme Editor.</li>
                <li>Toggle the switch on the left side and click <span className="font-extrabold text-orange-600">Save</span> in the top right corner.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Step 6 */}
        <section id="step-6" className="bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="absolute top-0 left-0 w-2 h-full bg-orange-500" />
          <div className="flex items-start gap-4">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-7 h-7 rounded-lg flex items-center justify-center border border-orange-100 shrink-0 font-mono">6</span>
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900">Step 6: Verify Status</h3>
              <p className="text-xs md:text-sm text-slate-650 leading-relaxed font-medium">
                Click <span className="font-extrabold text-indigo-600">Refresh Status</span> inside the app. You will see a confirmation that the cart drawer is successfully connected.
              </p>
              <div id="step-6-confirmation" className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-250/20 px-4 py-2 rounded-xl text-xs font-bold text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Once enabled, Upsellity will automatically replace your store’s existing cart drawer.</span>
              </div>
            </div>
          </div>
        </section>

        {/* Step 7 */}
        <section id="step-7" className="bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="absolute top-0 left-0 w-2 h-full bg-orange-500" />
          <div className="flex items-start gap-4">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-7 h-7 rounded-lg flex items-center justify-center border border-orange-100 shrink-0 font-mono">7</span>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Step 7: Customize Your Cart Drawer</h3>
              <p className="text-xs md:text-sm text-slate-650 leading-relaxed font-medium">
                Choose the sections you want to include and click the <span className="font-semibold text-slate-900">Configure</span> button to customize each offer. Use the live preview to see your changes in real-time.
              </p>
            </div>
          </div>
        </section>

        {/* Step 8 */}
        <section id="step-8" className="bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all">
          <div className="absolute top-0 left-0 w-2 h-full bg-orange-500" />
          <div className="flex items-start gap-4">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-7 h-7 rounded-lg flex items-center justify-center border border-orange-100 shrink-0 font-mono">8</span>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Step 8: Finalize and Organize</h3>
              <p className="text-xs md:text-sm text-slate-650 leading-relaxed font-medium">
                Use the drag-and-drop feature to change the placement of features within the cart drawer. Click <span className="font-extrabold text-orange-600">Save</span> to push your changes live.
              </p>
            </div>
          </div>
        </section>

        {/* Still Need Help? Section */}
        <section id="still-need-help-card" className="bg-slate-950 text-white rounded-3xl p-6 md:p-8 space-y-4 shadow-xl border border-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-xl text-orange-400">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h2 className="text-lg md:text-xl font-black text-white">Still Need Help?</h2>
          </div>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
            Reach out anytime and get a response in a couple of hours.
          </p>
          <div className="text-xs text-slate-400 space-y-1.5 pt-1 font-mono">
            <p>Support: <a href="mailto:connect@upsellity.com" className="text-orange-400 hover:underline">connect@upsellity.com</a></p>
            <p>Phone & WhatsApp: <a href="tel:+919990606669" className="text-orange-400 hover:underline">+91-999-060-6669</a></p>
            <p>Web: <a href="https://www.upsellity.site" className="text-orange-400 hover:underline">www.upsellity.site</a></p>
          </div>
        </section>
      </div>
    </div>
  );
}
