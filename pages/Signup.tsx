import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, UserPlus, ArrowRight, User, Smartphone, ChevronDown, Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../lib/firebase';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { storeSecureUID } from '../lib/crypto';

const Signup: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [countryCode, setCountryCode] = useState('+91');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);
    const [resendCooldown, setResendCooldown] = useState(0);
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

    // Countdown for resend button cooldown
    React.useEffect(() => {
        if (resendCooldown <= 0) return;
        const timer = setTimeout(() => setResendCooldown(prev => prev - 1), 1000);
        return () => clearTimeout(timer);
    }, [resendCooldown]);

    // Poll for verification status safely while isVerifying is active
    React.useEffect(() => {
        if (!isVerifying) return;

        const checkVerification = setInterval(async () => {
            const user = auth.currentUser;
            if (user) {
                try {
                    await user.reload();
                    if (user.emailVerified) {
                        clearInterval(checkVerification);
                        
                        const fullPhone = `${countryCode}${phone}`;
                        
                        // 1. Save phone mapping in Firestore after verification is successful
                        await setDoc(doc(db, 'users', user.uid), {
                            uid: user.uid,
                            name: name,
                            email: email,
                            phone: fullPhone,
                            createdAt: new Date().toISOString()
                        });

                        // 2. Store UID securely
                        await storeSecureUID(user.uid);
                        
                        setIsVerifying(false);
                        navigate('/download');
                    }
                } catch (err: any) {
                    console.error("Error reloading user or saving details:", err);
                }
            }
        }, 3000);

        return () => clearInterval(checkVerification); // Prevents memory leaks
    }, [isVerifying, name, email, countryCode, phone, navigate]);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            const trimmedEmail = email.trim();
            const userCredential = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
            const user = userCredential.user;

            // 1. Update profile with name immediately
            await updateProfile(user, {
                displayName: name
            });

            // 2. Send verification email (Bypassed)
            // await sendEmailVerification(user);
            
            // 3. Save phone mapping in Firestore directly
            const fullPhone = `${countryCode}${phone}`;
            await setDoc(doc(db, 'users', user.uid), {
                uid: user.uid,
                name: name,
                email: trimmedEmail,
                phone: fullPhone,
                createdAt: new Date().toISOString()
            });

            // 4. Store UID securely
            await storeSecureUID(user.uid);
            
            // 5. Navigate directly
            navigate('/download');
        } catch (err: any) {
            setError(err.message || 'Failed to create account');
        } finally {
            setLoading(false);
        }
    };

    const handleResendEmail = async () => {
        const user = auth.currentUser;
        if (user && resendCooldown === 0) {
            try {
                await sendEmailVerification(user);
                setResendCooldown(60);
            } catch (err: any) {
                setError(err.message || 'Failed to resend verification email');
            }
        }
    };

    if (isVerifying) {
        return (
            <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-slate-50 dark:bg-slate-800 relative overflow-hidden">
                {/* Background Orbs */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md px-4 relative z-10"
                >
                    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/50 dark:border-slate-700/50 rounded-3xl shadow-2xl overflow-hidden p-8 text-center">
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-200"
                        >
                            <Mail className="w-8 h-8 animate-pulse" />
                        </motion.div>
                        
                        <h1 className="text-2xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">Verify Your Email</h1>
                        <p className="text-gray-500 dark:text-slate-400 font-medium mb-6">
                            We've sent a verification link to <br />
                            <span className="text-blue-600 font-bold">{email}</span>
                        </p>
                        
                        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50  p-4 mb-6 text-sm text-blue-700 dark:text-blue-300 font-medium leading-relaxed">
                            Please check your inbox (and <strong>Spam/Junk</strong> folders) and click the link to verify your account.
                        </div>

                        {error && (
                            <div className="bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 p-4  text-sm font-medium mb-6 border border-red-100 dark:border-red-500/20">
                                {error}
                            </div>
                        )}

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={handleResendEmail}
                                disabled={resendCooldown > 0}
                                className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:hover:bg-blue-400 text-white rounded-2xl font-black shadow-xl shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-2"
                            >
                                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Verification Email'}
                            </button>
                            <button
                                onClick={() => {
                                    setIsVerifying(false);
                                    setError('');
                                }}
                                className="w-full py-3 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 rounded-2xl font-bold transition-all active:scale-95"
                            >
                                Edit Email / Back
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-slate-50 dark:bg-slate-800 relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md px-4 relative z-10"
            >
                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/50 dark:border-slate-700/50 rounded-3xl shadow-2xl overflow-hidden p-8">
                    <div className="text-center mb-8">
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200"
                        >
                            <UserPlus className="w-8 h-8" />
                        </motion.div>
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">Create Account</h1>
                        <p className="text-gray-500 dark:text-slate-400 font-medium">Join Mahetaji to grow your business</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 p-4  text-sm font-medium mb-6 border border-red-100 dark:border-red-500/20 animate-shake">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSignup} className="space-y-4">
                        <div>
                            <label className="text-sm font-bold text-gray-700 dark:text-slate-200 mb-1.5 block ml-1">Full Name</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                                    <User className="w-5 h-5" />
                                </div>
                                <input
                                    type="text"
                                    required
                                    className="w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700  focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-medium"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            <div>
                                <label className="text-sm font-bold text-gray-700 dark:text-slate-200 mb-1.5 block ml-1">Email Address</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700  focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-medium"
                                        placeholder="your@email.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-bold text-gray-700 dark:text-slate-200 mb-1.5 block ml-1">Phone Number</label>
                                <div className="flex gap-2">
                                    <div className="relative">
                                        <select
                                            value={countryCode}
                                            onChange={(e) => setCountryCode(e.target.value)}
                                            className="appearance-none pl-3 pr-8 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700  focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-bold text-sm h-full"
                                        >
                                            {countryCodes.map(c => (
                                                <option key={c.code} value={c.code}>{c.label} {c.code}</option>
                                            ))}
                                        </select>
                                        <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none">
                                            <ChevronDown className="w-4 h-4 text-gray-400" />
                                        </div>
                                    </div>
                                    <div className="relative group flex-1">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                                            <Smartphone className="w-5 h-5" />
                                        </div>
                                        <input
                                            type="tel"
                                            required
                                            className="w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700  focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-medium"
                                            placeholder="98765 43210"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-bold text-gray-700 dark:text-slate-200 mb-1.5 block ml-1">Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                                    <Lock className="w-5 h-5" />
                                </div>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    className="w-full pl-11 pr-12 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700  focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-medium"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-blue-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-bold text-gray-700 dark:text-slate-200 mb-1.5 block ml-1">Confirm Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                                    <Lock className="w-5 h-5" />
                                </div>
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    required
                                    className="w-full pl-11 pr-12 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700  focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all font-medium"
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-blue-600 transition-colors"
                                >
                                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            id="signup_submit"
                            className="w-full mt-4 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black shadow-xl shadow-blue-200 flex items-center justify-center gap-2 group transition-all active:scale-95 disabled:opacity-70 disabled:active:scale-100"
                        >
                            {loading ? 'Creating account...' : (
                                <>
                                    Sign Up <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center mt-8 text-gray-500 dark:text-slate-400 font-medium">
                        Already have an account?{' '}
                        <Link to="/login" title="Login Page" id="login_link" className="text-blue-600 font-bold hover:underline">
                            Log In
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Signup;
