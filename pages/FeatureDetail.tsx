import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Tag } from 'lucide-react';
import { views } from '../data/features';

const FeatureDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const featureIndex = views.findIndex((f) => f.slug === slug);
  const feature = views[featureIndex] ?? null;

  const prevFeature = featureIndex > 0 ? views[featureIndex - 1] : null;
  const nextFeature = featureIndex < views.length - 1 ? views[featureIndex + 1] : null;

  if (!feature) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-32 pb-20">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Feature Not Found</h1>
        <p className="text-gray-600 dark:text-slate-300 mb-8">The feature you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    );
  }

  const Icon = feature.icon;
  const colorClass = feature.color;

  return (
    <>
      {/* Meta title via document title effect */}
      <PageTitle title={`${feature.title} — Mahetaji`} />

      {/* Hero */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32 relative z-10">
          {/* Breadcrumb */}
          <Link
            to="/Features"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-slate-400 hover:text-gray-700 transition-colors mb-10 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to Features
          </Link>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
            {/* Icon Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className={`w-20 h-20 ${colorClass} rounded-2xl flex items-center justify-center shadow-xl flex-shrink-0`}
            >
              <Icon className="w-10 h-10 text-gray-900 dark:text-white" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {/* Stat badge */}
              <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1  bg-white/5 border border-white/10 text-gray-600 dark:text-slate-300 mb-3`}>
                {feature.stats}
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
                {feature.title}
              </h1>
            </motion.div>
          </div>

          <motion.p
            className="text-lg md:text-xl text-gray-600 dark:text-slate-300 leading-relaxed max-w-3xl mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {feature.longDescription}
          </motion.p>

          {/* Tags */}
          <motion.div
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {feature.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 px-3 py-1 "
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
      </div>

      {/* Benefits and Features Grid */}
      <section className="py-20">
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
          
          {/* Benefits Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">
              What are the benefits of this?
            </h2>
            <ul className="space-y-4">
              {feature.benefits.map((benefit, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-4 text-gray-700 dark:text-slate-200 text-lg"
                >
                  <CheckCircle2 className={`w-6 h-6 flex-shrink-0 mt-0.5 ${colorClass.replace('bg-', 'text-')}`} />
                  <span>{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">
              What are the features of this?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {feature.features.map((hl, i) => (
                <motion.div
                  key={i}
                  className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-sm rounded-2xl p-6 hover:border-blue-500/40 hover:bg-gray-100 transition-all group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 ${colorClass} bg-opacity-20 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Tag className="w-5 h-5 text-gray-900 dark:text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 dark:text-white font-semibold text-lg mb-2 group-hover:text-blue-500 transition-colors">
                        {hl.title}
                      </h3>
                      <p className="text-gray-600 dark:text-slate-300 leading-relaxed">{hl.body}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16">
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
          <motion.div
            className="bg-gray-50 dark:bg-slate-800 border border-blue-500/20  p-8 md:p-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className={`w-14 h-14 ${colorClass} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
              <Icon className="w-7 h-7 text-gray-900 dark:text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to experience {feature.title}?
            </h2>
            <p className="text-gray-600 dark:text-slate-300 mb-8 max-w-xl mx-auto">
              {feature.description} Join thousands of businesses already running on Mahetaji.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/download"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-500 hover:bg-blue-500/90 text-gray-900 dark:text-white font-semibold rounded-xl transition-colors shadow-lg shadow-teal-900/10"
              >
                Download Mahetaji
              </Link>
              <Link
                to="/features"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 text-gray-900 dark:text-white font-semibold rounded-xl border border-slate-600 transition-colors"
              >
                All Features
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Prev / Next Feature Nav */}
      <section className="pb-20">
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            {prevFeature ? (
              <Link
                to={`/features/${prevFeature.slug}`}
                className="flex items-center gap-3 flex-1 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-sm rounded-xl p-5 hover:border-blue-500/40 hover:bg-gray-100 transition-all group"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-slate-300 group-hover:text-blue-500 transition-colors flex-shrink-0 group-hover:-translate-x-0.5 transition-transform" />
                <div>
                  <div className="text-xs text-gray-500 dark:text-slate-400 font-medium uppercase tracking-wide mb-1">Previous</div>
                  <div className="text-gray-900 dark:text-white font-semibold">{prevFeature.title}</div>
                </div>
              </Link>
            ) : (
              <div className="flex-1" />
            )}

            {nextFeature ? (
              <Link
                to={`/features/${nextFeature.slug}`}
                className="flex items-center justify-end gap-3 flex-1 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-sm rounded-xl p-5 hover:border-blue-500/40 hover:bg-gray-100 transition-all group text-right"
              >
                <div>
                  <div className="text-xs text-gray-500 dark:text-slate-400 font-medium uppercase tracking-wide mb-1">Next</div>
                  <div className="text-gray-900 dark:text-white font-semibold">{nextFeature.title}</div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-600 dark:text-slate-300 group-hover:text-blue-500 transition-colors flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ) : (
              <div className="flex-1" />
            )}
          </div>
        </div>
      </section>
    </>
  );
};

/** Tiny helper to set document.title declaratively */
const PageTitle: React.FC<{ title: string }> = ({ title }) => {
  React.useEffect(() => {
    document.title = title;
    return () => {
      document.title = 'Mahetaji - AI Powered Accounting';
    };
  }, [title]);
  return null;
};

export default FeatureDetail;
