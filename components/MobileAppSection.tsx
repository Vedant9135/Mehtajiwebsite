import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, ScanLine, Tag, FileText, X, ArrowLeft, Search } from 'lucide-react';

const Text = ({ children, className }: { children: React.ReactNode, className?: string }) => <span className={className}>{children}</span>;

const MobileAppSection: React.FC = () => {
    return (
        <section className="py-24 bg-purple-50 dark:bg-slate-900 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

            <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Text Content */}
                    <div className="flex-1 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="text-purple-600 font-bold tracking-wider uppercase text-sm mb-4 block">Mobile Companion</span>
                            <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
                                Connect Mahetaji <br className="hidden lg:block" /> on your phone.
                            </h2>
                            <p className="text-lg text-gray-600 dark:text-slate-300 mb-8 max-w-xl mx-auto lg:mx-0">
                                Connect to your desktop instantly by scanning a QR code over local Wi-Fi. Manage your inventory, scan tags, and create bills directly from your smartphone.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 text-left">
                                <div className="flex items-start gap-4">
                                    <div className="bg-white dark:bg-slate-900 p-3 rounded-xl shadow-sm">
                                        <ScanLine className="w-6 h-6 text-purple-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white mb-1">QR Sync</h4>
                                        <p className="text-sm text-gray-600 dark:text-slate-300">Scan to pair instantly over local network.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-white dark:bg-slate-900 p-3 rounded-xl shadow-sm">
                                        <Tag className="w-6 h-6 text-purple-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white mb-1">Tag Scanner</h4>
                                        <p className="text-sm text-gray-600 dark:text-slate-300">Scan barcodes and labels right from your pocket.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-white dark:bg-slate-900 p-3 rounded-xl shadow-sm">
                                        <FileText className="w-6 h-6 text-purple-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white mb-1">Mobile Billing</h4>
                                        <p className="text-sm text-gray-600 dark:text-slate-300">Generate and print bills right on the shop floor.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-white dark:bg-slate-900 p-3 rounded-xl shadow-sm">
                                        <Smartphone className="w-6 h-6 text-purple-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white mb-1">Live Dashboard</h4>
                                        <p className="text-sm text-gray-600 dark:text-slate-300">Track sales and inventory in real-time.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* App Mockup Animation */}
                    <div className="flex-1 flex items-center justify-center w-full relative min-h-[600px] lg:min-h-[600px] perspective-1000 mt-10 lg:mt-0">
                        
                        {/* Desktop Settings Modal Background */}
                        <motion.div
                            initial={{ opacity: 0, x: -20, rotateY: 10 }}
                            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="absolute left-0 lg:left-0 top-1/2 -translate-y-1/2 w-[550px] lg:w-[680px] h-[450px] lg:h-[520px] bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-gray-200 dark:border-slate-700 hidden md:flex overflow-hidden z-0"
                        >
                            {/* Sidebar */}
                            <div className="w-48 lg:w-56 bg-white dark:bg-slate-900 border-r border-gray-100 dark:border-slate-700 flex flex-col pt-4">
                                <div className="px-4 mb-4 flex items-center gap-2">
                                    <div className="w-5 h-5 border-[1.5px] border-indigo-600 rounded flex items-center justify-center">
                                        <div className="w-2 h-2 bg-indigo-600 rounded-sm"></div>
                                    </div>
                                    <span className="font-bold text-gray-800 dark:text-slate-100 text-sm">Settings & Help</span>
                                </div>
                                <div className="px-4 mb-2 text-[10px] font-bold text-gray-400 tracking-wider">GENERAL</div>
                                <div className="flex flex-col gap-1 px-2">
                                    <div className="px-3 py-1.5 flex items-center gap-2 text-gray-500 dark:text-slate-400 rounded-lg">
                                        <div className="w-4 h-4 border border-gray-400 rounded-full"></div>
                                        <span className="text-xs">General Settings</span>
                                    </div>
                                    <div className="px-3 py-1.5 flex items-center gap-2 text-gray-500 dark:text-slate-400 rounded-lg">
                                        <Tag className="w-4 h-4" />
                                        <span className="text-xs">Tag Settings</span>
                                    </div>
                                    <div className="px-3 py-1.5 flex items-center gap-2 text-gray-500 dark:text-slate-400 rounded-lg">
                                        <FileText className="w-4 h-4" />
                                        <span className="text-xs">Charges</span>
                                    </div>
                                    {/* Active Item */}
                                    <div className="px-3 py-1.5 flex items-center gap-2 text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg font-medium">
                                        <Smartphone className="w-4 h-4 text-emerald-500" />
                                        <span className="text-xs">Mobile Dashboard</span>
                                    </div>
                                    <div className="px-3 py-1.5 flex items-center gap-2 text-gray-500 dark:text-slate-400 rounded-lg">
                                        <ScanLine className="w-4 h-4" />
                                        <span className="text-xs">Today's Rate</span>
                                    </div>
                                </div>
                                <div className="px-4 mt-6 mb-2 text-[10px] font-bold text-gray-400 tracking-wider">HELP & INSTRUCTIONS</div>
                                <div className="flex flex-col gap-1 px-2">
                                    <div className="px-3 py-1.5 flex items-center gap-2 text-gray-500 dark:text-slate-400 rounded-lg">
                                        <FileText className="w-4 h-4" />
                                        <span className="text-xs">Accounting</span>
                                    </div>
                                    <div className="px-3 py-1.5 flex items-center gap-2 text-gray-500 dark:text-slate-400 rounded-lg">
                                        <Tag className="w-4 h-4" />
                                        <span className="text-xs">Inventory</span>
                                    </div>
                                </div>
                            </div>

                            {/* Main Content */}
                            <div className="flex-1 bg-white dark:bg-slate-900 p-6 lg:p-8 flex flex-col relative overflow-hidden">
                                <div className="absolute top-4 right-4 text-gray-400">
                                    <X className="w-5 h-5" />
                                </div>
                                <div className="flex items-center gap-2 mb-1">
                                    <Smartphone className="w-5 h-5 text-emerald-500" />
                                    <h2 className="text-lg font-bold text-gray-800 dark:text-slate-100">Mobile Dashboard</h2>
                                </div>
                                <p className="text-xs text-gray-500 dark:text-slate-400 mb-6">Connect your Mahetaji Mobile App and monitor connected devices.</p>

                                <div className="flex gap-4 lg:gap-6 mb-6">
                                    {/* Pair New Device Area */}
                                    <div className="flex-1">
                                        <div className="text-[10px] font-bold text-gray-400 tracking-wider mb-2">PAIR NEW DEVICE</div>
                                        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-4 lg:p-6 flex flex-col items-center justify-center">
                                            <div className="bg-white dark:bg-slate-900 p-3 rounded-xl shadow-sm border border-slate-200 mb-3 relative">
                                                <div className="w-24 h-24 lg:w-32 lg:h-32 grid grid-cols-5 grid-rows-5 gap-0.5 p-1 border border-gray-800">
                                                    <div className="col-span-2 row-span-2 border-[3px] border-gray-800"></div>
                                                    <div className="col-start-4 col-span-2 row-span-2 border-[3px] border-gray-800"></div>
                                                    <div className="row-start-4 col-span-2 row-span-2 border-[3px] border-gray-800"></div>
                                                    {Array.from({ length: 12 }).map((_, i) => (
                                                        <div key={i} className="bg-gray-800 w-full h-full rounded-[1px] opacity-80" style={{ gridColumn: Math.floor(Math.random()*3)+2, gridRow: Math.floor(Math.random()*3)+2 }}></div>
                                                    ))}
                                                </div>
                                            </div>
                                            <h4 className="font-bold text-gray-800 dark:text-slate-100 text-sm mb-1">Ready to Connect!</h4>
                                            <p className="text-[10px] text-gray-500 dark:text-slate-400 text-center max-w-[160px] leading-relaxed">
                                                Open the Mahetaji Mobile App on your device and scan this QR code to access your live dashboard. Both devices must be on the same WiFi network.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Connected Devices Area */}
                                    <div className="flex-1">
                                        <div className="text-[10px] font-bold text-gray-400 tracking-wider mb-2">CONNECTED DEVICES</div>
                                        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl p-6 flex flex-col items-center justify-center mb-3">
                                            <Smartphone className="w-8 h-8 text-slate-300 mb-2" />
                                            <p className="text-xs text-slate-400">No devices connected</p>
                                        </div>
                                        <div className="bg-blue-50/50 dark:bg-blue-900/20 text-blue-500 text-[9px] p-3 rounded-lg border border-blue-100 dark:border-blue-900/50 text-center leading-relaxed">
                                            Both devices must be on the same local network (WiFi) to communicate securely.
                                        </div>
                                    </div>
                                </div>

                                {/* History */}
                                <div className="mt-auto border-t border-gray-100 dark:border-slate-700 pt-4">
                                    <div className="flex justify-between items-center mb-3">
                                        <div>
                                            <div className="text-[10px] font-bold text-gray-400 tracking-wider">CONNECTION HISTORY</div>
                                            <div className="text-[9px] text-gray-400">Summary of recent mobile access sessions</div>
                                        </div>
                                        <span className="text-[9px] font-bold text-red-500">CLEAR HISTORY</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded flex items-center justify-center">
                                                    <Smartphone className="w-3 h-3" />
                                                </div>
                                                <div>
                                                    <div className="text-xs font-bold text-gray-800 dark:text-slate-100">Vedant</div>
                                                    <div className="text-[9px] text-gray-400">Login: 28/04/2026, 17:10 · Exit: 11:32</div>
                                                </div>
                                            </div>
                                            <div className="bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 text-[9px] font-bold px-2 py-1 rounded">LOGGED OUT</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Smartphone Mockup */}
                        <motion.div
                            initial={{ opacity: 0, y: 50, rotateZ: 5 }}
                            whileInView={{ opacity: 1, y: 0, rotateZ: -10, transition: { duration: 1, type: "spring", bounce: 0.4 } }}
                            viewport={{ once: true }}
                            animate={{ y: [-10, 10, -10], transition: { repeat: Infinity, duration: 4, ease: "easeInOut", times: [0, 0.5, 1] } }}
                            className="relative md:absolute md:right-0 lg:-right-6 xl:right-8 z-10"
                        >
                            <div className="w-[280px] h-[580px] rounded-[3rem] border-[10px] border-slate-900 dark:border-slate-800 bg-gray-50 dark:bg-slate-900 overflow-hidden shadow-2xl relative flex flex-col">
                                {/* Notch */}
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-50 dark:bg-slate-900 rounded-b-2xl z-30"></div>

                                {/* Camera View Background (Simulated transparent view to desktop) */}
                                <div className="absolute inset-0 bg-gray-100/80 backdrop-blur-sm z-0"></div>

                                {/* Scanner Overlay UI */}
                                <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-6 bg-black/40">
                                    {/* Focus Box */}
                                    <div className="w-[200px] h-[200px] relative mt-10">
                                        {/* Corners */}
                                        <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-indigo-500 rounded-tl-2xl"></div>
                                        <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-indigo-500 rounded-tr-2xl"></div>
                                        <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-indigo-500 rounded-bl-2xl"></div>
                                        <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-indigo-500 rounded-br-2xl"></div>
                                        
                                        {/* Clear center (shows QR behind) */}
                                        <div className="absolute inset-2 border border-white/10 rounded-lg"></div>

                                        {/* Animated Scan Line */}
                                        <motion.div
                                            className="absolute left-2 right-2 h-0.5 bg-indigo-500 shadow-[0_0_10px_theme(colors.indigo.500)]"
                                            initial={{ top: '10%', opacity: 1 }}
                                            whileInView={{ top: ['10%', '90%', '10%'], opacity: 0 }}
                                            viewport={{ once: true, amount: 0.5 }}
                                            transition={{ top: { repeat: Infinity, duration: 2, ease: "linear" }, opacity: { delay: 3, duration: 0.5 } }}
                                        ></motion.div>
                                    </div>

                                    <Text className="text-white font-medium mt-8 text-lg tracking-wide">Scan Desktop QR Code</Text>
                                    
                                    <div className="mt-12 w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                                        <X className="text-white w-6 h-6" />
                                    </div>
                                </div>

                                {/* Tags Screen Mockup (Reveals after scanning) */}
                                <motion.div
                                    className="absolute inset-0 bg-slate-50 dark:bg-slate-800 z-20 flex flex-col pt-10"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true, amount: 0.5 }}
                                    transition={{ delay: 3, duration: 0.8 }}
                                >
                                    {/* Header */}
                                    <div className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-900 border-b border-slate-200">
                                        <ArrowLeft className="w-5 h-5 text-slate-800" />
                                        <div>
                                            <h3 className="font-bold text-slate-800 leading-tight">Mahetaji</h3>
                                            <p className="text-xs text-slate-500 font-medium">Labels</p>
                                        </div>
                                    </div>

                                    {/* Search */}
                                    <div className="p-4 pb-2">
                                        <div className="bg-white dark:bg-slate-900 border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2 shadow-sm">
                                            <Search className="w-4 h-4 text-slate-400" />
                                            <span className="text-sm text-slate-400">Search by name, design...</span>
                                        </div>
                                    </div>

                                    {/* List */}
                                    <div className="flex-1 px-4 flex flex-col gap-3 overflow-hidden">
                                        <div className="flex justify-between items-center my-1">
                                            <span className="text-sm font-bold text-slate-800">All Labels</span>
                                            <span className="text-xs text-slate-500">12 items</span>
                                        </div>
                                        
                                        {/* Tag Card 1 */}
                                        <div className="bg-white dark:bg-slate-900 rounded-xl p-3 shadow-sm border border-slate-100 relative overflow-hidden">
                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500"></div>
                                            <div className="flex justify-between items-center mb-2 pl-2">
                                                <div className="flex items-center gap-2">
                                                    <Tag className="w-3 h-3 text-indigo-500" />
                                                    <span className="font-bold text-xs text-slate-800">RG | 0150</span>
                                                </div>
                                                <div className="bg-emerald-100 px-2 py-0.5 rounded text-[10px] font-bold text-emerald-800">IN STOCK</div>
                                            </div>
                                            <div className="flex justify-between items-center mb-1 pl-2">
                                                <span className="text-sm font-bold text-slate-800">Gold Ring</span>
                                                <span className="text-xs text-slate-500">RNG-A | HUID89</span>
                                            </div>
                                            <div className="flex justify-between text-[10px] text-slate-500 mt-2 border-t border-slate-50 pt-2 pl-2">
                                                <span>GW: 12.50</span>
                                                <span>Touch: 92.5</span>
                                                <span>NW: 11.20</span>
                                            </div>
                                        </div>

                                        {/* Tag Card 2 */}
                                        <div className="bg-white dark:bg-slate-900 rounded-xl p-3 shadow-sm border border-slate-100 relative overflow-hidden">
                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500"></div>
                                            <div className="flex justify-between items-center mb-2 pl-2">
                                                <div className="flex items-center gap-2">
                                                    <Tag className="w-3 h-3 text-indigo-500" />
                                                    <span className="font-bold text-xs text-slate-800">NK | 0089</span>
                                                </div>
                                                <div className="bg-emerald-100 px-2 py-0.5 rounded text-[10px] font-bold text-emerald-800">IN STOCK</div>
                                            </div>
                                            <div className="flex justify-between items-center mb-1 pl-2">
                                                <span className="text-sm font-bold text-slate-800">Necklace Set</span>
                                                <span className="text-xs text-slate-500">NCK-Z | HUID90</span>
                                            </div>
                                            <div className="flex justify-between text-[10px] text-slate-500 mt-2 border-t border-slate-50 pt-2 pl-2">
                                                <span>GW: 45.00</span>
                                                <span>Touch: 91.6</span>
                                                <span>NW: 42.50</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* FAB */}
                                    <div className="absolute bottom-[4.5rem] right-4 w-12 h-12 bg-indigo-500 rounded-full shadow-lg flex items-center justify-center z-30">
                                        <ScanLine className="w-5 h-5 text-white" />
                                    </div>

                                    {/* Bottom Tabs */}
                                    <div className="h-16 bg-white dark:bg-slate-900 border-t border-slate-200 flex justify-around items-center px-2 pb-2 pt-1 z-20 rounded-b-[2.5rem]">
                                        <div className="flex flex-col items-center justify-center gap-1 w-16">
                                            <Tag className="w-5 h-5 text-indigo-600" />
                                            <span className="text-[10px] font-medium text-indigo-600">Labels</span>
                                        </div>
                                        <div className="flex flex-col items-center justify-center gap-1 w-16 opacity-50">
                                            <FileText className="w-5 h-5 text-slate-500" />
                                            <span className="text-[10px] font-medium text-slate-500">Bill</span>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MobileAppSection;
