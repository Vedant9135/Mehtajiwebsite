import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, Chromium, ArrowRight, Smartphone, ChevronDown, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db, googleProvider } from '../lib/firebase';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { storeSecureUID } from '../lib/crypto';

const Login: React.FC = () => {
    const [identifier, setIdentifier] = useState('');
    const [countryCode, setCountryCode] = useState('+91');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const countryCodes = [
        { code: '+91', label: '🇮🇳 IN' },
        // { code: '+1', label: '🇺🇸 US' },
        // { code: '+44', label: '🇬🇧 UK' },
        // { code: '+971', label: '🇦🇪 UAE' },
        // { code: '+61', label: '🇦🇺 AU' },
        // { code: '+1', label: '🇨🇦 CA' },
        // { code: '+65', label: '🇸🇬 SG' },
    ];

    const isPhone = (val: string) => {
        if (!val) return false;
        const clean = val.replace(/[\s\-\(\)]/g, '');
        return /^\d+$/.test(clean);
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            let loginEmail = identifier;

            // If it's a phone number (consists purely of digits), try to find the email in Firestore
            if (isPhone(identifier)) {
                const fullPhone = `${countryCode}${identifier}`;
                const q = query(collection(db, 'users'), where('phone', '==', fullPhone));
                const querySnapshot = await getDocs(q);
                
                if (!querySnapshot.empty) {
                    loginEmail = querySnapshot.docs[0].data().email;
                } else {
                    throw new Error('No account found with this phone number. Please use your email.');
                }
            }

            const userCredential = await signInWithEmailAndPassword(auth, loginEmail, password);
            await storeSecureUID(userCredential.user.uid);
            navigate('/download');
        } catch (err: any) {
            setError(err.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        setError('');
        try {
            const result = await signInWithPopup(auth, googleProvider);
            await storeSecureUID(result.user.uid);
            navigate('/download');
        } catch (err: any) {
            setError(err.message || 'Failed to login with Google');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-slate-50 dark:bg-slate-800 relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md px-4 relative z-10"
            >
                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/50 dark:border-slate-700/50 rounded-3xl shadow-2xl overflow-hidden p-8">
                    <div className="text-center mb-10">
                        <motion.div 
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-16 h-16 bg-purple-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-200"
                        >
                            <LogIn className="w-8 h-8" />
                        </motion.div>
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">Welcome Back</h1>
                        <p className="text-gray-500 dark:text-slate-400 font-medium">Log in to manage your business</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 p-4 rounded-xl text-sm font-medium mb-6 border border-red-100 dark:border-red-500/20 animate-shake">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="text-sm font-bold text-gray-700 dark:text-slate-200 mb-1.5 block ml-1">Email or Phone</label>
                            <div className="flex gap-2">
                                {isPhone(identifier) && (
                                    <div className="relative">
                                        <select
                                            value={countryCode}
                                            onChange={(e) => setCountryCode(e.target.value)}
                                            className="appearance-none pl-3 pr-8 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-purple-100 focus:border-purple-400 outline-none transition-all font-bold text-sm h-full"
                                        >
                                            {countryCodes.map(c => (
                                                <option key={c.code} value={c.code}>{c.label} {c.code}</option>
                                            ))}
                                        </select>
                                        <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none">
                                            <ChevronDown className="w-4 h-4 text-gray-400" />
                                        </div>
                                    </div>
                                )}
                                <div className="relative group flex-1">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-purple-600 transition-colors">
                                        {!isPhone(identifier) ? <Mail className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-purple-100 focus:border-purple-400 outline-none transition-all font-medium"
                                        placeholder="your@email.com or 98765..."
                                        value={identifier}
                                        onChange={(e) => setIdentifier(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-bold text-gray-700 dark:text-slate-200 mb-1.5 block ml-1">Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-purple-600 transition-colors">
                                    <Lock className="w-5 h-5" />
                                </div>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    className="w-full pl-11 pr-12 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-purple-100 focus:border-purple-400 outline-none transition-all font-medium"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-purple-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-end">
                            <Link to="/forgot-password" title="Forgot Password" id="forgot_password" className="text-sm font-bold text-purple-600 hover:text-purple-700 transition-colors">
                                Forgot password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            id="login_submit"
                            className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-black shadow-xl shadow-purple-200 flex items-center justify-center gap-2 group transition-all active:scale-95 disabled:opacity-70 disabled:active:scale-100"
                        >
                            {loading ? 'Logging in...' : (
                                <>
                                    Log In <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-100 dark:border-slate-700"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white dark:bg-slate-900 px-4 text-gray-400 font-bold tracking-widest">Or continue with</span>
                        </div>
                    </div>

                    <button
                        onClick={handleGoogleLogin}
                        type="button"
                        id="google_login"
                        className="w-full py-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-700 hover:border-gray-200 text-gray-700 dark:text-slate-200 rounded-2xl font-bold shadow-sm flex items-center justify-center gap-3 transition-all active:scale-95"
                    >
                        <Chromium className="w-5 h-5" />
                        Login with Google
                    </button>

                    <p className="text-center mt-8 text-gray-500 dark:text-slate-400 font-medium">
                        Don't have an account?{' '}
                        <Link to="/signup" title="Signup Page" id="signup_link" className="text-purple-600 font-bold hover:underline">
                            Create account
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
