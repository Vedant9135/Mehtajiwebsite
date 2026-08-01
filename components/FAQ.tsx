import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Is my financial data secure?",
    answer: "Absolutely. Mahetaji is built with an offline-first architecture. Your data lives on your device, encrypted with industrial-grade security. We never upload your financial records to the cloud unless you explicitly enable secure backups."
  },
  {
    question: "How does the AI feature work?",
    answer: "Mahetaji's AI runs locally to analyze your transaction patterns. You can ask it natural language questions like 'Who are my top paying customers?' or 'Predict cash flow for next week'. It converts your questions into instant financial insights without sending data to external servers."
  },
  {
    question: "Does it support GST and tax filing?",
    answer: "Yes, Mahetaji is fully GST-compliant. You can generate GST invoices, track input tax credits, and export GSTR reports directly from the dashboard."
  },
  {
    question: "What is the Trade-in & Exchange module?",
    answer: "The Exchange module is purpose-built for jewelry businesses. It tracks fine gold/silver weight balances, purity calculations, and cash accounts simultaneously — giving you a unified creditor balance sheet across metal weight and monetary values."
  },
  {
    question: "Can I use my phone as a barcode scanner?",
    answer: "Yes. The Companion Scan feature lets you connect any smartphone on the same WiFi as your desktop. Use its camera or NFC to scan barcodes and jewelry tags, which feed directly into the POS or Tag module in real-time."
  },
  {
    question: "Does Mahetaji handle custom jewelry orders?",
    answer: "Yes. The Custom Order Lifecycle module tracks bespoke orders from initial customer request and advance deposit (gold or cash) all the way through dispatch, final weight settlement, and invoice generation."
  },
];

const FAQItem: React.FC<{
  item: { question: string; answer: string };
  isOpen: boolean;
  toggle: () => void;
}> = ({ item, isOpen, toggle }) => {
  return (
    <div className="border-b border-gray-100 dark:border-slate-700 last:border-0">
      <button
        onClick={toggle}
        className="w-full py-6 flex items-center justify-between gap-4 text-left focus:outline-none group"
      >
        <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-purple-500' : 'text-gray-800 dark:text-slate-100 group-hover:text-purple-500'}`}>
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className={`flex-shrink-0 ${isOpen ? 'text-purple-500' : 'text-gray-400'}`}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-600 dark:text-slate-300 leading-relaxed pr-8">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white dark:bg-slate-900">
      <div className="w-full max-w-[1000px] mx-auto px-4 sm:px-8 lg:px-16">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4">
            Frequently Asked <span className="text-purple-500">Questions</span>
          </h2>
          <p className="text-gray-600 dark:text-slate-300">
            Everything you need to know about switching to Mahetaji.
          </p>
        </motion.div>

        <motion.div
          className="bg-gray-50/50 dark:bg-slate-800/50 rounded-2xl border border-gray-100 dark:border-slate-700 p-2 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {faqs.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              toggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;