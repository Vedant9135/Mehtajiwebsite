import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Book, Settings, FileText, Layers, Download, ShieldCheck,
  ChevronRight, Search, ArrowRight, HelpCircle
} from 'lucide-react';

interface DocSection {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  articles: { title: string; slug: string; badge?: string }[];
}

const docSections: DocSection[] = [
  {
    id: 'getting-started',
    icon: Book,
    title: 'Getting Started',
    description: 'Install Mahetaji, create your first company, and record your first transaction.',
    articles: [
      { title: 'System Requirements', slug: 'system-requirements' },
      { title: 'Installing Mahetaji', slug: 'installation' },
      { title: 'Creating Your First Company', slug: 'first-company' },
      { title: 'Understanding the Dashboard', slug: 'dashboard-overview' },
      { title: 'Keyboard Shortcuts Reference', slug: 'keyboard-shortcuts', badge: 'Popular' },
    ],
  },
  {
    id: 'accounting',
    icon: Layers,
    title: 'Accounting & Ledger',
    description: 'Manage ledgers, vouchers, journal entries, and reconciliation.',
    articles: [
      { title: 'Chart of Accounts Setup', slug: 'chart-of-accounts' },
      { title: 'Recording Vouchers', slug: 'vouchers', badge: 'Popular' },
      { title: 'Bank Reconciliation', slug: 'reconciliation' },
      { title: 'Opening Balance Entry', slug: 'opening-balance' },
      { title: 'AI-powered Auto-categorisation', slug: 'ai-categorisation', badge: 'AI' },
    ],
  },
  {
    id: 'gst',
    icon: FileText,
    title: 'GST & Taxation',
    description: 'GST invoices, GSTIN verification, GSTR report generation, and e-invoice setup.',
    articles: [
      { title: 'GST Invoice Setup', slug: 'gst-invoice-setup' },
      { title: 'GSTIN Verification (Mod-36)', slug: 'gstin-verification' },
      { title: 'Generating GSTR-1', slug: 'gstr1' },
      { title: 'Generating GSTR-3B', slug: 'gstr3b', badge: 'New' },
      { title: 'E-Invoice & E-Way Bill', slug: 'einvoice' },
    ],
  },
  {
    id: 'inventory',
    icon: Layers,
    title: 'Inventory Management',
    description: 'Multi-warehouse stock, batch/serial tracking, and reorder point configuration.',
    articles: [
      { title: 'Adding Stock Items', slug: 'stock-items' },
      { title: 'Multi-Warehouse Setup', slug: 'multi-warehouse' },
      { title: 'Batch & Serial Tracking', slug: 'batch-tracking' },
      { title: 'Low-Stock Alerts', slug: 'low-stock-alerts' },
      { title: 'Inter-warehouse Transfers', slug: 'transfers' },
    ],
  },
  {
    id: 'reports',
    icon: FileText,
    title: 'Reports & Export',
    description: 'Generate P&L, balance sheets, day books, and custom reports.',
    articles: [
      { title: 'Profit & Loss Statement', slug: 'pl-report' },
      { title: 'Balance Sheet', slug: 'balance-sheet' },
      { title: 'Day Book & Cash Book', slug: 'day-book' },
      { title: 'Exporting to PDF / Excel', slug: 'export' },
      { title: 'Scheduled Reports', slug: 'scheduled-reports', badge: 'New' },
    ],
  },
  {
    id: 'settings',
    icon: Settings,
    title: 'Settings & Configuration',
    description: 'Company settings, user accounts, backups, and data migration.',
    articles: [
      { title: 'Company Profile Setup', slug: 'company-profile' },
      { title: 'User Roles & Permissions', slug: 'user-roles' },
      { title: 'Automated Backups', slug: 'backups' },
      { title: 'Data Import from Tally', slug: 'tally-migration', badge: 'Popular' },
      { title: 'Licence Activation', slug: 'licence' },
    ],
  },
  {
    id: 'security',
    icon: ShieldCheck,
    title: 'Security & Privacy',
    description: 'Local encryption, audit logs, and our privacy-first architecture explained.',
    articles: [
      { title: 'How We Protect Your Data', slug: 'data-protection' },
      { title: 'Local Encryption (SQLCipher)', slug: 'encryption' },
      { title: 'Audit Trail', slug: 'audit-trail' },
      { title: 'GDPR & Data Residency', slug: 'gdpr' },
    ],
  },
  {
    id: 'download',
    icon: Download,
    title: 'Downloads & Updates',
    description: 'Version history, update process, and offline update instructions.',
    articles: [
      { title: 'Current Release Notes', slug: 'release-notes' },
      { title: 'How to Update', slug: 'update' },
      { title: 'Beta Program', slug: 'beta', badge: 'Soon' },
    ],
  },
];

const badgeColors: Record<string, string> = {
  Popular: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  New: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  AI: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
  Soon: 'text-gray-600 dark:text-slate-300 bg-slate-500/10 border-slate-500/20',
};

const Documentation: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = query.trim().length > 1
    ? docSections
        .map((section) => ({
          ...section,
          articles: section.articles.filter(
            (a) =>
              a.title.toLowerCase().includes(query.toLowerCase()) ||
              section.title.toLowerCase().includes(query.toLowerCase())
          ),
        }))
        .filter((s) => s.articles.length > 0)
    : docSections;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-36 pb-16 bg-gray-50 dark:bg-slate-800 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">Documentation</h1>
            <p className="text-lg text-gray-600 dark:text-slate-300 mb-8">
              Everything you need to install, configure, and master Mahetaji.
            </p>

            {/* Search */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-slate-400 w-5 h-5 pointer-events-none" />
              <input
                id="docs-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search documentation…"
                className="w-full bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl py-4 pl-12 pr-4 text-gray-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-shadow"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sections Grid */}
      <section className="py-16">
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <HelpCircle className="w-10 h-10 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-slate-300">No results found for "<span className="text-gray-900 dark:text-white">{query}</span>"</p>
              <button onClick={() => setQuery('')} className="mt-4 text-purple-500 hover:text-purple-500 text-sm transition-colors">
                Clear search
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((section, i) => {
              const SectionIcon = section.icon;
              return (
                <motion.div
                  key={section.id}
                  className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-sm rounded-2xl p-6 hover:border-purple-500/30 hover:bg-white/50 dark:hover:bg-slate-800/50 transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="w-12 h-12 bg-purple-500/10 rounded-xl border border-purple-500/20 flex items-center justify-center text-purple-500 mb-4">
                    <SectionIcon className="w-6 h-6" />
                  </div>
                  <h2 className="text-gray-900 dark:text-white font-bold text-lg mb-1">{section.title}</h2>
                  <p className="text-gray-600 dark:text-slate-300 text-sm mb-5 leading-relaxed">{section.description}</p>

                  <ul className="space-y-2">
                    {section.articles.map((article) => (
                      <li key={article.slug}>
                        {/* Articles link to /documentation/:section/:slug — shown as coming soon */}
                        <button
                          className="w-full flex items-center justify-between gap-2 text-left text-sm text-gray-700 dark:text-slate-200 hover:text-purple-500 transition-colors group py-0.5"
                          onClick={() => {}}
                          title="Documentation articles coming soon"
                        >
                          <span className="flex items-center gap-2">
                            <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                            {article.title}
                          </span>
                          {article.badge && (
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border flex-shrink-0 ${badgeColors[article.badge] ?? ''}`}>
                              {article.badge}
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Help Footer */}
      <section className="pb-20">
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
          <motion.div
            className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm rounded-2xl p-8 flex flex-col md:flex-row items-center gap-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex-1">
              <h2 className="text-gray-900 dark:text-white font-bold text-xl mb-2">Can't find what you're looking for?</h2>
              <p className="text-gray-600 dark:text-slate-300 text-sm">
                Our support team is ready to help you get the most out of Mahetaji.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link
                to="/#support"
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple-500 hover:bg-purple-500/90 text-gray-900 dark:text-white font-semibold rounded-xl transition-colors text-sm"
              >
                Contact Support <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/changelog"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 text-gray-900 dark:text-white font-semibold rounded-xl border border-slate-600 transition-colors text-sm"
              >
                View Changelog
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Documentation;
