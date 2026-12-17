import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Linkedin, Target, Flame } from 'lucide-react';
import founderImage from '../assets/images/regenerated_image_1780309659365.jpg';

export default function AboutUsSection({ isPrimaryHeading = false, h1Override }: { isPrimaryHeading?: boolean; h1Override?: string }) {
  return (
    <div className="relative overflow-hidden w-full">
      {/* Animated decorative ambient background glows for a deep floating parallax effect */}
      <motion.div 
        animate={{ 
          y: [0, 30, 0],
          x: [0, -20, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 9, 
          ease: "easeInOut" 
        }}
        className="absolute right-[-100px] bottom-[-100px] w-[500px] h-[500px] bg-orange-100/30 rounded-full blur-[120px] pointer-events-none -z-10" 
      />
      <motion.div 
        animate={{ 
          y: [0, -35, 0],
          x: [0, 25, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 11, 
          ease: "easeInOut" 
        }}
        className="absolute left-[-150px] top-[-100px] w-[500px] h-[500px] bg-purple-100/30 rounded-full blur-[120px] pointer-events-none -z-10" 
      />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-black bg-[#fff8f2] border border-[#ffe8d9] px-4.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-[0_2px_12px_rgba(255,140,0,0.04)]">
            <Sparkles className="w-3.5 h-3.5 text-[#e23632] animate-pulse" />
            <span className="bg-gradient-to-r from-[#582eb9] via-[#e23632] to-[#ea580c] bg-clip-text text-transparent py-0.5">Who We Are</span>
          </span>
          {isPrimaryHeading ? (
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4 animate-fade-in">
              {h1Override?.trim() || 'About Us'}
            </h1>
          ) : (
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4 animate-fade-in">
              About Us
            </h2>
          )}
          <p className="text-xs text-slate-500 max-w-lg mx-auto font-medium leading-relaxed">
            Our professional pedigree, engineering vision, and values powering enterprise D2C conversion infrastructure.
          </p>
        </div>

        <div className="space-y-8 w-full">
          {/* Top Full Width Box: How it all started */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            whileHover={{ 
              y: -4, 
              boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.04)",
              borderColor: "rgba(249, 115, 22, 0.15)"
            }}
            className="bg-slate-50/60 border border-slate-200/50 rounded-[32px] p-8 md:p-10 relative overflow-hidden group hover:bg-slate-50 transition-all duration-300 w-full"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-2 h-7 bg-orange-500 rounded-full" />
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  How it all started
                </h3>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 md:gap-8 mt-2">
                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-normal">
                  UpsellityAI helps high-growth D2C and ecommerce brands convert more shoppers through intelligent personalization, automated upsells, AI-powered recommendations, dynamic promotions, and one-click checkout experiences.
                </p>

                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-normal">
                  Backed by 20+ years of combined expertise across D2C, growth marketing, product engineering, and commerce technology, we've built a platform designed to maximize revenue without adding complexity.
                </p>

                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-normal">
                  Today, merchants use Upsellity to test faster, personalize deeper, and scale revenue through a single enterprise-grade Conversion Operating System.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bottom 2-Column Grid */}
          <div className="grid lg:grid-cols-12 gap-8 items-stretch w-full">
            {/* Left Column: Meet Our Founder HERO CARD */}
            <div className="lg:col-span-4 flex">
              <motion.div 
                initial={{ opacity: 0, scale: 0.98, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100, damping: 15 }}
                whileHover={{ 
                  y: -12, 
                  boxShadow: "0 30px 60px -15px rgba(10, 102, 194, 0.25)"
                }}
                className="w-full bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-white rounded-[32px] p-5 md:p-6 shadow-xl border border-slate-800/80 relative overflow-hidden flex flex-col justify-between h-full"
              >
                {/* Decorative radial vector lights for high contrast depth with floating movement */}
                <motion.div 
                  animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
                  transition={{ type: "tween", duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" 
                />
                <motion.div 
                  animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.2, 0.15] }}
                  transition={{ type: "tween", duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                  className="absolute bottom-[-100px] left-[-100px] w-48 h-48 bg-indigo-550/20 rounded-full blur-3xl pointer-events-none" 
                />

                <div>
                  <div className="flex gap-3.5 items-center mb-4">
                    {/* Glowing custom photo container with hover feedback */}
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 2 }}
                      className="w-14 h-14 rounded-xl overflow-hidden shadow-xl relative border border-orange-500/40 shrink-0 cursor-pointer transition-all duration-300"
                    >
                      <img 
                        src={founderImage} 
                        alt="Vaibhav Pratap Singh" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 right-0 bg-[#0a66c2] text-white p-0.5 rounded-tl-md flex items-center justify-center shadow-md">
                        <Linkedin className="w-2.5 h-2.5 fill-white text-white" />
                      </div>
                    </motion.div>
                    <div>
                      <h4 className="text-xl font-black text-white leading-tight">Vaibhav Pratap Singh</h4>
                      <p className="text-[10.5px] text-orange-400 font-extrabold uppercase tracking-widest mt-0.5">Our Founder</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest opacity-80">Academic credentials</p>
                      <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs font-semibold text-slate-200 flex items-center gap-2">
                        Alumnus of IIT Delhi & ISB Hyderabad
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest opacity-80">Digital Marketing Leadership</p>
                      <p className="text-xs text-slate-300 leading-normal">
                        Held senior digital marketing and growth-scaling leadership roles at iconic brands:
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        <span className="px-2 py-0.5 bg-white/5 hover:bg-white/10 transition border border-white/10 rounded-md text-[10px] font-black text-orange-400 tracking-wider">JioHotstar</span>
                        <span className="px-2 py-0.5 bg-white/5 hover:bg-white/10 transition border border-white/10 rounded-md text-[10px] font-black text-purple-400 tracking-wider">Blinkit</span>
                        <span className="px-2 py-0.5 bg-white/5 hover:bg-white/10 transition border border-white/10 rounded-md text-[10px] font-black text-pink-400 tracking-wider">JioCinema</span>
                        <span className="px-2 py-0.5 bg-white/5 hover:bg-white/10 transition border border-white/10 rounded-md text-[10px] font-black text-emerald-400 tracking-wider">Freecharge</span>
                        <span className="px-2 py-0.5 bg-white/5 hover:bg-white/10 transition border border-white/10 rounded-md text-[10px] font-black text-slate-300 tracking-wider">Publicis</span>
                        <span className="px-2 py-0.5 bg-white/5 hover:bg-white/10 transition border border-white/10 rounded-md text-[10px] font-black text-teal-400 tracking-wider">Voot</span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest opacity-80">Growth Consulting</p>
                      <p className="text-xs text-slate-300 leading-normal">
                        💼 Collaborated with over <span className="font-extrabold text-white">50+ marketing brands</span> on high-growth and conversion strategies.
                      </p>
                      <p className="text-xs text-slate-300 leading-normal pt-1">
                        Managing a full-service media agency <span className="font-extrabold text-white">ADVRTIS</span>, delivering end-to-end marketing solutions, integrated campaigns, growth strategies for leading brands across every major channel.
                      </p>
                    </div>
                  </div>
                </div>

                {/* direct LinkedIn navigate button */}
                <div className="pt-4 mt-4 border-t border-white/10">
                  <motion.a
                    href="https://in.linkedin.com/in/vaibhavsinghthakur"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03, boxShadow: "0 10px 25px -5px rgba(10, 102, 194, 0.5)" }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 bg-[#0a66c2] hover:bg-[#004b93] text-white font-black text-xs rounded-xl transition cursor-pointer"
                  >
                    <Linkedin className="w-4 h-4 shrink-0 fill-white text-white animate-pulse" />
                    Meet Our Founder
                  </motion.a>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Mission, Vision, Values horizontally inside rows */}
            <div className="lg:col-span-8 flex flex-col gap-6 justify-between">
              {/* Mission */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ x: 4, shadow: "0 10px 30px -10px rgba(0,0,0,0.04)" }}
                className="bg-slate-50/70 border border-slate-200/50 rounded-[28px] p-6 hover:shadow-md hover:bg-white transition-all duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center gap-6"
              >
                <div className="flex items-center gap-4 shrink-0 sm:w-1/4">
                  <div className="w-12 h-12 bg-orange-100/65 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-slate-900 leading-tight">Our Mission</h4>
                    <p className="text-[10px] text-orange-600 font-extrabold uppercase tracking-wide mt-0.5">Democratise</p>
                  </div>
                </div>
                <div className="space-y-1.5 sm:border-l sm:border-slate-200/60 sm:pl-6 flex-1">
                  <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-semibold">
                    To democratize enterprise-grade conversion technology for every Shopify brand.
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    We enable merchants to personalize, test, optimize, and scale every customer interaction through AI-powered, no-code experiences that drive measurable revenue growth.
                  </p>
                </div>
              </motion.div>

              {/* Vision */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.15 }}
                whileHover={{ x: 4, shadow: "0 10px 30px -10px rgba(0,0,0,0.04)" }}
                className="bg-slate-50/70 border border-slate-200/50 rounded-[28px] p-6 hover:shadow-md hover:bg-white transition-all duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center gap-6"
              >
                <div className="flex items-center gap-4 shrink-0 sm:w-1/4">
                  <div className="w-12 h-12 bg-purple-100/65 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-slate-900 leading-tight">Our Vision</h4>
                    <p className="text-[10px] text-purple-600 font-extrabold uppercase tracking-wide mt-0.5">Operating System</p>
                  </div>
                </div>
                <div className="space-y-1.5 sm:border-l sm:border-slate-200/60 sm:pl-6 flex-1">
                  <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-semibold">
                    To build the world's most intelligent Conversion Operating System for commerce.
                  </p>
                  <p className="text-xs text-slate-550 leading-relaxed font-medium">
                    A future where every shopper journey is dynamically optimized in real time, helping brands maximize revenue, customer satisfaction, and lifetime value through intelligent automation.
                  </p>
                </div>
              </motion.div>

              {/* Our Values */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ x: 4 }}
                className="bg-slate-50/75 border border-slate-200/50 rounded-[28px] p-6 flex flex-col sm:flex-row sm:items-center gap-6"
              >
                <div className="flex items-center gap-4 shrink-0 sm:w-1/4">
                  <div className="w-12 h-12 bg-blue-100/65 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                    <Flame className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-slate-900 leading-tight">Our Values</h4>
                    <p className="text-[10px] text-blue-600 font-extrabold uppercase tracking-wide mt-0.5">GROWTH</p>
                  </div>
                </div>
                
                <div className="sm:border-l sm:border-slate-200/60 sm:pl-6 flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex gap-2.5 items-start">
                    <span className="text-sm mt-0.5">🎯</span>
                    <div>
                      <h5 className="text-xs font-black text-slate-900">Data-Driven Precision</h5>
                      <p className="text-[10.5px] text-slate-550 leading-relaxed mt-0.5">AI proving incrementality at every lift.</p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <span className="text-sm mt-0.5">⚡</span>
                    <div>
                      <h5 className="text-xs font-black text-slate-900">Effortless Delivery</h5>
                      <p className="text-[10.5px] text-slate-550 leading-relaxed mt-0.5">No commerce disruption during syncs.</p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <span className="text-xs mt-0.5">🤝</span>
                    <div>
                      <h5 className="text-xs font-black text-slate-900">Merchant Growth</h5>
                      <p className="text-[10.5px] text-slate-550 leading-relaxed mt-0.5">Elite client excellence and support.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
