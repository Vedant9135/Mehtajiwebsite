import type React from 'react';
import { BookOpen, Package, FileBarChart, Calculator, Tags, Scale, ShoppingBag } from 'lucide-react';

export interface ViewModule {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  icon: React.ElementType;
  color: string;
  stats: string;
  tags: string[];
  benefits: string[];
  features: { title: string; body: string }[];
  screenshotAlt: string;
}

export const views: ViewModule[] = [
  {
    slug: 'accounting',
    title: 'Accounting',
    description: 'Keyboard-first voucher entry, ledger management, and Excel imports.',
    longDescription: 'Manage your entire financial lifecycle securely offline. From rapid keyboard-first data entry to importing opening balances from Excel, this view ensures your books are always accurate and up-to-date without needing cloud connectivity.',
    icon: BookOpen,
    color: 'bg-blue-500',
    stats: 'Offline Secure',
    tags: ['Ledger', 'Bookkeeping', 'Banking'],
    benefits: [
      'Save time with rapid, keyboard-first voucher entry.',
      'Secure all your financial data fully offline.',
      'Always know your financial standing with real-time balance sheets.'
    ],
    features: [
      { title: 'Offline Bookkeeping', body: 'Record daily expenses and generate vouchers rapidly using keyboard shortcuts.' },
      { title: 'Ledger Management', body: 'Easily create and manage account groups and ledgers with custom opening balances.' },
      { title: 'Excel Imports', body: 'Instantly bulk-import your entire ledger catalog from Excel.' }
    ],
    screenshotAlt: 'Accounting Dashboard'
  },
  {
    slug: 'inventory',
    title: 'Inventory',
    description: 'Track precise stock levels, manage daily rates, and monitor inward/outward history.',
    longDescription: 'Get complete visibility of your stock. Manage physical goods with precise inward and outward history tracking, set daily selling and tax rates, and easily import large catalogs from Excel.',
    icon: Package,
    color: 'bg-emerald-500',
    stats: 'Real-time Stock',
    tags: ['Stock', 'Alerts', 'Tracking'],
    benefits: [
      'Prevent stockouts with automated low-stock alerts.',
      'Track items precisely with batch and serial numbers.',
      'Import large product catalogs easily with smart Excel injection.'
    ],
    features: [
      { title: 'Detailed Item History', body: 'Track every unit from purchase to sale with complete chronological ledger histories per item.' },
      { title: 'Batch & Serial Tracking', body: 'Track every unit from purchase to sale with lot numbers.' },
      { title: 'Bulk Excel Import', body: 'Instantly bring in stock items and units via Excel with automatic reference mapping.' }
    ],
    screenshotAlt: 'Inventory Dashboard'
  },
  {
    slug: 'reports',
    title: 'Reports',
    description: 'Instant financial insights, P&L statements, and customizable print-ready reports.',
    longDescription: 'Turn raw numbers into clear decisions. Generate publication-ready financial statements like Balance Sheets and P&L completely offline.',
    icon: FileBarChart,
    color: 'bg-amber-500',
    stats: 'Visual Insights',
    tags: ['P&L', 'Balance Sheet', 'Graphs'],
    benefits: [
      'Make data-driven decisions with interactive charts.',
      'Easily share professional reports with stakeholders.',
      'Analyze data exactly how you need it with custom tags.'
    ],
    features: [
      { title: 'Advanced Reports', body: 'Balance sheets and profit & loss statements at a glance.' },
      { title: 'Financial Tagging', body: 'Organize transactions with custom tags for better filtering and analysis.' },
      { title: 'Print-Ready Formats', body: 'Generate and print beautiful, professional financial reports directly from your desktop.' }
    ],
    screenshotAlt: 'Reports Dashboard'
  },
  {
    slug: 'taxation',
    title: 'Taxation (GST)',
    description: 'Offline GSTIN validation (Mod-36), GSTR reports, and compliance tracking.',
    longDescription: 'Ensure error-free tax filing with built-in validation. Capture tax at every transaction and easily generate GSTR-ready reports using official Mod-36 checksum verification.',
    icon: Calculator,
    color: 'bg-rose-500',
    stats: 'GST Compliant',
    tags: ['GSTR', 'Reports', 'Compliance'],
    benefits: [
      'Avoid scrutiny notices with official Mod-36 GSTIN verification.',
      'Save time on tax filing with one-click GSTR generation.',
      'Never miss input tax credits with auto-reconciled registers.'
    ],
    features: [
      { title: 'GST Verification', body: 'Verify GSTINs instantly with official Mod-36 checksum algorithm.' },
      { title: 'GSTR Ready', body: 'Generate GSTR-1, GSTR-2, and GSTR-3B reports with one click.' },
      { title: 'Offline Compliance', body: 'Safely calculate and track your tax liabilities completely offline without exposing business data.' }
    ],
    screenshotAlt: 'Taxation Dashboard'
  },
  {
    slug: 'tag-management',
    title: 'Tag Management',
    description: 'Comprehensive physical jewelry inventory tracking with Web NFC and barcode generation.',
    longDescription: 'Manage the entire lifecycle of a jewelry tag, from creation to sale or cancellation. Categorize by groups and products, generate barcodes instantly, and use the Stock Audit mode to reconcile physical tags via mobile camera or NFC.',
    icon: Tags,
    color: 'bg-pink-500',
    stats: 'NFC & Barcode',
    tags: ['Inventory', 'NFC', 'Audits'],
    benefits: [
      'Stop losing inventory with robust digital tracking.',
      'Perform stock audits in minutes instead of days using NFC.',
      'Seamlessly link bulk metal to individual retail tags.'
    ],
    features: [
      { title: 'Web NFC Integration', body: 'Read and batch-write data directly to physical NFC chips embedded in your jewelry tags.' },
      { title: 'Stock Audit', body: 'Scan tags rapidly via mobile camera or attached NFC reader to reconcile expected active stock.' },
      { title: 'Consignment & Leases', body: 'Lease tags to third parties, generating Consignment Vouchers while keeping track of out-of-store inventory.' },
      { title: 'Exchange Integration', body: 'Link new tags to Material Exchange Vouchers to reconcile bulk fine metal into trackable retail items.' },
    ],
    screenshotAlt: 'Tag Management Dashboard'
  },
  {
    slug: 'material-exchange',
    title: 'Material Exchange',
    description: 'Specialized B2B ledger tracking bulk fine metal (Gold/Silver) and currency balances with creditors.',
    longDescription: 'A complex transaction engine designed for suppliers, artisans, and wholesalers. Handle metal receipts and issues with automatic fine calculations, manage monetary payments and Jama (deposits), and track separate fine and rupee closing balances in real time.',
    icon: Scale,
    color: 'bg-yellow-500',
    stats: 'B2B Ledgers',
    tags: ['Gold/Silver', 'Creditors', 'Fine Balance'],
    benefits: [
      'Eliminate accounting errors with separate fine metal and rupee tracking.',
      'Handle complex multi-leg transactions in a single unified voucher.',
      'Instantly know exact metal liabilities and assets with any B2B creditor.'
    ],
    features: [
      { title: 'Dual Balance Sheet', body: 'Tracks both Fine Metal Balance and Rupee Balance concurrently. Know exactly who owes you metal or cash.' },
      { title: 'Complex Exchange Vouchers', body: 'Split entry forms handle item purchases, item issues, incoming deposits, and outgoing payments in one voucher.' },
      { title: 'Purity & Touch Percent', body: 'Calculates fine weight based on gross/net quantities, purity, and additional touch/plus percentages.' }
    ],
    screenshotAlt: 'Material Exchange Dashboard'
  },
  {
    slug: 'order-view',
    title: 'Order View',
    description: 'Manage custom customer orders from initial advance receipts to final invoicing and settlement.',
    longDescription: 'Track B2C or custom B2B orders seamlessly. Create advance receipts for estimated items and deposits, then fulfill the order by finalizing the exact issue weights, capturing any old metal returns, and settling the final payable amount.',
    icon: ShoppingBag,
    color: 'bg-blue-500',
    stats: 'Bespoke Orders',
    tags: ['Advances', 'Invoicing', 'Fulfillment'],
    benefits: [
      'Keep custom orders organized and never lose track of customer deposits.',
      'Simplify complex settlements involving old metal returns and advances.',
      'Improve shop floor efficiency with printable order slips.'
    ],
    features: [
      { title: 'Advance vs Final Invoicing', body: 'Separate workflows for capturing the initial customer request/deposit and the final fulfillment/tax invoice.' },
      { title: 'Valuation Settlement', body: 'Automatically subtracts the fine value of advance metal, payments, and returned items from the final issue value.' },
      { title: 'Old Metal Returns', body: 'Customers can return old jewelry at the time of delivery, with the fine equivalent automatically deducted from their bill.' }
    ],
    screenshotAlt: 'Order View Dashboard'
  }
];
