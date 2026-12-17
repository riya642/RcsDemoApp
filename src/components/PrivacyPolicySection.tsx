import React from 'react';
import { Shield, BookOpen, UserCheck, HeartHandshake, HelpCircle } from 'lucide-react';

export default function PrivacyPolicySection() {
  return (
    <div className="w-full text-slate-800 font-sans max-w-4xl mx-auto py-4">
      {/* Policy Hero Header */}
      <div className="text-center mb-12 pb-10 border-b border-slate-200/80">
        <div className="w-16 h-16 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
          <Shield className="w-8 h-8 text-orange-500" />
        </div>
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
          Privacy Policy
        </h1>
        <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-medium">
          Effective Date: June 2, 2026. This policy governs our data collection, handling, and privacy directives at Upsellity AI.
        </p>
      </div>

      <div className="space-y-12">
        {/* Intro */}
        <section className="bg-slate-50 rounded-3xl p-6 md:p-8 border border-slate-250/20 shadow-sm">
          <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium">
            This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
          </p>
        </section>

        {/* Section 1 */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="p-1.5 bg-indigo-50 border border-indigo-100/60 rounded-lg text-indigo-500">
              <BookOpen className="w-4 h-4" />
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              Interpretation and Definitions
            </h2>
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-l-2 border-indigo-500 pl-3">Interpretation</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-3">
              The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <h3 className="text-base font-bold text-slate-900 border-l-2 border-indigo-500 pl-3">Definitions</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-3">
              For the purposes of this Privacy Policy:
            </p>

            <div className="grid gap-4 pl-3 pt-2">
              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">Account</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  means a unique account created for You to access our Service or parts of our Service.
                </p>
              </div>

              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">Affiliate</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  means an entity that controls, is controlled by or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.
                </p>
              </div>

              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">Company</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to Upsellity Ai.
                </p>
              </div>

              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">Cookies</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website among its many uses.
                </p>
              </div>

              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">Country</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  refers to: Karnataka, India
                </p>
              </div>

              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">Device</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  means any device that can access the Service such as a computer, a cellphone or a digital tablet.
                </p>
              </div>

              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">Personal Data</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  is any information that relates to an identified or identifiable individual.
                </p>
              </div>

              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">Service</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  refers to the Website.
                </p>
              </div>

              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">Service Provider</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analyzing how the Service is used.
                </p>
              </div>

              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">Usage Data</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).
                </p>
              </div>

              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">Website</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  refers to Upsellity Ai, accessible from <a href="https://www.upsellity.site/" className="text-indigo-600 hover:underline font-bold">https://www.upsellity.site/</a>
                </p>
              </div>

              <div className="bg-white border border-slate-200/55 p-4 rounded-2xl shadow-sm">
                <span className="font-bold text-slate-905 text-sm block mb-1">You</span>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="p-1.5 bg-orange-50 border border-orange-100/60 rounded-lg text-orange-500">
              <UserCheck className="w-4 h-4" />
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              Collecting and Using Your Personal Data
            </h2>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-900">Types of Data Collected</h3>

            <div className="space-y-4 pl-3">
              <div className="border-l-2 border-orange-500 pl-4 space-y-2">
                <h4 className="text-sm font-bold text-slate-950">Personal Data</h4>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
                  While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to: Usage Data.
                </p>
              </div>

              <div className="border-l-2 border-orange-500 pl-4 space-y-2 pt-2">
                <h4 className="text-sm font-bold text-slate-950">Usage Data</h4>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
                  Usage Data is collected automatically when using the Service. Usage Data may include information such as Your Device's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
                </p>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
                  When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.
                </p>
              </div>

              <div className="border-l-2 border-orange-500 pl-4 space-y-3 pt-2">
                <h4 className="text-sm font-bold text-slate-950">Tracking Technologies and Cookies</h4>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
                  We use Cookies and similar tracking technologies to track the activity on Our Service and store certain information.
                </p>

                <ul className="list-disc list-inside text-xs md:text-sm text-slate-600 space-y-2 pl-2 font-medium">
                  <li>
                    <span className="font-bold text-slate-900">Cookies or Browser Cookies:</span> A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies.
                  </li>
                  <li>
                    <span className="font-bold text-slate-900">Web Beacons:</span> Small electronic files that permit the Company to count users who have visited those pages or opened an email.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h3 className="text-lg font-bold text-slate-900">Use of Your Personal Data</h3>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">
              The Company may use Personal Data for the following purposes:
            </p>

            <div className="grid md:grid-cols-2 gap-4 pl-1">
              <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-xl">
                <span className="text-xs font-bold text-slate-900 block mb-1">To provide and maintain our Service</span>
                <span className="text-xs text-slate-600 leading-relaxed font-medium block">
                  including to monitor the usage of our Service.
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-xl">
                <span className="text-xs font-bold text-slate-900 block mb-1">To manage Your Account</span>
                <span className="text-xs text-slate-600 leading-relaxed font-medium block">
                  to manage Your registration as a user of the Service.
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-xl">
                <span className="text-xs font-bold text-slate-900 block mb-1">For the performance of a contract</span>
                <span className="text-xs text-slate-600 leading-relaxed font-medium block">
                  the development, compliance and undertaking of the purchase contract for the products or services You have purchased.
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-xl">
                <span className="text-xs font-bold text-slate-900 block mb-1">To contact You</span>
                <span className="text-xs text-slate-600 leading-relaxed font-medium block">
                  By email, telephone, SMS, or push notifications regarding updates or security communications.
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-xl md:col-span-2">
                <span className="text-xs font-bold text-slate-900 block mb-1">To provide You with news, special offers and general info</span>
                <span className="text-xs text-slate-600 leading-relaxed font-medium block">
                  about other goods, services and events we offer similar to those you are interested in.
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-xl">
                <span className="text-xs font-bold text-slate-900 block mb-1">To manage Your requests</span>
                <span className="text-xs text-slate-600 leading-relaxed font-medium block">
                  To attend and manage Your requests to Us.
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-xl">
                <span className="text-xs font-bold text-slate-900 block mb-1">For business transfers</span>
                <span className="text-xs text-slate-600 leading-relaxed font-medium block">
                  To evaluate or conduct a merger, divestiture, restructuring, or sale of assets.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="p-1.5 bg-emerald-50 border border-emerald-100/60 rounded-lg text-emerald-500">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              Retention and Transfer of Your Personal Data
            </h2>
          </div>

          <div className="space-y-4">
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-1">
              <span className="font-extrabold text-slate-800">Retention:</span> The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy.
            </p>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-1">
              <span className="font-extrabold text-slate-800">Transfer:</span> Your information, including Personal Data, is processed at the Company's operating offices and in any other places where the parties involved in the processing are located. Your consent to this Privacy Policy represents Your agreement to that transfer.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-4">
          <h2 className="text-lg md:text-xl font-bold text-slate-900">Delete Your Personal Data</h2>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-1">
            You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You. You may update, amend, or delete Your information at any time by signing in to Your Account or contacting Us directly.
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-4">
          <h2 className="text-lg md:text-xl font-bold text-slate-900">Security of Your Personal Data</h2>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-1">
            The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security.
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-4">
          <h2 className="text-lg md:text-xl font-bold text-slate-900">Children's Privacy</h2>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-1">
            Our Service does not address anyone under the age of 13. We do not knowingly collect personally identifiable information from anyone under the age of 13.
          </p>
        </section>

        {/* Section 7 */}
        <section className="space-y-4">
          <h2 className="text-lg md:text-xl font-bold text-slate-900">Changes to this Privacy Policy</h2>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium pl-1">
            We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
          </p>
        </section>

        {/* Section 8 */}
        <section className="bg-slate-950 text-white rounded-3xl p-6 md:p-8 space-y-4 shadow-xl border border-slate-900">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-xl text-orange-400">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h2 className="text-lg md:text-xl font-black text-white">Contact Us</h2>
          </div>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">
            If you have any questions about this Privacy Policy, You can contact Upsellity Ai.
          </p>
          <div className="text-xs text-slate-400 space-y-1 pt-1 font-mono">
            <p>Email: connect@upsellity.com</p>
            <p>Phone: <a href="tel:+919990606669" className="text-orange-400 hover:underline">+91-999-060-6669</a></p>
          </div>
        </section>
      </div>
    </div>
  );
}
