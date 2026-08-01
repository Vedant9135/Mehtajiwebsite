import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Laptop, Download as DownloadIcon, CheckCircle, Shield, Zap, Calendar, Smartphone, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

type Platform = 'mac' | 'windows' | 'android' | 'unknown';

const detectPlatform = (): Platform => {
  const platform = navigator.platform?.toLowerCase() ?? '';
  const userAgent = navigator.userAgent?.toLowerCase() ?? '';
  if (userAgent.includes('android')) return 'android';
  if (platform.includes('mac')) return 'mac';
  if (platform.includes('win')) return 'windows';
  return 'unknown';
};

const requirements = {
  mac: [
    { label: 'OS', value: 'macOS 12 Monterey or later' },
    { label: 'RAM', value: '4 GB (8 GB recommended)' },
    { label: 'Storage', value: '500 MB free space (Recommended 1 GB for large datasets)' },
    { label: 'Processor', value: 'Intel or Apple Silicon (M1/M2/M3)' },
  ],
  windows: [
    { label: 'OS', value: 'Windows 10 or later (64-bit)' },
    { label: 'RAM', value: '4 GB (8 GB recommended)' },
    { label: 'Storage', value: '500 MB free space (Recommended 1 GB for large datasets)' },
    { label: 'Processor', value: 'Intel Core i5 / AMD Ryzen 3 or better' },
  ],
  android: [
    { label: 'OS', value: 'Android 9.0 or later' },
    { label: 'Network', value: 'Local Wi-Fi connection to Desktop' },
    { label: 'Camera', value: 'Required for QR code scanning' },
    { label: 'Size', value: '~104 MB' },
  ]
};

const benefits = [
  { icon: Shield, title: 'Privacy First', body: 'All data stays on your machine. No cloud uploads ever.' },
  { icon: Zap, title: 'Blazing Fast', body: 'Local-first architecture means zero latency, always.' },
  { icon: CheckCircle, title: 'Free Updates', body: 'All feature updates included at no extra cost.' },
];

const versions = [
  {
    version: 'v1.2.1',
    date: 'March 2025',
    current: true,
    notes: ['Fixed GST report generation for large datasets', 'Improved QR code print quality', 'Performance improvements'],
  },
  {
    version: 'v1.2.0',
    date: 'February 2025',
    current: false,
    notes: ['Added GSTR-3B one-click export', 'New tagging system with hierarchies', 'Dark mode polish pass'],
  },
];

const Download: React.FC = () => {
  const [platform, setPlatform] = useState<Platform>('unknown');
  const [activePlatform, setActivePlatform] = useState<'mac' | 'windows' | 'android'>('windows');

  useEffect(() => {
    const detected = detectPlatform();
    setPlatform(detected);
    if (detected === 'mac' || detected === 'windows' || detected === 'android') {
      setActivePlatform(detected);
    }
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block mb-4 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-sm font-medium tracking-wide uppercase animate-pulse">
              Pre-Launch — Coming Soon
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
              Download{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-teal-400">
                Mahetaji
              </span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto mb-10">
              Mahetaji is currently in its pre-launch phase. Register your interest and be the first to know when it launches.
            </p>

            {/* Platform Toggle */}
            <div className="inline-flex bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-1 mb-10">
              <button
                id="platform-mac"
                onClick={() => setActivePlatform('mac')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activePlatform === 'mac'
                    ? (platform === 'mac' ? 'bg-purple-600 text-white shadow-xl shadow-purple-200 scale-105' : 'bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white shadow-md scale-105')
                    : 'text-gray-600 dark:text-slate-300 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                <Laptop className="w-4 h-4" /> macOS
              </button>
              <button
                id="platform-windows"
                onClick={() => setActivePlatform('windows')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activePlatform === 'windows'
                    ? (platform === 'windows' ? 'bg-purple-600 text-white shadow-xl shadow-purple-200 scale-105' : 'bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white shadow-md scale-105')
                    : 'text-gray-600 dark:text-slate-300 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                <Monitor className="w-4 h-4" /> Windows
              </button>
              <button
                id="platform-android"
                onClick={() => setActivePlatform('android')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activePlatform === 'android'
                    ? (platform === 'android' ? 'bg-purple-600 text-white shadow-xl shadow-purple-200 scale-105' : 'bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white shadow-md scale-105')
                    : 'text-gray-600 dark:text-slate-300 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                <Smartphone className="w-4 h-4" /> Android App
              </button>
            </div>

            {/* Download Card */}
            <motion.div
              key={activePlatform}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-lg mx-auto bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-sm rounded-2xl p-8 mb-4"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-purple-500/20 rounded-xl border border-purple-500/30 flex items-center justify-center">
                  {activePlatform === 'mac' ? (
                    <Laptop className="w-7 h-7 text-purple-500" />
                  ) : activePlatform === 'android' ? (
                    <Smartphone className="w-7 h-7 text-purple-500" />
                  ) : (
                    <Monitor className="w-7 h-7 text-purple-500" />
                  )}
                </div>
                <div className="text-left">
                  <div className="text-gray-900 dark:text-white font-bold text-lg">
                    Mahetaji for {activePlatform === 'mac' ? 'macOS' : activePlatform === 'android' ? 'Android' : 'Windows'}
                  </div>
                  <div className="text-gray-600 dark:text-slate-300 text-sm">
                    {activePlatform === 'mac' ? 'Universal (Intel + Apple Silicon)' : activePlatform === 'android' ? 'Mobile Companion App (.apk)' : '64-bit installer'}
                  </div>
                </div>
              </div>

              <div className="w-full px-6 py-3.5 bg-purple-500/10 border border-purple-500/40 rounded-xl text-purple-500 font-semibold text-center flex items-center justify-center gap-2 cursor-not-allowed select-none opacity-75">
                <Clock className="w-5 h-5" />
                Download Coming Soon
              </div>

              <p className="text-gray-500 dark:text-slate-400 text-xs text-center mt-4">
                {activePlatform === 'mac' ? '.dmg · Universal Binary' : activePlatform === 'android' ? '.apk · Direct Download' : '.exe · Windows Installer'} · {activePlatform === 'android' ? '~104 MB' : '~120 MB'}
              </p>
            </motion.div>

            {platform !== 'unknown' && (
              <p className="text-xs text-gray-500 dark:text-slate-400">
                We detected you're on {platform === 'mac' ? 'macOS' : platform === 'android' ? 'Android' : 'Windows'}.
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50 dark:bg-slate-800">
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white text-center mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Why download Mahetaji?
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-sm rounded-xl p-6 hover:border-purple-500/30 transition-colors"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-500 mb-4">
                  <b.icon className="w-5 h-5" />
                </div>
                <h3 className="text-gray-900 dark:text-white font-semibold mb-2">{b.title}</h3>
                <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed">{b.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* System Requirements */}
      <section className="py-16">
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            System Requirements
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(['mac', 'windows', 'android'] as const).map((plt) => (
              <motion.div
                key={plt}
                className={`bg-white dark:bg-slate-900 border rounded-2xl p-6 transition-colors ${
                  activePlatform === plt ? 'border-purple-500/40 bg-purple-50/5' : 'border-gray-200 dark:border-slate-700 shadow-sm'
                }`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: plt === 'windows' ? 0 : plt === 'mac' ? 0.1 : 0.2 }}
              >
                <div className="flex items-center gap-3 mb-5">
                  {plt === 'mac' ? (
                    <Laptop className="w-5 h-5 text-gray-600 dark:text-slate-300" />
                  ) : plt === 'android' ? (
                    <Smartphone className="w-5 h-5 text-gray-600 dark:text-slate-300" />
                  ) : (
                    <Monitor className="w-5 h-5 text-gray-600 dark:text-slate-300" />
                  )}
                  <h3 className="text-gray-900 dark:text-white font-bold text-lg capitalize">
                    {plt === 'mac' ? 'macOS' : plt === 'android' ? 'Android' : 'Windows'}
                  </h3>
                  
                  {activePlatform === plt && (
                    <span className="ml-auto text-xs font-semibold text-purple-500 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
                      Selected Platform
                    </span>
                  )}
                </div>
                <table className="w-full">
                  <tbody>
                    {requirements[plt].map((req) => (
                      <tr key={req.label} className="border-b border-gray-100 dark:border-slate-700 last:border-0">
                        <td className="py-2.5 pr-4 text-gray-500 dark:text-slate-400 text-sm font-medium">{req.label}</td>
                        <td className="py-2.5 text-gray-700 dark:text-slate-200 text-sm">{req.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Version History */}
      <section className="py-16 bg-gray-50 dark:bg-slate-800">
        <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
          <div className="flex items-center justify-between mb-10">
            <motion.h2
              className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Recent Releases
            </motion.h2>
            <Link to="/changelog" className="text-purple-500 hover:text-purple-500 text-sm font-medium transition-colors">
              Full changelog →
            </Link>
          </div>

          <div className="space-y-4">
            {versions.map((v, i) => (
              <motion.div
                key={v.version}
                className={`border rounded-xl p-6 ${
                  v.current
                    ? 'border-purple-500/30 bg-purple-500/5'
                    : 'border-gray-200 dark:border-slate-700 shadow-sm bg-gray-50 dark:bg-slate-800'
                }`}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-purple-500 font-bold">{v.version}</span>
                  <span className="text-gray-500 dark:text-slate-400 text-sm">{v.date}</span>
                  {v.current && (
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      Latest
                    </span>
                  )}
                </div>
                <ul className="space-y-1">
                  {v.notes.map((note, j) => (
                    <li key={j} className="flex items-start gap-2 text-gray-600 dark:text-slate-300 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 flex-shrink-0" />
                      {note}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Download;
