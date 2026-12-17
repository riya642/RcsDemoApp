import React from 'react';
import { Scale, ShieldCheck, HelpCircle, FileText, Gift, Lightbulb, RefreshCw } from 'lucide-react';

export default function TermsAndConditionsSection() {
  return (
    <div className="w-full text-slate-800 font-sans max-w-4xl mx-auto py-4">
      {/* Terms Hero Header */}
      <div className="text-center mb-12 pb-10 border-b border-slate-200/80">
        <div className="w-16 h-16 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
          <Scale className="w-8 h-8 text-orange-500" />
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
          Terms of Service
        </h1>
        <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-medium">
          Last Updated: December 30, 2025. Please review these terms carefully before utilizing our Shopify cart integration and upselling services.
        </p>
      </div>

      <div className="space-y-12">
        {/* Welcome Intro */}
        <section className="bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-250/20 shadow-sm">
          <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium">
            Welcome to Upsellity: Slide Cart & Upsell. Please read these Terms of Service ("Terms") carefully before using the Service.
          </p>
        </section>

        {/* Section 1 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">1</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Acceptance of Terms</h2>
          </div>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-1">
            By accessing or using Upsellity's services, you agree to be bound by these Terms. If you disagree with any part of the Terms, you may not access the Service.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">2</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Description of Service</h2>
          </div>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-1">
            UpsellityAI is a D2C Conversion Operating System that provides AI-powered checkout, loyalty, audience segmentation, upselling, and cross-selling solutions, including:
          </p>

          <div className="grid md:grid-cols-2 gap-3 pl-1 pt-2">
            {[
              "Fully automated cart drawer",
              "Cohort targeting for personalized user segments",
              "A/B testing and controlled rollout capabilities",
              "Promotional banners for store-wide offers",
              "Progress bar functionality",
              "Gift selection features",
              "Smart product recommendations",
              "Automated gift additions",
              "Customizable offer rules",
              "Analytics and reporting tools"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-2.5 bg-white border border-slate-200/55 p-3 rounded-xl shadow-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-750">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">3</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Account Registration and Security</h2>
          </div>

          <div className="space-y-4 pl-1">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 border-l-2 border-indigo-505 pl-3">3.1 Shopify Integration</h3>
              <ul className="list-disc list-inside text-xs text-slate-600 space-y-1.5 pl-3 font-medium">
                <li>You must have a valid Shopify store to use Upsellity.</li>
                <li>Installation requires administrative access to your Shopify store.</li>
                <li>You are responsible for maintaining the security of your account credentials.</li>
              </ul>
            </div>

            <div className="space-y-2 pt-2">
              <h3 className="text-sm font-bold text-slate-900 border-l-2 border-indigo-505 pl-3">3.2 Account Requirements</h3>
              <ul className="list-disc list-inside text-xs text-slate-600 space-y-1.5 pl-3 font-medium">
                <li>You must provide accurate and complete information when setting up your account.</li>
                <li>You are responsible for all activities that occur under your account.</li>
                <li>You must notify us immediately of any unauthorized use of your account.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">4</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Universal Free Trial & Subscriptions</h2>
          </div>

          <div className="space-y-4 pl-1">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Gift className="w-4 h-4 text-orange-500" />
                4.1 The "Sandbox" Trial Policy
              </h3>
              <p className="text-xs md:text-sm text-slate-650 leading-relaxed font-medium pl-6">
                We provide a Universal Free Trial that grants access to all Enterprise features immediately upon installation.
              </p>
              <ul className="list-disc list-inside text-xs text-slate-600 space-y-1.5 pl-6 font-medium">
                <li><span className="font-bold text-slate-800">Duration:</span> The trial remains active for 7 Days OR until your store processes 200 Orders, whichever occurs first.</li>
                <li><span className="font-bold text-slate-800">Expiration:</span> Once either limit is reached, the Service will restrict access to the admin dashboard until a paid plan is selected.</li>
                <li><span className="font-bold text-slate-800">No Credit Card:</span> No payment method is required to start the trial.</li>
              </ul>
            </div>

            <div className="space-y-2 pt-2">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-indigo-500" />
                4.2 Paid Subscription Terms
              </h3>
              <ul className="list-disc list-inside text-xs text-slate-600 space-y-1.5 pl-6 font-medium">
                <li>Continued use after the trial requires a subscription to one of our paid plans.</li>
                <li><span className="font-bold text-slate-800">Unlimited Orders:</span> All paid plans include unlimited order processing, subject to our Fair Usage Policy (Section 5).</li>
                <li>All payments are processed securely through Shopify.</li>
                <li>Subscriptions can be canceled at any time.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 5 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">5</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Fair Usage Policy (Unlimited Plans)</h2>
          </div>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-1">
            Upsellity provides "Unlimited Order" plans to support the growth of standard e-commerce businesses without "success taxes." However, to ensure server stability for all merchants, the following limits apply:
          </p>
          <ul className="list-disc list-inside text-xs text-slate-600 space-y-1.5 pl-4 font-medium">
            <li><span className="font-bold text-slate-800">Soft Limit:</span> Stores consistently exceeding 10,000 orders/month may be subject to review.</li>
            <li><span className="font-bold text-slate-800">Infrastructure Protection:</span> We reserve the right to apply API rate limiting if a store's traffic exceeds 3x the average server load, threatening the uptime of other users.</li>
            <li><span className="font-bold text-slate-800">High-Volume Resolution:</span> In rare cases of extreme volume, we may require the merchant to migrate to a dedicated infrastructure plan.</li>
          </ul>
        </section>

        {/* Section 6 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">6</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Use of Service</h2>
          </div>
          <div className="space-y-3 pl-1">
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
              <span className="font-bold text-slate-800">6.1 Acceptable Use:</span> You agree to use the Service only for legitimate business purposes, legal and authorized commercial activities, and purposes that comply with Shopify's terms of service.
            </p>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
              <span className="font-bold text-slate-800">6.2 Prohibited Activities:</span> You may not modify, tamper with, or use the Service for any illegal purposes, nor attempt to interfere with the Service's operation or distribute any part of the Service without authorization.
            </p>
          </div>
        </section>

        {/* Section 7 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">7</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Data and Privacy</h2>
          </div>
          <div className="space-y-3 pl-1">
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
              <span className="font-bold text-slate-800">7.1 Data Collection:</span> We collect data necessary to provide and improve our services. All data collection complies with GDPR regulations. We maintain industry-standard security measures.
            </p>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
              <span className="font-bold text-slate-800">7.2 Data Usage:</span> Customer data is used only for providing and improving the Service. We do not sell customer data to third parties. Analytics data is used to improve service performance.
            </p>
          </div>
        </section>

        {/* Section 8 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">8</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Service Performance and Availability</h2>
          </div>
          <div className="space-y-3 pl-1">
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
              <span className="font-bold text-slate-800">8.1 Performance Guarantee:</span> We strive to maintain optimal performance with minimal impact on your store's speed (using Theme App Extensions). Regular maintenance and updates are performed to ensure service quality.
            </p>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
              <span className="font-bold text-slate-800">8.2 Service Availability:</span> We aim for 99.9% uptime. Scheduled maintenance will be communicated in advance. We reserve the right to modify or discontinue features with notice.
            </p>
          </div>
        </section>

        {/* Section 9 */}
        <section className="bg-slate-950 text-white rounded-3xl p-6 md:p-8 space-y-4 shadow-xl border border-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-xl text-orange-400">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h2 className="text-lg md:text-xl font-black text-white">Contact Information</h2>
          </div>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
            For any questions or concerns about these Terms, please contact us:
          </p>
          <div className="text-xs text-slate-400 space-y-1.5 pt-1 font-mono">
            <p>Email: connect@upsellity.com</p>
            <p>Tel: +91-999-060-6669</p>
            <p>Website: <a href="https://www.upsellity.site" className="text-orange-400 hover:underline">https://www.upsellity.site</a></p>
            <p>Support hours: 24/7</p>
          </div>
          <p className="text-[11px] text-slate-500 pt-3 border-t border-white/5 italic">
            These Terms constitute the entire agreement between you and Upsellity regarding the use of the Service.
          </p>
        </section>
      </div>
    </div>
  );
}
