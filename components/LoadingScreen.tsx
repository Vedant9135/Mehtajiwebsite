import React, { useEffect, useState } from 'react';
import AppIcon from '../assets/Appicon.png';

interface LoadingScreenProps {
  /** Name of the company being loaded, shown as subtitle */
  companyName?: string;
}

const MESSAGES = [
  'Loading your data...',
  'Decrypting records...',
  'Preparing workspace...',
  'Almost ready...',
];

export const LoadingScreen: React.FC<LoadingScreenProps & { fullScreen?: boolean }> = ({
  companyName,
  fullScreen = true
}) => {
  const [msgIndex, setMsgIndex] = useState(0);

  // Cycle through status messages every 900ms
  useEffect(() => {
    const id = setInterval(() => {
      setMsgIndex(prev => (prev + 1) % MESSAGES.length);
    }, 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={`${fullScreen ? 'fixed inset-0 z-[9999]' : 'w-full h-full min-h-[400px] rounded-3xl'} 
        flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 animate-fade-in`}
    >
      {/* Glow ring */}
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-[2rem] blur-2xl bg-indigo-400/30 dark:bg-indigo-600/20 scale-110 animate-pulse" />
        <div className="relative inline-flex items-center justify-center bg-white dark:bg-transparent rounded-[2rem] shadow-2xl shadow-indigo-400/40 dark:shadow-indigo-900/60">
          <img src={AppIcon} alt="Mahetaji" className={`object-cover rounded-[2rem] ${fullScreen ? 'w-24 h-24' : 'w-16 h-16'}`} />
        </div>
      </div>

      {/* App name */}
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mb-1">
        Mahetaji
      </h1>

      {/* Company name */}
      {companyName && (
        <p className="text-sm font-medium text-indigo-500 dark:text-indigo-400 mb-8">
          {companyName}
        </p>
      )}

      {/* Bouncing Multi-Graph Animation */}
      <div className="relative flex flex-col items-center justify-center mb-6 mt-6 h-24">
        
        {/* Bouncing Container */}
        <div className="relative w-14 h-14 z-10" style={{ animation: 'graph-bounce 1s infinite' }}>
          
          {/* 1. Pie Chart Card */}
          <div className="absolute inset-0 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden" style={{ animation: 'show-graph-1 4s infinite step-end' }}>
            <div className="w-8 h-8 rounded-full" style={{ background: 'conic-gradient(#6366f1 0deg 120deg, #d946ef 120deg 240deg, #38bdf8 240deg 360deg)', animation: 'spin 0.5s linear infinite' }} />
            <div className="absolute w-3 h-3 bg-white dark:bg-slate-800 rounded-full" />
          </div>

          {/* 2. Bar Chart Card */}
          <div className="absolute inset-0 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 flex items-end justify-center gap-1 pb-2" style={{ animation: 'show-graph-2 4s infinite step-end' }}>
            <div className="w-2 bg-fuchsia-500 rounded-t-sm" style={{ animation: 'bar-b1 0.4s infinite alternate ease-in-out' }} />
            <div className="w-2 bg-indigo-500 rounded-t-sm" style={{ animation: 'bar-b2 0.5s infinite alternate ease-in-out' }} />
            <div className="w-2 bg-sky-500 rounded-t-sm" style={{ animation: 'bar-b3 0.3s infinite alternate ease-in-out' }} />
          </div>

          {/* 3. Line Chart Card */}
          <div className="absolute inset-0 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center p-2" style={{ animation: 'show-graph-3 4s infinite step-end' }}>
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
              <path d="M 0 80 L 30 30 L 60 60 L 100 20" fill="none" stroke="#10b981" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'line-wiggle 0.5s infinite alternate ease-in-out' }} />
            </svg>
          </div>

          {/* 4. Scatter/Bubble Chart Card */}
          <div className="absolute inset-0 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700" style={{ animation: 'show-graph-4 4s infinite step-end' }}>
            <div className="absolute bottom-2 left-2 w-3 h-3 rounded-full bg-amber-500" style={{ animation: 'bubble-1 0.4s infinite alternate ease-in-out' }} />
            <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-rose-500" style={{ animation: 'bubble-2 0.5s infinite alternate-reverse ease-in-out' }} />
            <div className="absolute top-4 left-5 w-2 h-2 rounded-full bg-indigo-500" style={{ animation: 'bubble-3 0.3s infinite alternate ease-in-out' }} />
          </div>
        </div>

        {/* Ground Shadow for 3D bounce effect */}
        <div className="w-10 h-1.5 bg-slate-300 dark:bg-slate-800 rounded-full mt-2" style={{ animation: 'shadow-scale 1s infinite' }} />
      </div>

      {/* Cycling status message */}
      <p
        key={msgIndex}
        className="text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wide animate-fade-in"
      >
        {MESSAGES[msgIndex]}
      </p>

      <style>{`
        /* Core Bounce & Sequence Animations */
        @keyframes graph-bounce {
          0%, 100% { transform: translateY(0) scaleY(0.9); animation-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1); }
          50% { transform: translateY(-40px) scaleY(1.05); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
        }
        @keyframes shadow-scale {
          0%, 100% { transform: scale(1); opacity: 0.8; animation-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1); }
          50% { transform: scale(0.3); opacity: 0.1; animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
        }
        
        /* Visibility Cycling (1s bounce * 4 graphs = 4s loop) */
        @keyframes show-graph-1 { 0%, 100% { opacity: 1; } 25%, 50%, 75% { opacity: 0; } }
        @keyframes show-graph-2 { 0%, 50%, 75%, 100% { opacity: 0; } 25% { opacity: 1; } }
        @keyframes show-graph-3 { 0%, 25%, 75%, 100% { opacity: 0; } 50% { opacity: 1; } }
        @keyframes show-graph-4 { 0%, 25%, 50%, 100% { opacity: 0; } 75% { opacity: 1; } }

        /* Internal Graph Micro-Animations */
        @keyframes bar-b1 { 0% { height: 30%; } 100% { height: 80%; } }
        @keyframes bar-b2 { 0% { height: 80%; } 100% { height: 40%; } }
        @keyframes bar-b3 { 0% { height: 50%; } 100% { height: 90%; } }
        
        @keyframes line-wiggle {
          0% { transform: translateY(8px) scaleY(0.7); }
          100% { transform: translateY(-8px) scaleY(1.3); }
        }

        @keyframes bubble-1 { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(8px, -12px) scale(1.6); } }
        @keyframes bubble-2 { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(-10px, 12px) scale(0.7); } }
        @keyframes bubble-3 { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(10px, 5px) scale(1.5); } }
      `}</style>
    </div>
  );
};
