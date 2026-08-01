import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { features } from '../data/features';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

const FeaturesPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-36 pb-16 overflow-hidden bg-white dark:bg-slate-900">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-purple-500/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block mb-4 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-500 text-sm font-bold tracking-wide uppercase">
              {features.length} Modules
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
              Everything Mahetaji{' '}
              <span className="text-purple-500">
                can do for you
              </span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
              From smart accounting and jewelry exchange to offline POS and bank reconciliation — explore every module in detail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="pb-24 bg-white dark:bg-slate-900">
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.slug}
                  variants={cardVariants}
                >
                  <Link
                    to={`/features/${feature.slug}`}
                    className="flex flex-col h-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-6 hover:shadow-xl hover:border-purple-500/40 transition-all duration-300 group"
                  >
                    {/* Icon */}
                    <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    {/* Text */}
                    <div className="flex-1 flex flex-col min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-purple-500 transition-colors">
                          {feature.title}
                        </h2>
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300 whitespace-nowrap flex-shrink-0">
                          {feature.stats}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed mb-6 flex-1">{feature.description}</p>
                      
                      <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                        {feature.tags.map((t) => (
                          <span key={t} className="text-xs font-medium text-gray-500 dark:text-slate-400 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 px-2.5 py-1 rounded-md">
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-500 group-hover:text-purple-600 transition-colors">
                        View details <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-20 bg-white dark:bg-slate-900">
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
          <motion.div
            className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-800/80 border border-gray-200 dark:border-slate-700 rounded-3xl p-10 md:p-16 text-center shadow-sm relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Background elements */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-fuchsia-800/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-6 relative z-10">
              Ready to get started?
            </h2>
            <p className="text-gray-600 dark:text-slate-300 text-lg mb-10 max-w-2xl mx-auto relative z-10">
              Download Mahetaji today and unlock every feature above — offline first and fully secure.
            </p>
            <Link
              to="/download"
              className="inline-flex relative z-10 items-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-full transition-colors shadow-lg shadow-purple-500/20"
            >
              Download Now <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;
