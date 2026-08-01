import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Rocket, Wrench, Zap, Shield, Star } from 'lucide-react';

type ChangeType = 'feature' | 'fix' | 'improvement' | 'security';

interface ChangeEntry {
  type: ChangeType;
  text: string;
}

interface ReleaseEntry {
  version: string;
  date: string;
  label?: string;
  labelColor?: string;
  summary: string;
  changes: ChangeEntry[];
}

const typeConfig: Record<ChangeType, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  feature: { label: 'New', color: 'text-purple-500', bg: 'bg-purple-500/10 border border-purple-500/20', icon: Star },
  fix: { label: 'Fix', color: 'text-amber-400', bg: 'bg-amber-500/10 border border-amber-500/20', icon: Wrench },
  improvement: { label: 'Improved', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border border-emerald-500/20', icon: Zap },
  security: { label: 'Security', color: 'text-rose-400', bg: 'bg-rose-500/10 border border-rose-500/20', icon: Shield },
};

const releases: ReleaseEntry[] = [
  {
    version: 'v1.2.1',
    date: 'March 15, 2025',
    label: 'Latest',
    labelColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    summary: 'Bug fixes and performance improvements following the v1.2 release.',
    changes: [
      { type: 'fix', text: 'Fixed GST report generation for datasets exceeding 10,000 entries.' },
      { type: 'fix', text: 'Resolved QR code rendering issue on certain laser printers.' },
      { type: 'improvement', text: 'Ledger search now returns results 3× faster using index caching.' },
      { type: 'improvement', text: 'Reduced app startup time by 40% on Windows.' },
    ],
  },
  {
    version: 'v1.2.0',
    date: 'February 1, 2025',
    summary: 'A major feature update introducing GSTR-3B exports, tag hierarchies, and a refreshed dark UI.',
    changes: [
      { type: 'feature', text: 'One-click GSTR-3B export in JSON and Excel formats.' },
      { type: 'feature', text: 'Tagging system now supports parent-child hierarchies for drill-down reports.' },
      { type: 'feature', text: 'New AI query: "Predict cash flow for next 30 days."' },
      { type: 'improvement', text: 'Dark mode contrast and typography refreshed across all screens.' },
      { type: 'fix', text: 'Fixed edge case where duplicate vouchers could be saved under concurrent edit.' },
      { type: 'security', text: 'Database encryption key derivation upgraded to Argon2id.' },
    ],
  },
  {
    version: 'v1.1.0',
    date: 'December 10, 2024',
    summary: 'Inventory management overhaul with multi-warehouse support and serial/batch tracking.',
    changes: [
      { type: 'feature', text: 'Multi-warehouse inventory with inter-warehouse transfer vouchers.' },
      { type: 'feature', text: 'Serial number and batch/lot tracking for eligible inventory items.' },
      { type: 'feature', text: 'CSV bank statement import with auto-matching to existing ledger entries.' },
      { type: 'improvement', text: 'Balance sheet and trial balance now render at real time (no refresh needed).' },
      { type: 'fix', text: 'Resolved incorrect opening balance carry-forward on new financial year creation.' },
    ],
  },
  {
    version: 'v1.0.0',
    date: 'November 29, 2024',
    label: 'Initial Release',
    labelColor: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    summary: 'The first public release of Mahetaji—a privacy-first, AI-powered accounting solution for modern small businesses.',
    changes: [
      { type: 'feature', text: 'Core accounting: ledger, trial balance, balance sheet, and P&L.' },
      { type: 'feature', text: 'AI-powered natural language query engine.' },
      { type: 'feature', text: 'GST invoice generation and GSTIN Mod-36 validation.' },
      { type: 'feature', text: 'QR code generation for every voucher and invoice.' },
      { type: 'feature', text: 'Offline-first encrypted local database (better-sqlite3 + SQLCipher).' },
      { type: 'feature', text: 'Dark mode-only interface with keyboard-first navigation.' },
    ],
  },
];

const ReleaseCard: React.FC<{ release: ReleaseEntry; index: number }> = ({ release, index }) => {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      className="border border-gray-100 dark:border-slate-700 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-sm"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
    >
      <button
        id={`changelog-${release.version.replace(/\./g, '-')}`}
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-4 px-6 py-5 text-left hover:bg-white transition-colors"
      >
        {/* Timeline dot */}
        <div className="w-3 h-3 rounded-full bg-purple-500 ring-4 ring-purple-500/10 flex-shrink-0" />

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-purple-500 font-bold text-lg">{release.version}</span>
            <span className="text-gray-500 dark:text-slate-400 text-sm">{release.date}</span>
            {release.label && (
              <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${release.labelColor}`}>
                {release.label}
              </span>
            )}
          </div>
          <p className="text-gray-600 dark:text-slate-300 text-sm mt-1 pr-4">{release.summary}</p>
        </div>

        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-gray-500 dark:text-slate-400 flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-gray-100 dark:border-slate-700">
              <ul className="mt-4 space-y-3">
                {release.changes.map((change, i) => {
                  const cfg = typeConfig[change.type];
                  const CfgIcon = cfg.icon;
                  return (
                    <li key={i} className="flex items-start gap-3">
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 mt-0.5 ${cfg.bg} ${cfg.color}`}>
                        <CfgIcon className="w-3 h-3" />
                        {cfg.label}
                      </span>
                      <span className="text-gray-700 dark:text-slate-200 text-sm leading-relaxed">{change.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Changelog: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-purple-500/10 rounded-xl border border-purple-500/20 flex items-center justify-center text-purple-500">
                <Rocket className="w-5 h-5" />
              </div>
              <span className="text-purple-500 font-semibold text-sm uppercase tracking-widest">Release Notes</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">Changelog</h1>
            <p className="text-lg text-gray-600 dark:text-slate-300 leading-relaxed">
              A full history of every release, feature addition, fix, and security update since launch.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Releases */}
      <section className="pb-24">
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
          {/* Legend */}
          <motion.div
            className="flex flex-wrap gap-3 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {(Object.entries(typeConfig) as [ChangeType, typeof typeConfig[ChangeType]][]).map(([, cfg]) => {
              const CfgIcon = cfg.icon;
              return (
                <span
                  key={cfg.label}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${cfg.bg} ${cfg.color}`}
                >
                  <CfgIcon className="w-3 h-3" />
                  {cfg.label}
                </span>
              );
            })}
          </motion.div>

          <div className="space-y-4">
            {releases.map((release, i) => (
              <ReleaseCard key={release.version} release={release} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Changelog;
