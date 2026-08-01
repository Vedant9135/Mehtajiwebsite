import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Feature3DCard from './Feature3DCard';
import { features } from '../data/features';

const HOMEPAGE_FEATURE_COUNT = 8;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const,
    },
  },
};

const Features: React.FC = () => {
  const displayedFeatures = features.slice(0, HOMEPAGE_FEATURE_COUNT);
  const remaining = features.length - HOMEPAGE_FEATURE_COUNT;

  return (
    <section id="features" className="py-24 bg-white dark:bg-slate-900 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-gray-50/60 via-transparent to-gray-50/40 dark:from-slate-900/60 dark:via-transparent dark:to-slate-900/40 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block mb-4 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-500 text-xs font-bold tracking-wide uppercase">
            {features.length} Powerful Modules
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4">
            Everything you need to run your business.
          </h2>
          <p className="text-lg text-gray-600 dark:text-slate-300">
            From accounting and inventory to jewelry exchange and offline POS — all wrapped in a beautiful, intuitive interface.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {displayedFeatures.map((feature) => (
            <motion.div key={feature.slug} variants={itemVariants} className="flex flex-col h-full">
              <div className="flex-grow">
                <Feature3DCard {...feature} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All CTA */}
        {remaining > 0 && (
          <motion.div
            className="text-center mt-14"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link
              to="/features"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-gray-900 font-bold rounded-full transition-all shadow-lg shadow-gray-900/10 dark:shadow-white/10 group"
            >
              Explore all {features.length} features
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Features;