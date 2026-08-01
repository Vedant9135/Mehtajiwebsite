import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot } from 'lucide-react';
import AppIcon from '../assets/Appicon.png';

const useCases = [
  { query: "Show low stock alerts", result: "Alert: 'Wireless Mouse' (4) and 'HDMI Cable' (8)" },
  { query: "Summary of sales this week", result: "Total: ₹4.2L. Top day: Friday (+12% vs last week)" },
];

const Hero: React.FC = () => {
  const [currentCase, setCurrentCase] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [showResult, setShowResult] = useState(false);
  const [os, setOs] = useState<'mac' | 'windows'>('windows');

  useEffect(() => {
    const platform = navigator.platform.toLowerCase();
    if (platform.includes('mac')) {
      setOs('mac');
    } else {
      setOs('windows');
    }
  }, []);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const targetQuery = useCases[currentCase].query;

    if (isTyping) {
      if (displayText.length < targetQuery.length) {
        timeout = setTimeout(() => {
          setDisplayText(targetQuery.slice(0, displayText.length + 1));
        }, 50);
      } else {
        // Finished typing, wait then show result
        timeout = setTimeout(() => {
          setIsTyping(false);
          setShowResult(true);
        }, 600);
      }
    } else if (showResult) {
      // Show result for a while, then reset
      timeout = setTimeout(() => {
        setShowResult(false);
        // Wait a bit before clearing text
        setTimeout(() => {
          setDisplayText("");
          setCurrentCase((prev) => (prev + 1) % useCases.length);
          setIsTyping(true);
        }, 500)
      }, 3500);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isTyping, showResult, currentCase]);

  return (
    <section id="download" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-white dark:bg-slate-900">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gray-50 dark:bg-slate-800 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[100px] rounded-full pointer-events-none" />


      <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

          {/* Text Content */}
          <motion.div
            className="lg:w-1/2 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-4 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full"
            >
              <span className="text-purple-500 text-xs sm:text-sm font-bold tracking-wide uppercase">Your 100% Secure Offline ERP</span>
            </motion.div>

            <div className="relative z-20 flex flex-col items-center lg:items-start w-full">
              {/* Doodle element */}
              <div className="transform rotate-[-4deg] font-dancing font-medium text-3xl sm:text-4xl md:text-5xl text-gray-800 dark:text-slate-100 whitespace-nowrap z-30 mb-8 lg:mb-4 lg:self-end">
                <div className="text-center lg:text-right mb-1 md:mb-2">Unlock true <span className="relative inline-block"><span className="absolute inset-0 bg-red-400/50 -skew-x-12 transform rounded-md -z-10 h-[80%] mt-2 lg:mt-3"></span>performance</span></div>
                <div className="text-center lg:text-right">with the <span className="relative inline-block"><span className="absolute inset-0 bg-purple-400/50 -skew-x-12 transform rounded-md -z-10 h-[80%] mt-2 lg:mt-3"></span>Simplicity</span></div>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-gray-900 dark:text-white mb-6 leading-tight text-center lg:text-left w-full">
                The All-in-One <br className="hidden md:block"/> <span className="text-purple-500">Business Desktop App.</span>
              </h1>
            </div>

            <p className="text-lg md:text-xl text-gray-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed relative z-10">
              Accounting, inventory management, taxation, and custom tag generation—all in one place. Your data is 100% encrypted, works completely offline, and never leaves your computer. Connect seamlessly via our Mobile App on the same WiFi.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start relative">
              <div className="px-6 py-3 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-500 font-bold uppercase tracking-widest animate-pulse">
                Pre-Launch Phase
              </div>
              {/* <div className="hidden lg:block absolute -top-12 left-[200px] pointer-events-none">
                <svg width="60" height="60" viewBox="0 0 100 100" fill="none" className="text-fuchsia-800/70 transform rotate-12">
                   <path d="M10,10 Q60,10 80,80" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none" />
                   <path d="M60,80 L80,80 L80,60" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </div> */}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-gray-600 dark:text-slate-300 font-medium">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Native Windows
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Native macOS
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Local WiFi Sync
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span> 100% Offline*
              </span>
            </div>
          </motion.div>

          {/* Visual / 3D Element */}
          <motion.div
            className="lg:w-1/2 w-full perspective-1000 relative"
            initial={{ opacity: 0, rotateX: 20, y: 50 }}
            animate={{ opacity: 1, rotateX: 10, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            style={{ perspective: '1200px' }}
          >
            <motion.div
              className="relative w-full aspect-[16/10] bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-gray-200 dark:border-slate-700 overflow-hidden group transform transition-transform hover:rotate-x-0 duration-700 ease-out"
              animate={{ rotateY: -12, rotateX: 10 }}
              whileHover={{ rotateY: 0, rotateX: 0, scale: 1.02 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Fake UI Header */}
              <div className="h-10 bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 flex items-center px-4 gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="mx-auto w-1/3 h-5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded text-xs flex items-center justify-center text-gray-400 font-medium">
                  Mahetaji
                </div>
              </div>

              {/* Fake UI Content - App Mockup */}
              <div className="h-full w-full relative overflow-hidden bg-gray-50/50">
                {/* GST Doodle */}
                {/* <div className="absolute top-1/4 right-2 md:right-10 z-30 transform rotate-12 font-handwriting text-xl md:text-4xl text-purple-500 pointer-events-none opacity-80">
                  <div className="relative">
                    GST <br/> compliant
                    <span className="absolute -top-2 md:-top-4 -left-2 md:-left-4 text-2xl md:text-4xl font-sans font-bold">+</span>
                    <span className="absolute -bottom-2 md:-bottom-4 right-4 md:right-8 text-lg md:text-2xl font-sans font-bold">+</span>
                  </div>
                </div> */}

                {/* Blurred Background Layer */}
                {/* Blurred Background Layer */}
                <div className="absolute inset-0 p-4 flex flex-col blur-[2px] opacity-80">
                  {/* Fake Top Bar */}
                  <div className="flex justify-between items-start w-full mb-4 relative">
                    <div className="w-20 h-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg"></div>
                    <div className="flex flex-col items-center absolute left-1/2 -translate-x-1/2">
                      <div className="w-10 h-10 bg-white dark:bg-slate-900 rounded-full shadow-md shadow-indigo-500/20 mb-1.5 flex items-center justify-center">
                        <img src={AppIcon} alt="Mahetaji Logo" className="w-8 h-8 object-cover rounded-full" />
                      </div>
                      <div className="w-16 h-2.5 bg-indigo-600 rounded mb-1"></div>
                      <div className="w-24 h-1.5 bg-gray-400 rounded"></div>
                    </div>
                    <div className="flex gap-1.5">
                       <div className="w-6 h-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg"></div>
                       <div className="w-6 h-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg"></div>
                       <div className="w-6 h-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg"></div>
                    </div>
                  </div>

                  {/* Main Content Layout */}
                  <div className="flex gap-3 flex-1 overflow-hidden mt-6">
                    {/* Left Side (Wide cards) */}
                    <div className="flex-1 flex flex-col gap-3">
                      {/* Cash/Bank Balances */}
                      <div className="w-full h-20 bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm p-3 flex flex-col justify-center">
                         <div className="w-24 h-1.5 bg-gray-300 rounded mb-3"></div>
                         <div className="flex justify-between mb-2"><div className="w-20 h-2 bg-gray-200 dark:bg-slate-700 rounded"></div><div className="w-12 h-2 bg-gray-200 dark:bg-slate-700 rounded"></div></div>
                         <div className="flex justify-between"><div className="w-20 h-2 bg-gray-200 dark:bg-slate-700 rounded"></div><div className="w-12 h-2 bg-gray-200 dark:bg-slate-700 rounded"></div></div>
                      </div>
                      {/* Business Volume */}
                      <div className="w-full flex gap-2">
                         <div className="flex-1 h-10 bg-blue-50 rounded-xl border border-blue-100"></div>
                         <div className="flex-1 h-10 bg-indigo-50 rounded-xl border border-indigo-100"></div>
                         <div className="flex-1 h-10 bg-red-50 rounded-xl border border-red-100"></div>
                         <div className="flex-1 h-10 bg-emerald-50 rounded-xl border border-emerald-100"></div>
                      </div>
                      {/* Chart */}
                      <div className="w-full flex-1 bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm relative overflow-hidden">
                        <div className="absolute top-3 left-3 w-20 h-1.5 bg-gray-300 rounded mb-3"></div>
                        <div className="absolute bottom-0 left-0 right-0 h-12 flex items-end justify-between px-2 pb-1 gap-0.5 opacity-40">
                          {[40, 60, 45, 70, 50, 80, 65, 85, 75, 90].map((h, i) => (
                            <div key={i} className="w-full bg-purple-500/30 rounded-t-sm" style={{ height: `${h}%` }}></div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Side (Sidebar menu) */}
                    <div className="w-[30%] flex flex-col h-[60%]">
                       {[
                         "bg-blue-500", "bg-orange-500", "bg-emerald-500", 
                         "bg-purple-500", "bg-teal-500", "bg-pink-500"
                       ].map((color, i) => (
                         <div key={i} className="w-full flex-1 bg-white dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm flex items-center px-2 gap-2">
                           <div className={`w-4 h-4 ${color} rounded-md`}></div>
                           <div className="w-10 h-1.5 bg-gray-300 rounded"></div>
                         </div>
                       ))}
                    </div>
                  </div>
                </div>

                {/* AI Command Center Overlay - Sharp */}
                <div className="absolute inset-0 z-20 flex items-center justify-center p-8">
                  <div className="w-full max-w-md">

                    {/* Result Card */}
                    <AnimatePresence>
                      {showResult && (
                        <motion.div
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border border-gray-200 dark:border-slate-700 rounded-2xl p-4 shadow-xl mb-4"
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-2 h-2 mt-2 rounded-full bg-green-500 flex-shrink-0" />
                            <div>
                              <div className="text-xs text-purple-500 mb-1 uppercase tracking-wider font-bold">AI Insight</div>
                              <p className="text-gray-800 dark:text-slate-100 text-sm font-medium leading-relaxed">
                                {useCases[currentCase].result}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border border-gray-200 dark:border-slate-700 rounded-2xl shadow-2xl p-2 flex items-center gap-3 mb-4 ring-4 ring-purple-500/10">
                      <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white flex-shrink-0 shadow-sm">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="flex-1 font-mono text-sm text-gray-800 dark:text-slate-100 font-medium">
                        {displayText}
                        {isTyping && <span className="animate-pulse text-purple-500">|</span>}
                      </div>
                      <div className="p-2 bg-purple-500 rounded-full cursor-pointer hover:bg-purple-600 transition-colors">
                        <Send className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>

            <div className="absolute -bottom-10 left-10 right-10 h-10 bg-black/10 blur-2xl rounded-[100%] transform scale-y-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;