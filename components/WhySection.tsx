import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react';

const ComparisonRow: React.FC<{ label: string; Mahetaji: string; others: string }> = ({ label, Mahetaji, others }) => (
    <div className="grid grid-cols-3 gap-4 py-4 border-b border-gray-100 dark:border-slate-700 last:border-0 items-center">
        <div className="text-gray-600 dark:text-slate-300 font-medium text-sm md:text-base">{label}</div>
        <div className="text-blue-500 font-bold flex items-center gap-2 text-sm md:text-base">
            <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-blue-500" /> {Mahetaji}
        </div>
        <div className="text-gray-500 dark:text-slate-400 flex items-center gap-2 text-sm md:text-base">
            <XCircle className="w-4 h-4 md:w-5 md:h-5 text-gray-400" /> {others}
        </div>
    </div>
);

const WhySection: React.FC = () => {
    return (
        <section id="why" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 relative">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-50"></div>

            <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-medium text-slate-900 dark:text-white mb-6 leading-tight">
                            Built for local compliance and offline reliability.
                        </h2>
                        <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
                            Traditional web-based accounting tools put your financial data in the cloud and stop working when your internet drops. Mahetaji stores everything locally and works instantly.
                        </p>

                        <ul className="space-y-4 mb-8">
                            {["Lightning fast keyboard navigation", "No internet required", "Automated backups", "Dark mode included"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-slate-200 font-medium">
                                    <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center">
                                        <CheckCircle className="w-4 h-4 text-blue-500" />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="text-blue-500 hover:text-blue-600 font-bold flex items-center gap-2 group transition-colors">
                            Read our migration guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </motion.div>

                    <motion.div
                        className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 rounded-xl shadow-sm"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-end">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Architecture Comparison</h3>
                        </div>

                        <div className="space-y-2">
                            <div className="grid grid-cols-3 gap-4 pb-2 text-xs uppercase tracking-wider text-gray-500 dark:text-slate-400 font-bold">
                                <div>Feature</div>
                                <div className="text-blue-500">Mahetaji</div>
                                <div>Others</div>
                            </div>
                            <ComparisonRow label="Data Privacy" Mahetaji="Local & Private" others="Cloud / Exposed" />
                            <ComparisonRow label="AI Assistance" Mahetaji="Built-in" others="None / Add-on" />
                            <ComparisonRow label="Learning Curve" Mahetaji="Minutes" others="Weeks" />
                            <ComparisonRow label="Speed" Mahetaji="Instant" others="Laggy" />
                            <ComparisonRow label="Offline Mode" Mahetaji="Fully Functional" others="Requires Internet" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default WhySection;