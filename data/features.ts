import type React from 'react';
import { BookOpen, Package, ClipboardList, FileBarChart, Tags, CheckCircle, QrCode, Calculator, Scale, ShoppingBag, Smartphone, Landmark } from 'lucide-react';

export interface Feature {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  icon: React.ElementType;
  color: string;
  stats: string;
  tags: string[];
  highlights: { title: string; body: string }[];
  screenshotAlt: string;
}

export const features: Feature[] = [
  {
    slug: 'smart-accounting',
    title: 'Smart Accounting',
    description: 'Automated ledger entries and real-time balance updates. AI categorizes your transactions instantly.',
    longDescription:
      "Mahetaji's Smart Accounting engine automatically classifies every transaction, maintains your ledger in real time, and flags anomalies before they become problems. No more end-of-month reconciliation marathons — your books are always up to date.",
    icon: BookOpen,
    color: 'bg-indigo-500',
    stats: 'Automated',
    tags: ['AI', 'Ledger', 'Real-time'],
    highlights: [
      { title: 'Auto-categorisation', body: 'AI learns from your past entries and categorises new ones with 97% accuracy, right out of the box.' },
      { title: 'Real-time Balance Sheet', body: 'Every entry is posted instantly. Trial balance, balance sheet, and P&L update without a page reload.' },
      { title: 'Smart Reconciliation', body: 'Match bank statements to ledger entries in seconds with fuzzy-match technology.' },
      { title: 'Audit Trail', body: 'Every change is logged with user, timestamp, and reason — fully compliant with Indian audit standards.' },
    ],
    screenshotAlt: 'Smart Accounting Dashboard',
  },
  {
    slug: 'inventory-management',
    title: 'Inventory Management',
    description: 'Track stock levels, set low-stock alerts, and manage multiple warehouses with ease.',
    longDescription:
      "From raw materials to finished goods, Mahetaji gives you complete visibility across every warehouse or store location. Set reorder points, track lot and batch numbers, and never run out of critical stock again.",
    icon: Package,
    color: 'bg-emerald-500',
    stats: 'Multi-Warehouse',
    tags: ['Stock', 'Alerts', 'Tracking'],
    highlights: [
      { title: 'Multi-location Stock', body: 'Manage inventory across unlimited warehouses, branches, or retail counters from one screen.' },
      { title: 'Low-Stock Alerts', body: 'Define per-item reorder points, and get notified before you run dry — never miss a sale.' },
      { title: 'Batch & Serial Tracking', body: 'Track every unit from purchase to sale with lot numbers, expiry dates, and serial tracking.' },
      { title: 'Valuation Methods', body: 'Switch between FIFO, LIFO, and weighted average valuation at the category level.' },
    ],
    screenshotAlt: 'Inventory Management Screen',
  },
  {
    slug: 'bookkeeping',
    title: 'Effortless Bookkeeping',
    description: 'Record daily expenses and income in seconds. Generate vouchers automatically.',
    longDescription:
      "Designed for small business owners and accountants alike, Mahetaji's bookkeeping module lets you record transactions at lightning speed using keyboard shortcuts, duplicate-entry safety checks, and smart autocomplete.",
    icon: ClipboardList,
    color: 'bg-cyan-500',
    stats: 'Fast Entry',
    tags: ['Expenses', 'Vouchers', 'Daily'],
    highlights: [
      { title: 'Keyboard-first Design', body: 'Tab through every field without touching the mouse. Record 50 entries in the time it takes others to open their app.' },
      { title: 'Auto Voucher Generation', body: 'Sales receipts, payment vouchers, and journals are generated and numbered automatically.' },
      { title: 'Duplicate Guard', body: 'Built-in duplicate detection warns you before you accidentally post the same bill twice.' },
      { title: 'Bank Statement Import', body: 'Import CSV bank statements and let Mahetaji match and post them in bulk.' },
    ],
    screenshotAlt: 'Bookkeeping Entry Screen',
  },
  {
    slug: 'advanced-reports',
    title: 'Advanced Reports',
    description: 'Visual financial insights, balance sheets, and profit & loss statements at a glance.',
    longDescription:
      "Turn raw numbers into clear decisions. Mahetaji's reporting engine generates publication-ready financial statements, interactive charts, and custom KPI dashboards — all exportable to PDF or Excel with one click.",
    icon: FileBarChart,
    color: 'bg-amber-500',
    stats: 'Visual Insights',
    tags: ['P&L', 'Balance Sheet', 'Graphs'],
    highlights: [
      { title: 'Interactive Charts', body: 'Revenue trends, expense breakdowns, and cash flow waterfalls presented beautifully in real time.' },
      { title: 'Custom Date Ranges', body: 'Compare any two periods side-by-side: MTD vs prior month, FY vs prior FY — you choose.' },
      { title: 'One-click Export', body: 'Export any report to PDF or XLSX, print-ready with your company letterhead.' },
      { title: 'Scheduler', body: 'Email yourself a P&L every Monday morning automatically without lifting a finger.' },
    ],
    screenshotAlt: 'Advanced Reports Dashboard',
  },
  {
    slug: 'tagging-system',
    title: 'Tagging System',
    description: 'Organize transactions with custom tags for better filtering and analysis.',
    longDescription:
      "Go beyond account codes. Mahetaji's flexible tagging system lets you label transactions with any dimension — project, department, client, cost-center, or custom category — then slice and dice your reports across any combination of tags.",
    icon: Tags,
    color: 'bg-pink-500',
    stats: 'Customizable',
    tags: ['Filters', 'Analysis', 'Organisation'],
    highlights: [
      { title: 'Free-form Tags', body: 'Create unlimited tags on the fly and apply multiple tags to any entry — no rigid chart-of-accounts constraints.' },
      { title: 'Tag-filtered Reports', body: 'Generate a P&L filtered by any tag or tag combination in two clicks.' },
      { title: 'Bulk Tagging', body: 'Select multiple entries and apply tags in bulk to clean up historical data instantly.' },
      { title: 'Tag Hierarchies', body: 'Group related tags into parent categories for cleaner drill-down analysis.' },
    ],
    screenshotAlt: 'Tagging System View',
  },
  {
    slug: 'gst-verification',
    title: 'Official GST Verification',
    description: 'Verify GSTINs instantly with official Mod-36 checksum algorithm. Ensure data accuracy and compliance.',
    longDescription:
      "Every GSTIN your business deals with is validated the moment you type it — using the official Mod-36 checksum algorithm. Catch typos and invalid GSTINs at entry time, before they cause rejected e-invoices or scrutiny notices.",
    icon: CheckCircle,
    color: 'bg-blue-500',
    stats: 'Mod-36 Verified',
    tags: ['GSTIN', 'Verification', 'Compliance'],
    highlights: [
      { title: 'Instant Validation', body: "Mod-36 checksum runs in microseconds — you'll never notice the verification, only the protection it provides." },
      { title: 'State Code Detection', body: 'Mahetaji decodes the state and entity type from the GSTIN and pre-fills form fields automatically.' },
      { title: 'Bulk GSTIN Audit', body: 'Upload a list of GSTINs and get a clean/invalid report in seconds — perfect for vendor cleanup.' },
      { title: 'E-invoice Compliance', body: 'Only valid GSTINs are sent to the IRP, eliminating rejection at the source.' },
    ],
    screenshotAlt: 'GST Verification Tool',
  },
  {
    slug: 'qr-code-support',
    title: 'QR Code Support',
    description: 'Generate unique QR codes for every voucher and invoice. Streamline your physical-to-digital workflow.',
    longDescription:
      "Every voucher, invoice, and estimate in Mahetaji gets a unique, scannable QR code. Link it to a shareable receipt page, embed payment UPI details, or use it for instant retrieval on the shop floor.",
    icon: QrCode,
    color: 'bg-indigo-600',
    stats: 'Dynamic QR',
    tags: ['Vouchers', 'QR Codes', 'Digital'],
    highlights: [
      { title: 'Auto-generated QR', body: 'Every new entry gets a unique QR code the moment it is saved — no configuration required.' },
      { title: 'UPI Payment QR', body: 'Embed UPI payment details in QR codes on invoices so customers can pay instantly.' },
      { title: 'Print-ready Layout', body: 'QR codes render at 600 DPI in print layouts for reliable scanning even on laser printouts.' },
      { title: 'Scan-to-open', body: 'Scanning any voucher QR in the Mahetaji mobile companion opens that exact entry instantly.' },
    ],
    screenshotAlt: 'QR Code Generation Screen',
  },
  {
    slug: 'taxation',
    title: 'Taxation (GSTR Ready)',
    description: 'Generate GSTR-1, GSTR-2, and GSTR-3B reports with one click. Error-free tax filing with built-in validation.',
    longDescription:
      "Mahetaji's GST engine captures tax at every transaction, maintains an auto-reconciled input tax credit register, and generates GSTR-1, GSTR-2A, and GSTR-3B returns ready for filing on the government portal.",
    icon: Calculator,
    color: 'bg-rose-500',
    stats: 'GST Compliant',
    tags: ['GSTR', 'Reports', 'Compliance'],
    highlights: [
      { title: 'One-click GSTR Generation', body: 'Full GSTR-1 and GSTR-3B for any period generated in under 3 seconds with built-in error checks.' },
      { title: 'ITC Register', body: 'Auto-maintained input tax credit register with 2A reconciliation and reversal tracking.' },
      { title: 'E-Invoice & E-Way Bill', body: 'Push e-invoices directly to the IRP and generate e-Way bills without leaving Mahetaji.' },
      { title: 'TDS / TCS Tracking', body: 'Maintain a separate TDS register and auto-deduct at configured rates for applicable vendors.' },
    ],
    screenshotAlt: 'GST Taxation Reports',
  },
  {
    slug: 'jewelry-exchange',
    title: 'Trade-in & Exchange',
    description: 'Track jewelry buybacks, exchange valuation, purity calculations, and fine gold balances.',
    longDescription:
      "Mahetaji's Specialized Trade-in & Exchange module is designed specifically for jewelry retailers. Track old gold/silver deposits, calculate net/gross weights, deduct purities and plus percentages, and manage real-time fine gold balances alongside monetary accounts.",
    icon: Scale,
    color: 'bg-yellow-500',
    stats: 'Jewelry Optimized',
    tags: ['Gold/Silver', 'Purity', 'Ledger'],
    highlights: [
      { title: 'Fine Gold Accounting', body: 'Tracks metal weight (fine gold/silver) balances separately from cash/monetary ledgers for complete accuracy.' },
      { title: 'Purity & Waste Calculations', body: 'Instantly calculate net weight and fine metal based on purity percentage and touch waste configuration.' },
      { title: 'Voucher Print Layouts', body: 'Generate detailed print-ready exchange vouchers showing detailed breakdown of receive vs issue items.' },
      { title: 'Unified Balance Sheets', body: 'Check creditor balances showing metal weight (in grams) and cash balances side-by-side in real time.' },
    ],
    screenshotAlt: 'Jewelry Exchange Voucher screen',
  },
  {
    slug: 'order-lifecycle',
    title: 'Custom Order Lifecycle',
    description: 'Manage custom customer orders from deposit/advances to final design dispatch and weight settlement.',
    longDescription:
      "Designed to handle complex, bespoke orders. Record initial customer requests, estimate metal weight and labor rates, capture advance gold or cash deposits, and track the final issue & return weight during dispatch.",
    icon: ShoppingBag,
    color: 'bg-purple-500',
    stats: 'Bespoke Orders',
    tags: ['Advances', 'Dispatch', 'Tracking'],
    highlights: [
      { title: 'Advance Deposit Tracking', body: 'Capture advance payments in cash, bank, or raw metal (fine weight) when booking a custom order.' },
      { title: 'Dispatch Settlement', body: 'Calculate final value using actual gross weight, labor charges, other rates, and deduct advances automatically.' },
      { title: 'Pending Order Dashboard', body: 'Keep tabs on all open, pending, and completed orders to optimize workshop priorities.' },
      { title: 'Printable Order Slips', body: 'Generate beautiful thermal or thermal-adjacent order receipts with barcodes for the shop floor.' },
    ],
    screenshotAlt: 'Bespoke Order Lifecycle screen',
  },
  {
    slug: 'companion-scanning',
    title: 'Offline POS & Companion Scan',
    description: 'Instant touch-friendly checkout, local WiFi companion scanner, and thermal invoice printing.',
    longDescription:
      "Turn any smartphone on your local WiFi into a companion barcode/NFC scanner. Access touch-friendly Point of Sale (POS) layout, sync transactions offline, and configure thermal receipt printing instantly.",
    icon: Smartphone,
    color: 'bg-emerald-600',
    stats: 'Offline POS',
    tags: ['Companion', 'Thermal Print', 'Barcode'],
    highlights: [
      { title: 'Local WiFi Scanning', body: 'Connect a mobile device companion without complex configurations and use its camera/NFC to scan item tags.' },
      { title: 'Touch POS Layout', body: 'Accelerated touch-screen interface designed for fast-paced billing at retail counters.' },
      { title: 'Thermal Receipt Printing', body: 'Built-in support for standard thermal receipt printers with configurable font sizes and widths.' },
      { title: 'Offline-First Sync', body: 'Keep checking out customers even if your router goes down — data syncs locally once connected.' },
    ],
    screenshotAlt: 'Offline POS Companion Scanning screen',
  },
  {
    slug: 'bank-reconciliation',
    title: 'Bank Reconciliation',
    description: 'Import bank statement CSVs and auto-match transactions to chart of accounts ledgers.',
    longDescription:
      "Save hours on manual bookkeeping. Import bank statement files directly, let the auto-match engine map banking entries to your chart of accounts ledgers, and reconcile in bulk.",
    icon: Landmark,
    color: 'bg-sky-500',
    stats: 'Auto-Match',
    tags: ['Reconciliation', 'CSV Import', 'Auto-map'],
    highlights: [
      { title: 'Direct CSV Import', body: 'Compatible with standard bank statement exports — upload your file and let Mahetaji read it.' },
      { title: 'Smart Auto-Mapping', body: 'Fuzzy-match algorithms map bank description text to ledger account names with high confidence.' },
      { title: 'Bulk Posting', body: 'Select dozens of reconciled rows and post them to the journal ledger simultaneously with one click.' },
      { title: 'Discrepancy Auditing', body: 'View differences between bank statement balances and books on a single clean interface.' },
    ],
    screenshotAlt: 'Bank Reconciliation Screen',
  },
];
