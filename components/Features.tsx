import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { views } from '../data/features';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden border-t border-slate-200 dark:border-slate-800">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-50"></div>
      <div className="w-[90%] max-w-[1600px] mx-auto relative z-10">
        <motion.div
          className="text-left max-w-3xl mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-medium text-slate-900 dark:text-white mb-6 leading-tight">
            Every module you need. None of the bloat.
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Mahetaji is organized into powerful, dedicated views. Explore what each module brings to your shop floor.
          </p>
        </motion.div>

        <div className="space-y-32">
          {views.map((view, index) => {
            const Icon = view.icon;
            return (
              <motion.div 
                key={view.slug} 
                className="pb-16 border-b border-slate-200 dark:border-slate-800 last:border-0"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
              >
                <div className={`flex flex-col lg:flex-row${index % 2 === 1 ? '-reverse' : ''} gap-12`}>
                  <div className="lg:w-1/3">
                    <div className={`mb-6 h-14 w-14 rounded-xl ${view.color} flex items-center justify-center shadow-sm`}>
                        <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{view.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                      {view.longDescription}
                    </p>
                    <Link
                      to={`/features/${view.slug}`}
                      className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 transition-colors group"
                    >
                      Explore {view.title} Details
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                  <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                      <h4 className="text-sm font-bold tracking-wider text-slate-400 uppercase mb-4">Benefits</h4>
                      <ul className="space-y-4">
                        {view.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-sm leading-relaxed">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold tracking-wider text-slate-400 uppercase mb-4">Key Features</h4>
                      <div className="space-y-4">
                        {view.features.map((feature, i) => (
                          <div key={i} className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                            <h5 className="font-bold text-slate-900 dark:text-white text-sm mb-2">{feature.title}</h5>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{feature.body}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;