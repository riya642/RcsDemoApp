import React from 'react';
import { RefreshCcw, HelpCircle, AlertCircle, Ban, CreditCard, Clock } from 'lucide-react';

export default function RefundPolicySection() {
  return (
    <div className="w-full text-slate-800 font-sans max-w-4xl mx-auto py-4">
      {/* Refund Hero Header */}
      <div className="text-center mb-12 pb-10 border-b border-slate-200/80">
        <div className="w-16 h-16 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
          <RefreshCcw className="w-8 h-8 text-orange-500" />
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
          Refund & Cancellation Policy
        </h1>
        <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-medium">
          Effective Date: November 30, 2025. This Refund and Cancellation Policy outlines the guidelines and procedures for subscriptions provided by Upsellity AI.
        </p>
      </div>

      <div className="space-y-12">
        {/* Intro */}
        <section className="bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-250/20 shadow-sm">
          <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium">
            This Refund and Cancellation Policy outlines the guidelines and procedures for refunds and cancellations of subscriptions or services provided by Upsellity Ai.
          </p>
        </section>

        {/* Section 1 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">1</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Order and Subscription Cancellation</h2>
          </div>
          <ul className="list-disc list-inside text-xs md:text-sm text-slate-600 space-y-1.5 pl-4 font-medium">
            <li>Subscriptions can be cancelled at any time through your Shopify admin dashboard or by contacting our support team.</li>
            <li>To cancel a service before activation or delivery, please contact our support team through our official contact channels.</li>
            <li>Cancellation requests will be processed within 2-3 business days.</li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">2</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight font-sans">Refund Policy</h2>
          </div>
          <ul className="list-disc list-inside text-xs md:text-sm text-slate-600 space-y-1.5 pl-4 font-medium">
            <li>Refunds are processed within 5-7 business days after approval.</li>
            <li>The refund amount will be credited back to the original payment method used through Shopify.</li>
            <li>Processing fees, if any, may be deducted from the refund amount as per payment processor terms.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">3</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Refund Eligibility</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4 pl-1 pt-2">
            <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
              <span className="font-bold text-slate-905 text-xs uppercase tracking-wider text-emerald-600 block mb-2">Not Yet Activated</span>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Services not yet activated: Eligible for a full refund.
              </p>
            </div>
            <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
              <span className="font-bold text-slate-905 text-xs uppercase tracking-wider text-indigo-600 block mb-2">Activated Services</span>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                May be eligible for partial refunds based on usage and the time elapsed in the billing cycle.
              </p>
            </div>
            <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
              <span className="font-bold text-slate-905 text-xs uppercase tracking-wider text-orange-600 block mb-2">Customized Services</span>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                May have limited refund eligibility due to the personalized nature of the work.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">4</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Non-refundable Items</h2>
          </div>
          <div className="space-y-3 pl-1">
            <div className="flex items-start gap-3 bg-red-50/50 border border-red-100/80 p-4 rounded-2xl">
              <Ban className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-900 block">Excluded Charges & Deliverables:</span>
                <ul className="list-disc list-inside text-xs text-slate-600 space-y-1.5 font-medium">
                  <li>Transaction processing fees charged by third-party gateways.</li>
                  <li>Services already fully delivered or consumed within a billing cycle.</li>
                  <li>Custom development work or integration services already performed by our technical team.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <span className="text-sm font-black text-orange-500 bg-orange-50 w-6 h-6 rounded-md flex items-center justify-center border border-orange-100/60 font-mono">6</span>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Policy Updates</h2>
          </div>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-1">
            We reserve the right to modify this policy at any time. Changes will be effective immediately upon posting to our website.
          </p>
        </section>

        {/* Section 5 */}
        <section className="bg-slate-950 text-white rounded-3xl p-6 md:p-8 space-y-4 shadow-xl border border-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-xl text-orange-400">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h2 className="text-lg md:text-xl font-black text-white">Contact Us</h2>
          </div>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
            For any questions about our refund and cancellation policy, please contact the Upsellity Ai support team:
          </p>
          <div className="text-xs text-slate-400 space-y-1.5 pt-1 font-mono">
            <p>Email: connect@upsellity.com</p>
            <p>Website: <a href="https://www.upsellity.site" className="text-orange-400 hover:underline">https://www.upsellity.site</a></p>
            <p>Support Hours: 24/7</p>
          </div>
        </section>
      </div>
    </div>
  );
}
