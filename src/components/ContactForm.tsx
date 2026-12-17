import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { 
  Mail, Phone, Building, User, CheckCircle2, AlertCircle, 
  ChevronDown, ArrowRight, Sparkles, Check, Flame, X
} from 'lucide-react';

interface CountryCode {
  code: string;
  flag: string;
  name: string;
  regex: RegExp;
  error: string;
  placeholder: string;
}

const COUNTRIES: CountryCode[] = [
  { code: '+91', flag: '🇮🇳', name: 'India', regex: /^[6-9]\d{9}$/, error: 'Please enter a valid 10-digit Indian mobile number.', placeholder: 'Enter your phone number' },
  { code: '+1', flag: '🇺🇸', name: 'United States', regex: /^[2-9]\d{9}$/, error: 'Please enter a valid 10-digit US phone number.', placeholder: 'Enter your phone number' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom', regex: /^7\d{9}$|^[1-6]\d{8,9}$/, error: 'Please enter a valid UK phone number.', placeholder: 'Enter your phone number' },
  { code: '+61', flag: '🇦🇺', name: 'Australia', regex: /^4\d{8}$|^[2-37-8]\d{8}$/, error: 'Please enter a valid 9-digit Australian phone number.', placeholder: 'Enter your phone number' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore', regex: /^[89]\d{7}$/, error: 'Please enter a valid 8-digit Singapore mobile number.', placeholder: 'Enter your phone number' },
  { code: '+971', flag: '🇦🇪', name: 'United Arab Emirates', regex: /^5\d{8}$/, error: 'Please enter a valid 9-digit UAE mobile number.', placeholder: 'Enter your phone number' },
  { code: '+1', flag: '🇨🇦', name: 'Canada', regex: /^[2-9]\d{9}$/, error: 'Please enter a valid 10-digit Canadian phone number.', placeholder: 'Enter your phone number' }
];

const FREE_EMAIL_DOMAINS = [
  'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 
  'aol.com', 'icloud.com', 'zoho.com', 'mail.com', 
  'protonmail.com', 'yandex.com', 'gmx.com', 'live.com'
];

interface ProgressiveContactFormProps {
  onClose?: () => void;
}

export default function ProgressiveContactForm({ onClose }: ProgressiveContactFormProps = {}) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);

  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [activeError, setActiveError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [backendError, setBackendError] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const selectCountry = (country: CountryCode) => {
    setSelectedCountry(country);
    setIsDropdownOpen(false);
    setActiveError(null);
  };

  const validateCurrentStep = (targetStep: number): boolean => {
    setActiveError(null);

    if (targetStep === 1) {
      if (!name.trim()) {
        setActiveError('Name is required');
        return false;
      }
      if (name.trim().length < 2) {
        setActiveError('Please enter your full name (minimum 2 characters).');
        return false;
      }
    }

    if (targetStep === 2) {
      const cleanPhone = phoneNumber.replace(/[\s-()]/g, '');
      if (!cleanPhone) {
        setActiveError('Phone number is required');
        return false;
      }
      if (!selectedCountry.regex.test(cleanPhone)) {
        setActiveError(selectedCountry.error);
        return false;
      }
    }

    if (targetStep === 3) {
      if (!companyName.trim()) {
        setActiveError('Website URL is required');
        return false;
      }
      const urlVal = companyName.trim();
      const urlRegex = /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/;
      if (!urlRegex.test(urlVal)) {
        setActiveError('Please enter a valid website URL (e.g. www.yourbrand.com or https://yourbrand.com)');
        return false;
      }
    }

    if (targetStep === 4) {
      if (!email.trim()) {
        setActiveError('Email is required');
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setActiveError('Please enter a valid email address.');
        return false;
      }
      const domain = email.split('@')[1]?.toLowerCase();
      if (FREE_EMAIL_DOMAINS.includes(domain)) {
        setActiveError('Please provide an official business email address (e.g., name@yourcompany.com).');
        return false;
      }
    }

    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep(step)) return;

    if (step < 4) {
      setDirection(1);
      setStep(prev => prev + 1);
    } else {
      submitForm();
    }
  };

  const submitForm = async () => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setBackendError('');

    const formattedPhone = `${selectedCountry.code} ${phoneNumber.trim()}`;
    const nowIso = new Date().toISOString();

    const sheetPayload = {
      name: name.trim(),
      Name: name.trim(),
      "Full Name": name.trim(),
      phone: formattedPhone,
      Phone: formattedPhone,
      "Mobile Number": formattedPhone,
      email: email.trim(),
      Email: email.trim(),
      "Email Address": email.trim(),
      company: companyName.trim(),
      Company: companyName.trim(),
      companyName: companyName.trim(),
      "Company Name": companyName.trim(),
      "Store Name": companyName.trim(),
      recipient: 'connect@upsellity.com',
      timestamp: nowIso,
      Timestamp: nowIso,
      type: "contact_form",
      spreadsheetUrl: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
      spreadsheet_url: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
      sheetUrl: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
      sheet_url: "https://docs.google.com/spreadsheets/d/1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk/edit?gid=0#gid=0",
      spreadsheetId: "1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk",
      spreadsheet_id: "1ROjpPuu5ahD0SiUaL9y47WG218L4A_7LtnR2_mzJePk"
    };

    showToast("Starting submission routing...", "info");

    try {
      await addDoc(collection(db, 'contact_submissions'), {
        ...sheetPayload,
        createdAt: serverTimestamp(),
        createdAtIso: nowIso
      });
    } catch (fsErr) {
      console.warn("[ContactForm] Firestore storage notice:", fsErr);
    }

    let isPrimarySuccessful = false;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sheetPayload)
      });

      if (response.ok) {
        isPrimarySuccessful = true;
        setSubmitStatus('success');
        showToast("Lead captured & routed successfully!", "success");
      } else {
        let errorMsg = 'Failed to submit the form.';
        try {
          const contentType = response.headers.get('content-type');
          if (contentType && contentType.includes('application/json')) {
            const data = await response.json();
            errorMsg = data.error || errorMsg;
          } else {
            const text = await response.text();
            errorMsg = text || `Server returned status ${response.status}`;
          }
        } catch {
          errorMsg = `Server error code ${response.status}`;
        }
        throw new Error(errorMsg);
      }
    } catch (primaryErr: any) {
      console.warn("[ContactForm] Primary server endpoint /api/contact is unavailable or failed:", primaryErr.message || primaryErr);
    }

    const scriptUrl = "https://script.google.com/macros/s/AKfycbwbMz1oitH6gA0AXm1xrT-K45BZQVylizYGwEtXlPII2SLQ4pkM2xxzi_4uIhXTshHgjw/exec";
    showToast("Routing data directly to Google Sheets...", "info");

    try {
      const directResponse = await fetch(scriptUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sheetPayload)
      });

      if (directResponse.ok) {
        isPrimarySuccessful = true;
        setSubmitStatus('success');
        showToast("Lead submitted & synchronized successfully!", "success");
      } else {
        throw new Error(`Google Sheets script returned status ${directResponse.status}`);
      }
    } catch {
      try {
        await fetch(scriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify(sheetPayload)
        });

        isPrimarySuccessful = true;
        setSubmitStatus('success');
        showToast("Lead captured & synchronized successfully!", "success");
      } catch {
        if (!isPrimarySuccessful) {
          setSubmitStatus('error');
          setBackendError("Failed to route data to either primary server or fallback Google Sheets backend.");
          showToast("Failed to sync your request. No network connection.", "error");
        }
      }
    }

    setIsSubmitting(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleReset = () => {
    setName('');
    setCompanyName('');
    setEmail('');
    setPhoneNumber('');
    setStep(1);
    setDirection(1);
    setSubmitStatus('idle');
    setActiveError(null);
  };

  const jumpToStep = (target: number) => {
    if (target < step) {
      setDirection(-1);
      setActiveError(null);
      setStep(target);
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 150 : -150,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 350, damping: 30 },
        opacity: { duration: 0.25 }
      }
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -150 : 150,
      opacity: 0,
      transition: {
        x: { type: 'spring' as const, stiffness: 350, damping: 30 },
        opacity: { duration: 0.2 }
      }
    })
  };

  const progressPercent = Math.min(((step - 1) / 3) * 100, 100);

  return (
    <div 
      id="progressive-contact-card"
      className="w-full max-w-2xl mx-auto px-6 md:px-8 py-10 bg-slate-950 text-white rounded-[32px] border border-slate-800 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] font-sans relative overflow-hidden"
    >
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      {onClose && (
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/80 relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-black text-orange-400">
              Contact Sales
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact form"
            className="p-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div id="progressive-progress-header" className="mb-8 relative z-10">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
          <span id="progressive-step-label" className="uppercase tracking-wider flex items-center gap-1.5 font-bold">
            <Flame className="w-3.5 h-3.5 fill-orange-400 text-orange-400" /> Step {step} of 4
          </span>
          <span id="progressive-percentage-label">{Math.round((step / 4) * 100)}% Complete</span>
        </div>
        <div className="w-full h-2 bg-slate-900 border border-slate-800/80 rounded-full overflow-hidden">
          <motion.div 
            id="progressive-bar-fill"
            className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
            animate={{ width: `${progressPercent === 0 ? 5 : progressPercent}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          />
        </div>
      </div>

      {step > 1 && submitStatus !== 'success' && (
        <motion.div 
          id="progressive-summary-hud"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-3.5 bg-slate-900/60 border border-slate-800/60 rounded-2xl flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-300 items-center relative z-10"
        >
          <span className="font-bold text-orange-400 text-[10px] uppercase tracking-wider">In Progress:</span>
          
          {name && (
            <button 
              id="summary-btn-step-1"
              type="button"
              onClick={() => jumpToStep(1)}
              className="flex items-center gap-1 hover:text-orange-400 transition cursor-pointer font-medium text-slate-300"
            >
              <Check className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span className="text-slate-500 font-bold">Name:</span>
              <span className="underline decoration-slate-800 underline-offset-2">{name}</span>
            </button>
          )}

          {step > 2 && phoneNumber && (
            <button 
              id="summary-btn-step-2"
              type="button"
              onClick={() => jumpToStep(2)}
              className="flex items-center gap-1 hover:text-orange-400 transition cursor-pointer font-medium text-slate-300"
            >
              <Check className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span className="text-slate-500 font-bold">Phone:</span>
              <span className="underline decoration-slate-800 underline-offset-2">{selectedCountry.code} {phoneNumber}</span>
            </button>
          )}

          {step > 3 && companyName && (
            <button 
              id="summary-btn-step-3"
              type="button"
              onClick={() => jumpToStep(3)}
              className="flex items-center gap-1 hover:text-orange-400 transition cursor-pointer font-medium text-slate-300"
            >
              <Check className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span className="text-slate-500 font-bold">Website:</span>
              <span className="underline decoration-slate-800 underline-offset-2 max-w-[124px] truncate">{companyName}</span>
            </button>
          )}
        </motion.div>
      )}

      <AnimatePresence mode="wait" custom={direction}>
        {submitStatus === 'success' ? (
          <motion.div
            key="success-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-6 space-y-6 relative z-10"
          >
            <div className="w-20 h-20 bg-emerald-950/40 text-emerald-400 rounded-[24px] flex items-center justify-center mx-auto shadow-inner border border-emerald-800/30">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>
            <div className="space-y-2">
              <h4 id="success-header-title" className="text-2xl font-black text-white tracking-tight">Thanks for Sharing your details</h4>
              <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed font-medium">
                We have successfully secure-routed your details to <span className="font-semibold text-orange-400">connect@upsellity.com</span>. Our deployment engineer will email you within the next couple of hours.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4.5 max-w-sm mx-auto text-left text-xs text-slate-300 space-y-2 relative z-10">
              <div className="flex gap-2 justify-between">
                <span className="font-semibold text-slate-500 text-[10px] uppercase">Merchant</span>
                <span className="font-bold text-white">{name}</span>
              </div>
              <div className="flex gap-2 justify-between">
                <span className="font-semibold text-slate-500 text-[10px] uppercase">Domain</span>
                <span className="font-bold text-white">{companyName}</span>
              </div>
              <div className="flex gap-2 justify-between">
                <span className="font-semibold text-slate-500 text-[10px] uppercase">Official Route</span>
                <span className="font-mono text-orange-400">{email}</span>
              </div>
              <div className="flex gap-2 justify-between">
                <span className="font-semibold text-slate-500 text-[10px] uppercase">Secure Ph</span>
                <span className="font-bold text-slate-300">{selectedCountry.code} {phoneNumber}</span>
              </div>
            </div>

            <button
              id="btn-submit-another"
              onClick={handleReset}
              className="px-6 py-3.5 text-xs font-bold text-white bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition rounded-xl cursor-pointer shadow-[0_4px_12px_rgba(239,68,68,0.2)] hover:shadow-[0_6px_16px_rgba(239,68,68,0.3)] hover:-translate-y-0.5 active:translate-y-0 duration-150 inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" /> Submit Another Message
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={`step-${step}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="focus:outline-none relative z-10"
          >
            {submitStatus === 'error' && (
              <div className="bg-rose-950/40 border border-rose-900/50 p-4 rounded-xl flex items-start gap-3 text-rose-200 mb-6">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
                <div className="text-xs">
                  <p className="font-extrabold text-rose-300">Routing Failure</p>
                  <p className="mt-0.5 text-rose-400">{backendError}</p>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4" onKeyDown={handleKeyDown}>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-orange-400 flex items-center gap-1.5 leading-none">
                    <User className="w-3.5 h-3.5" /> Personalized Lead Setup
                  </span>
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">
                    What is your name?
                  </h3>
                </div>
                
                <div className="flex items-center gap-3 border-b-2 border-slate-800 focus-within:border-orange-500 transition-colors duration-200 pb-1">
                  <input
                    type="text"
                    id="progressive-input-name"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (activeError) setActiveError(null);
                    }}
                    className="w-full bg-transparent py-4 text-base md:text-xl font-medium text-white focus:outline-none placeholder-slate-600"
                  />
                  <button
                    id="progressive-next-btn"
                    type="button"
                    onClick={handleNext}
                    disabled={isSubmitting}
                    title="Next step"
                    className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white shadow-[0_4px_14px_rgba(249,115,22,0.35)] hover:shadow-[0_6px_22px_rgba(249,115,22,0.5)] active:scale-95 hover:scale-105 transition-all cursor-pointer flex items-center justify-center shrink-0 disabled:opacity-50 select-none my-1"
                  >
                    <ArrowRight className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4" onKeyDown={handleKeyDown}>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-orange-400 flex items-center gap-1.5 leading-none">
                    <Phone className="w-3.5 h-3.5" /> Direct Phone / WhatsApp
                  </span>
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">
                    What is your mobile / WhatsApp number?
                  </h3>
                </div>
                
                <div className="flex items-center gap-2 border-b-2 border-slate-800 focus-within:border-orange-500 transition-colors duration-200 pb-1 relative">
                  <div className="relative" ref={dropdownRef}>
                    <button
                      id="dropdown-trigger-country"
                      type="button"
                      onClick={toggleDropdown}
                      className="flex items-center gap-1.5 py-4 px-2 hover:bg-slate-900 rounded-xl transition cursor-pointer select-none text-base md:text-lg text-slate-200 font-medium whitespace-nowrap focus:outline-none"
                    >
                      <span className="text-lg leading-none">{selectedCountry.flag}</span>
                      <span className="font-semibold">{selectedCountry.code}</span>
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    </button>

                    {isDropdownOpen && (
                      <div className="absolute top-full left-0 mt-2 bg-slate-900 border border-slate-800 rounded-2xl shadow-[0_16px_36px_rgba(0,0,0,0.5)] z-50 py-2 w-56 max-h-56 overflow-y-auto">
                        {COUNTRIES.map((ct) => (
                          <button
                            key={ct.name}
                            id={`country-opt-${ct.name.toLowerCase().replace(/ /g, '-')}`}
                            type="button"
                            onClick={() => selectCountry(ct)}
                            className="w-full flex items-center gap-2.5 px-3 py-2.5 text-xs hover:bg-slate-800 text-left text-slate-300 hover:text-white transition font-medium"
                          >
                            <span className="text-base">{ct.flag}</span>
                            <span className="flex-1 truncate">{ct.name}</span>
                            <span className="text-slate-500 font-mono text-[10px] shrink-0 font-bold">{ct.code}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <input
                    type="text"
                    id="progressive-input-phone"
                    placeholder={selectedCountry.placeholder}
                    value={phoneNumber}
                    onChange={(e) => {
                      setPhoneNumber(e.target.value);
                      if (activeError) setActiveError(null);
                    }}
                    className="w-full bg-transparent py-4 text-base md:text-xl font-medium text-white focus:outline-none placeholder-slate-600"
                  />

                  <button
                    id="progressive-next-btn"
                    type="button"
                    onClick={handleNext}
                    disabled={isSubmitting}
                    title="Next step"
                    className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white shadow-[0_4px_14px_rgba(249,115,22,0.35)] hover:shadow-[0_6px_22px_rgba(249,115,22,0.5)] active:scale-95 hover:scale-105 transition-all cursor-pointer flex items-center justify-center shrink-0 disabled:opacity-50 select-none my-1"
                  >
                    <ArrowRight className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4" onKeyDown={handleKeyDown}>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-orange-400 flex items-center gap-1.5 leading-none">
                    <Building className="w-3.5 h-3.5" /> D2C Website URL
                  </span>
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">
                    Enter your D2C website URL
                  </h3>
                </div>
                
                <div className="flex items-center gap-3 border-b-2 border-slate-800 focus-within:border-orange-500 transition-colors duration-200 pb-1">
                  <input
                    type="text"
                    id="progressive-input-company"
                    placeholder="e.g. www.yourbrand.com or https://yourbrand.com"
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      if (activeError) setActiveError(null);
                    }}
                    className="w-full bg-transparent py-4 text-base md:text-xl font-medium text-white focus:outline-none placeholder-slate-600"
                  />
                  <button
                    id="progressive-next-btn"
                    type="button"
                    onClick={handleNext}
                    disabled={isSubmitting}
                    title="Next step"
                    className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white shadow-[0_4px_14px_rgba(249,115,22,0.35)] hover:shadow-[0_6px_22px_rgba(249,115,22,0.5)] active:scale-95 hover:scale-105 transition-all cursor-pointer flex items-center justify-center shrink-0 disabled:opacity-50 select-none my-1"
                  >
                    <ArrowRight className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4" onKeyDown={handleKeyDown}>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-orange-400 flex items-center gap-1.5 leading-none">
                    <Mail className="w-3.5 h-3.5" /> Official Business Route
                  </span>
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">
                    What is your official business email?
                  </h3>
                </div>
                
                <div className="flex items-center gap-3 border-b-2 border-slate-800 focus-within:border-orange-500 transition-colors duration-200 pb-1">
                  <input
                    type="email"
                    id="progressive-input-email"
                    placeholder="Enter business email (e.g., name@brand.com)"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (activeError) setActiveError(null);
                    }}
                    className="w-full bg-transparent py-4 text-base md:text-xl font-medium text-white focus:outline-none placeholder-slate-600"
                  />
                  <button
                    id="progressive-next-btn"
                    type="button"
                    onClick={handleNext}
                    disabled={isSubmitting}
                    title="Submit"
                    className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white shadow-[0_4px_14px_rgba(249,115,22,0.35)] hover:shadow-[0_6px_22px_rgba(249,115,22,0.5)] active:scale-95 hover:scale-105 transition-all cursor-pointer flex items-center justify-center shrink-0 disabled:opacity-50 select-none my-1"
                  >
                    {isSubmitting ? (
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    ) : (
                      <Check className="w-5 h-5 text-white" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {activeError && (
              <motion.div 
                id="progressive-validation-alert"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs font-bold text-rose-400 mt-3 flex items-center gap-1.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{activeError}</span>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className={`fixed bottom-6 right-6 z-[9999] p-4.5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-3 border backdrop-blur-md text-xs font-bold leading-normal tracking-wide transition-all ${
              toast.type === 'success' 
                ? 'bg-emerald-950/95 border-emerald-500/30 text-emerald-200' 
                : toast.type === 'error'
                ? 'bg-rose-950/95 border-rose-500/30 text-rose-200'
                : 'bg-slate-900/95 border-slate-800 text-orange-400'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
            ) : toast.type === 'error' ? (
              <AlertCircle className="w-4.5 h-4.5 text-rose-400 shrink-0" />
            ) : (
              <Sparkles className="w-4.5 h-4.5 text-orange-400 shrink-0 animate-pulse" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
