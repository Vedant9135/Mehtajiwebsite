import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Book, MessageSquare, ArrowRight, LifeBuoy } from 'lucide-react';
import Button from './Button';

const Support: React.FC = () => {
  return (
    <section id="support" className="py-24 bg-gray-50 dark:bg-slate-800 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500 mb-6">
                <LifeBuoy className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
              Need help? <br />
              <span className="text-purple-500">We've got your back.</span>
            </h2>
            <p className="text-gray-600 dark:text-slate-300 text-lg mb-8 leading-relaxed">
              Whether you're migrating from Tally, setting up your first company, or have a specific question about GST filing, our support ecosystem is designed to keep your business running smoothly.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
               <Button className="w-full sm:w-auto" icon={<Mail className="w-5 h-5"/>}>
                  Contact Support
               </Button>
               <Button variant="outline" className="w-full sm:w-auto" icon={<MessageSquare className="w-5 h-5"/>}>
                  Join Community
               </Button>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
             {/* Support Card 1 */}
             <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group cursor-pointer hover:border-purple-500/30">
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-500 mb-4 group-hover:scale-110 transition-transform">
                   <Book className="w-6 h-6" />
                </div>
                <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-2">Documentation</h3>
                <p className="text-gray-600 dark:text-slate-300 text-sm mb-4">Comprehensive guides for installation, setup, and advanced features.</p>
                <div className="text-purple-500 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Guides <ArrowRight className="w-4 h-4" />
                </div>
             </div>

             {/* Support Card 2 */}
             <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group cursor-pointer hover:border-purple-500/30">
                <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center text-green-500 mb-4 group-hover:scale-110 transition-transform">
                   <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-2">Live Chat</h3>
                <p className="text-gray-600 dark:text-slate-300 text-sm mb-4">Chat with our support team directly from the app dashboard.</p>
                <div className="text-purple-500 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Start Chat <ArrowRight className="w-4 h-4" />
                </div>
             </div>

             {/* Support Card 3 */}
             <div className="col-span-1 sm:col-span-2 bg-purple-500/5 border border-purple-500/20 p-6 rounded-2xl cursor-pointer hover:bg-purple-500/10 transition-colors">
                 <h3 className="text-gray-900 dark:text-white font-bold text-lg mb-2">Migration Assistance</h3>
                 <p className="text-gray-600 dark:text-slate-300 text-sm mb-4">Need help moving 10+ years of data? Our engineering team can help you perform a bulk import securely.</p>
                  <div className="text-purple-500 text-sm font-bold flex items-center gap-1 hover:opacity-80 transition-all">
                    Request Migration <ArrowRight className="w-4 h-4" />
                  </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Support;