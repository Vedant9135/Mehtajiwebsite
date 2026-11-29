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
    <section id="download" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-white dark:bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none"></div>
      <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

          {/* Text Content */}
          <div className="lg:w-5/12 text-left z-20">

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.1] w-full">
              Run your entire retail business securely on Easiest Platform.
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-lg leading-relaxed">
              Mahetaji replaces disjointed tools with a single native application. Integrated accounting, live inventory, and direct barcode generation—all without exposing your data to the cloud.
            </p>
          </div>

          {/* Visual / Mockup Element */}
          <div className="lg:w-7/12 w-full relative z-20 mt-12 lg:mt-0" style={{ perspective: 1200 }}>
            <motion.div 
              className="relative w-full aspect-[16/10] bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl shadow-slate-200/50 dark:shadow-neutral-700/50"
              initial={{ opacity: 0, y: 40, rotateX: 12, rotateY: -8, rotateZ: 2 }}
              animate={{ opacity: 1, y: 0, rotateX: 12, rotateY: -8, rotateZ: 2 }}
              transition={{ duration: 1, type: "spring", bounce: 0.4 }}
              whileHover={{ rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1.05, y: -10 }}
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
              <div className="h-full w-full relative overflow-hidden bg-gray-50/50 dark:bg-transparent">
                {/* Blurred Background Layer */}
                <div className="absolute inset-0 p-4 flex flex-col blur-[2px] opacity-80">
                  {/* Fake Top Bar */}
                  <div className="flex justify-between items-start w-full mb-4 relative">
                    <div className="w-20 h-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 "></div>
                    <div className="flex flex-col items-center absolute left-1/2 -translate-x-1/2">
                      <div className="w-10 h-10 bg-white dark:bg-slate-900 rounded-full shadow-md shadow-blue-500/20 mb-1.5 flex items-center justify-center overflow-hidden">
                        <img src={AppIcon} alt="Mahetaji Logo" className="w-8 h-8 object-cover rounded-full" />
                      </div>
                      <div className="w-16 h-2.5 bg-blue-600 rounded mb-1"></div>
                      <div className="w-24 h-1.5 bg-gray-400 rounded"></div>
                    </div>
                    <div className="flex gap-1.5">
                       <div className="w-6 h-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-md"></div>
                       <div className="w-6 h-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-md"></div>
                       <div className="w-6 h-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-md"></div>
                    </div>
                  </div>

                  {/* Main Content Layout */}
                  <div className="flex gap-3 flex-1 overflow-hidden mt-6">
                    {/* Left Side (Wide cards) */}
                    <div className="flex-1 flex flex-col gap-3">
                      {/* Cash/Bank Balances */}
                      <div className="w-full h-20 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-700 shadow-sm p-3 flex flex-col justify-center rounded-xl">
                         <div className="w-24 h-1.5 bg-gray-300 rounded mb-3"></div>
                         <div className="flex justify-between mb-2"><div className="w-20 h-2 bg-gray-200 dark:bg-slate-700 rounded"></div><div className="w-12 h-2 bg-gray-200 dark:bg-slate-700 rounded"></div></div>
                         <div className="flex justify-between"><div className="w-20 h-2 bg-gray-200 dark:bg-slate-700 rounded"></div><div className="w-12 h-2 bg-gray-200 dark:bg-slate-700 rounded"></div></div>
                      </div>
                      {/* Business Volume */}
                      <div className="w-full flex gap-2">
                         <div className="flex-1 h-10 bg-blue-50 border border-blue-100 rounded-md"></div>
                         <div className="flex-1 h-10 bg-blue-50 border border-blue-100 rounded-md"></div>
                         <div className="flex-1 h-10 bg-red-50 border border-red-100 rounded-md"></div>
                         <div className="flex-1 h-10 bg-emerald-50 border border-emerald-100 rounded-md"></div>
                      </div>
                      {/* Chart */}
                      <div className="w-full flex-1 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-700 shadow-sm relative overflow-hidden rounded-xl">
                        <div className="absolute top-3 left-3 w-20 h-1.5 bg-gray-300 rounded mb-3"></div>
                        <div className="absolute bottom-0 left-0 right-0 h-12 flex items-end justify-between px-2 pb-1 gap-0.5 opacity-40">
                          {[40, 60, 45, 70, 50, 80, 65, 85, 75, 90].map((h, i) => (
                            <div key={i} className="w-full bg-blue-500/30 rounded-t-sm" style={{ height: `${h}%` }}></div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Side (Sidebar menu) */}
                    <div className="w-[30%] flex flex-col h-[60%]">
                       {[
                         "bg-blue-500", "bg-orange-500", "bg-emerald-500", 
                         "bg-blue-500", "bg-teal-500", "bg-pink-500"
                       ].map((color, i) => (
                         <div key={i} className="w-full flex-1 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-700 shadow-sm flex items-center px-2 gap-2 rounded-lg">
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
                            <div className="w-2 h-2 mt-2  bg-green-500 flex-shrink-0" />
                            <div>
                              <div className="text-xs text-blue-500 mb-1 uppercase tracking-wider font-bold">AI Insight</div>
                              <p className="text-gray-800 dark:text-slate-100 text-sm font-medium leading-relaxed">
                                {useCases[currentCase].result}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border border-gray-200 dark:border-slate-700 rounded-2xl shadow-2xl p-2 flex items-center gap-3 mb-4 ring-4 ring-blue-500/10">
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white flex-shrink-0 shadow-sm">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="flex-1 font-mono text-sm text-gray-800 dark:text-slate-100 font-medium">
                        {displayText}
                        {isTyping && <span className="animate-pulse text-blue-500">|</span>}
                      </div>
                      <div className="p-2 bg-blue-500 rounded-full cursor-pointer hover:bg-blue-600 transition-colors">
                        <Send className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;