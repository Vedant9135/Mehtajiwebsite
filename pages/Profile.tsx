import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    User, Mail, Smartphone, Lock, Bell, Shield,
    ChevronRight, Camera, LogOut, Save, Globe,
    CreditCard, ExternalLink, Eye, EyeOff, CheckCircle,
    KeyRound, Copy
} from 'lucide-react';
import { auth, db, storage } from '../lib/firebase';
import { onAuthStateChanged, updateProfile, updatePassword, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { doc, getDoc, updateDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useNavigate } from 'react-router-dom';
import { encryptLicenseKey } from '../lib/crypto';

const Profile: React.FC = () => {
    const [user, setUser] = useState<any>(null);
    const [userData, setUserData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [activeTab, setActiveTab] = useState('personal');
    const navigate = useNavigate();

    // Form states
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    // Password states
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [passError, setPassError] = useState('');
    const [passSuccess, setPassSuccess] = useState('');
    const [licenseKey, setLicenseKey] = useState('MTJ-XXXX-XXXX-XXXX');
    const [copied, setCopied] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState('basic');
    const [selectedBilling, setSelectedBilling] = useState('monthly');
    const [customMinutes, setCustomMinutes] = useState(30);
    const [customHours, setCustomHours] = useState(1);

    const fileInputRef = React.useRef<HTMLInputElement>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                setName(currentUser.displayName || '');

                // Fetch extra data from Firestore
                const docRef = doc(db, 'users', currentUser.uid);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setUserData(docSnap.data());
                    setPhone(docSnap.data().phone || '');
                }
                setLoading(false);
            } else {
                navigate('/login');
            }
        });
        return () => unsubscribe();
    }, [navigate]);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !user) return;

        setUploading(true);
        try {
            const storageRef = ref(storage, `profiles/${user.uid}`);
            await uploadBytes(storageRef, file);
            const downloadURL = await getDownloadURL(storageRef);

            // Update Auth Profile
            await updateProfile(user, { photoURL: downloadURL });

            // Update Firestore
            const docRef = doc(db, 'users', user.uid);
            await updateDoc(docRef, { photoURL: downloadURL });

            setUser({ ...user, photoURL: downloadURL });
            alert('Profile picture updated!');
        } catch (error) {
            console.error('Upload error:', error);
            alert('Failed to upload image');
        } finally {
            setUploading(false);
        }
    };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setPassError('');
        setPassSuccess('');

        if (newPassword !== confirmNewPassword) {
            setPassError('New passwords do not match');
            return;
        }

        setSaving(true);
        try {
            // Re-authenticate user before password change (Firebase requirement)
            const credential = EmailAuthProvider.credential(user.email, currentPassword);
            await reauthenticateWithCredential(user, credential);

            await updatePassword(user, newPassword);
            setPassSuccess('Password updated successfully!');
            setCurrentPassword('');
            setNewPassword('');
            setConfirmNewPassword('');
        } catch (error: any) {
            console.error('Password error:', error);
            setPassError(error.message || 'Failed to update password. Check current password.');
        } finally {
            setSaving(false);
        }
    };

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            // Update Firebase Auth Profile
            if (user) {
                await updateProfile(user, { displayName: name });

                // Update Firestore (using setDoc with merge: true in case doc doesn't exist)
                const docRef = doc(db, 'users', user.uid);
                await setDoc(docRef, {
                    name: name,
                    phone: phone,
                    uid: user.uid,
                    email: user.email
                }, { merge: true });
                alert('Profile updated successfully!');
            }
        } catch (error) {
            console.error('Update error:', error);
            alert('Failed to update profile');
        } finally {
            setSaving(false);
        }
    };

    const generateKey = async () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let randomPart = '';
        for (let i = 0; i < 8; i++) {
            randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        if (!user) return;

        const planCodes: Record<string, string> = { basic: 'B', silver: 'S', gold: 'G' };
        const billingCodes: Record<string, string> = {
            'custom-hours': 'CH', 'custom-minutes': 'CM',
            monthly: 'M', quarterly: 'Q', 'semi-annual': 'SA', annual: 'A'
        };

        // Calculate Expiry
        const now = new Date();
        const expiry = new Date(now);

        if (selectedBilling === 'custom-hours') {
            const hours = Math.max(1, customHours);
            expiry.setHours(now.getHours() + hours);
        } else if (selectedBilling === 'custom-minutes') {
            const mins = Math.max(1, customMinutes);
            expiry.setTime(now.getTime() + mins * 60 * 1000);
        } else if (selectedBilling === 'monthly') {
            expiry.setMonth(now.getMonth() + 1);
            expiry.setDate(expiry.getDate() - 1);
        } else if (selectedBilling === 'quarterly') {
            expiry.setMonth(now.getMonth() + 3);
            expiry.setDate(expiry.getDate() - 1);
        } else if (selectedBilling === 'semi-annual') {
            expiry.setMonth(now.getMonth() + 6);
            expiry.setDate(expiry.getDate() - 1);
        } else if (selectedBilling === 'annual') {
            expiry.setFullYear(now.getFullYear() + 1);
            expiry.setDate(expiry.getDate() - 1);
        }

        const pad = (n: number) => n.toString().padStart(2, '0');
        const expiryStr = `${pad(expiry.getDate())}${pad(expiry.getMonth() + 1)}${expiry.getFullYear()}${pad(expiry.getHours())}${pad(expiry.getMinutes())}${pad(expiry.getSeconds())}`;

        const newKey = `MTJ-${user.uid}-${randomPart}-${planCodes[selectedPlan]}${billingCodes[selectedBilling]}-${expiryStr}`;
        const encrypted = await encryptLicenseKey(newKey);
        const fullKey = `MTJE-${encrypted}`;
        setLicenseKey(fullKey);

        // Upload key + metadata to Firestore under the user's document
        if (user) {
            try {
                const userDocRef = doc(db, 'users', user.uid);
                await setDoc(userDocRef, {
                    name: user.displayName || '',
                    email: user.email || '',
                    uid: user.uid,
                    phone: phone || '',
                    licenseKey: {
                        key: fullKey,
                        plan: selectedPlan,
                        duration: selectedBilling,
                        createdAt: now.toISOString(),
                        expiresAt: expiry.toISOString(),
                    }
                }, { merge: true });

                // Update local state so the "Current Active Key" section refreshes instantly
                setUserData((prev: any) => ({
                    ...prev,
                    licenseKey: {
                        key: fullKey,
                        plan: selectedPlan,
                        duration: selectedBilling,
                        createdAt: now.toISOString(),
                        expiresAt: expiry.toISOString(),
                    }
                }));
            } catch (error) {
                console.error('[License] Failed to save key to Firebase:', error);
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-800">
                <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    const tabs = [
        { id: 'personal', label: 'Personal Info', icon: User },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'keys', label: 'Get my key', icon: KeyRound },
        { id: 'notifications', label: 'Notifications', icon: Bell },
    ];

    return (
        <div className="min-h-screen pt-28 pb-20 bg-slate-50/50 dark:bg-slate-800/50">
            <div className="max-w-[80%] mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-2">Account Settings</h1>
                        <p className="text-gray-500 dark:text-slate-400 font-medium">Manage your personal information and preferences.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => auth.signOut()}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-red-600 font-bold hover:bg-red-50 transition-all active:scale-95"
                        >
                            <LogOut className="w-4 h-4" />
                            Log Out
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Sidebar Tabs */}
                    <div className="lg:col-span-3 space-y-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${activeTab === tab.id
                                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-200 scale-105'
                                    : 'bg-white dark:bg-slate-900 text-gray-600 dark:text-slate-300 hover:bg-white/80 border border-transparent hover:border-purple-100'
                                    }`}
                            >
                                <tab.icon className="w-5 h-5" />
                                {tab.label}
                                {activeTab === tab.id && <ChevronRight className="w-4 h-4 ml-auto" />}
                            </button>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="lg:col-span-9">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-xl shadow-gray-200/50 p-8"
                        >
                            {activeTab === 'personal' && (
                                <form onSubmit={handleUpdateProfile}>
                                    <div className="flex flex-col md:flex-row gap-8 items-start mb-10">
                                        <div className="relative group">
                                            <div className="w-24 h-24 rounded-3xl bg-purple-100 flex items-center justify-center text-purple-600 border-4 border-white dark:border-slate-700 shadow-lg overflow-hidden">
                                                {uploading ? (
                                                    <div className="animate-spin w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full" />
                                                ) : user?.photoURL ? (
                                                    <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="text-3xl font-black">{name.charAt(0)}</span>
                                                )}
                                            </div>
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                className="hidden"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => fileInputRef.current?.click()}
                                                className="absolute -bottom-2 -right-2 p-2 bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 text-purple-600 hover:scale-110 transition-transform"
                                            >
                                                <Camera className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Profile Photo</h3>
                                            <p className="text-sm text-gray-500 dark:text-slate-400 mb-4">Your photo will be used on the dashboard and shared with your team.</p>
                                            <div className="flex gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => fileInputRef.current?.click()}
                                                    className="text-xs font-bold px-3 py-1.5 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors"
                                                >
                                                    {uploading ? 'Uploading...' : 'Change Photo'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700 dark:text-slate-200 ml-1">Full Name</label>
                                            <div className="relative group">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-600" />
                                                <input
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all font-medium"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2 opacity-70">
                                            <label className="text-sm font-bold text-gray-700 dark:text-slate-200 ml-1">Email Address (Primary)</label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                <input
                                                    type="email"
                                                    value={user?.email || ''}
                                                    disabled
                                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl outline-none cursor-not-allowed font-medium"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700 dark:text-slate-200 ml-1">Phone Number</label>
                                            <div className="relative group">
                                                <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-600" />
                                                <input
                                                    type="tel"
                                                    value={phone}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all font-medium"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700 dark:text-slate-200 ml-1">Timezone</label>
                                            <div className="relative group">
                                                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-600" />
                                                <select className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all font-medium appearance-none">
                                                    <option>(GMT+05:30) Mumbai, India</option>
                                                    <option>(GMT-05:00) Eastern Time</option>
                                                    <option>(GMT+00:00) London, UK</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-10 pt-6 border-t border-gray-50 flex justify-end">
                                        <button
                                            type="submit"
                                            disabled={saving}
                                            className="flex items-center gap-2 px-8 py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-2xl shadow-xl shadow-purple-200 transition-all active:scale-95 disabled:opacity-70"
                                        >
                                            {saving ? 'Saving...' : (
                                                <>
                                                    <Save className="w-5 h-5" />
                                                    Save Changes
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            )}

                            {activeTab === 'security' && (
                                <div className="space-y-10">
                                    <form onSubmit={handleChangePassword} className="space-y-6">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Change Password</h3>
                                            <p className="text-gray-500 dark:text-slate-400 text-sm">Update your password to keep your account secure.</p>
                                        </div>

                                        {passError && <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-bold">{passError}</div>}
                                        {passSuccess && <div className="p-4 bg-green-50 border border-green-100 text-green-600 rounded-xl text-sm font-bold flex items-center gap-2">
                                            <CheckCircle className="w-5 h-5" /> {passSuccess}
                                        </div>}

                                        <div className="grid grid-cols-1 gap-6 max-w-md">
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 dark:text-slate-200 ml-1">Current Password</label>
                                                <div className="relative group">
                                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type={showPass ? 'text' : 'password'}
                                                        required
                                                        value={currentPassword}
                                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                                        className="w-full pl-12 pr-12 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all font-medium"
                                                        placeholder="••••••••"
                                                    />
                                                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors">
                                                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 dark:text-slate-200 ml-1">New Password</label>
                                                <div className="relative">
                                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type={showPass ? 'text' : 'password'}
                                                        required
                                                        value={newPassword}
                                                        onChange={(e) => setNewPassword(e.target.value)}
                                                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all font-medium"
                                                        placeholder="••••••••"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-gray-700 dark:text-slate-200 ml-1">Confirm New Password</label>
                                                <div className="relative">
                                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                                    <input
                                                        type={showPass ? 'text' : 'password'}
                                                        required
                                                        value={confirmNewPassword}
                                                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                                                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all font-medium"
                                                        placeholder="••••••••"
                                                    />
                                                </div>
                                                <button
                                                    type="submit"
                                                    disabled={saving}
                                                    className="w-full py-4 bg-gray-900 text-white font-black rounded-2xl hover:bg-black transition-all shadow-xl shadow-gray-200 disabled:opacity-70 active:scale-95"
                                                >
                                                    {saving ? 'Processing...' : 'Update Password'}
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {activeTab === 'keys' && (
                                <div className="space-y-10">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Product License Key</h3>
                                            <p className="text-gray-500 dark:text-slate-400 text-sm">Select your plan and get your unique activation key.</p>
                                        </div>
                                        <div className="px-4 py-2 bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-full text-xs font-black uppercase tracking-widest border border-purple-100 dark:border-purple-500/20">
                                            {selectedPlan} Plan • {selectedBilling === 'custom-minutes' ? `${customMinutes} min` : selectedBilling === 'custom-hours' ? `${customHours} hr` : selectedBilling}
                                        </div>
                                    </div>

                                    {/* Plan Selection */}
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-gray-700 dark:text-slate-200 ml-1">Select License Tier</label>
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                            {[
                                                { id: 'basic', label: 'Basic', color: 'bg-blue-500' },
                                                { id: 'silver', label: 'Silver', color: 'bg-slate-400' },
                                                { id: 'gold', label: 'Gold', color: 'bg-amber-400' }
                                            ].map((plan) => (
                                                <button
                                                    key={plan.id}
                                                    onClick={() => setSelectedPlan(plan.id)}
                                                    className={`relative p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 group ${selectedPlan === plan.id
                                                        ? 'border-purple-600 bg-purple-50/50 dark:bg-purple-500/10'
                                                        : 'border-gray-100 dark:border-slate-700 hover:border-purple-200 bg-white dark:bg-slate-900'
                                                        }`}
                                                >
                                                    <div className={`w-3 h-3 rounded-full ${plan.color} shadow-sm`} />
                                                    <span className={`font-bold ${selectedPlan === plan.id ? 'text-purple-600' : 'text-gray-600 dark:text-slate-300'}`}>
                                                        {plan.label}
                                                    </span>
                                                    {selectedPlan === plan.id && (
                                                        <div className="absolute top-2 right-2">
                                                            <CheckCircle className="w-4 h-4 text-purple-600" />
                                                        </div>
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Duration / Billing Selection */}
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-gray-700 dark:text-slate-200 ml-1">Key Duration</label>
                                        <div className="flex flex-wrap gap-3">
                                            {[
                                                { id: 'custom-hours', label: 'Custom Hours' },
                                                { id: 'custom-minutes', label: 'Custom Minutes' },
                                                { id: 'monthly', label: 'Monthly' },
                                                { id: 'quarterly', label: 'Quarterly' },
                                                { id: 'semi-annual', label: 'Semi-annual' },
                                                { id: 'annual', label: 'Annual' }
                                            ].map((cycle) => (
                                                <button
                                                    key={cycle.id}
                                                    onClick={() => setSelectedBilling(cycle.id)}
                                                    className={`px-6 py-3 rounded-xl text-sm font-bold transition-all border ${selectedBilling === cycle.id
                                                        ? 'bg-gray-900 text-white border-gray-900 shadow-lg'
                                                        : 'bg-white dark:bg-slate-900 text-gray-600 dark:text-slate-300 border-gray-100 dark:border-slate-700 hover:border-purple-200'
                                                        }`}
                                                >
                                                    {cycle.label}
                                                </button>
                                            ))}
                                        </div>

                                        {/* Custom hours input */}
                                        {selectedBilling === 'custom-hours' && (
                                            <div className="mt-4 flex items-center gap-4 max-w-xs">
                                                <label className="text-sm font-bold text-gray-700 dark:text-slate-200 whitespace-nowrap">Hours:</label>
                                                <input
                                                    type="number"
                                                    min={1}
                                                    max={8760}
                                                    value={customHours}
                                                    onChange={(e) => setCustomHours(Math.max(1, parseInt(e.target.value) || 1))}
                                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all font-mono font-bold text-center"
                                                />
                                            </div>
                                        )}

                                        {/* Custom minutes input */}
                                        {selectedBilling === 'custom-minutes' && (
                                            <div className="mt-4 flex items-center gap-4 max-w-xs">
                                                <label className="text-sm font-bold text-gray-700 dark:text-slate-200 whitespace-nowrap">Minutes:</label>
                                                <input
                                                    type="number"
                                                    min={1}
                                                    max={525600}
                                                    value={customMinutes}
                                                    onChange={(e) => setCustomMinutes(Math.max(1, parseInt(e.target.value) || 1))}
                                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-2xl outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all font-mono font-bold text-center"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    <div className="p-8 bg-purple-50 dark:bg-slate-800/80 rounded-3xl border border-purple-100 dark:border-slate-700 border-dashed relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4 opacity-10">
                                            <KeyRound className="w-24 h-24" />
                                        </div>

                                        <div className="relative z-10">
                                            <div className="flex items-center justify-between mb-3">
                                                <label className="text-xs font-black text-purple-600 uppercase tracking-widest block">Your Secret Key</label>
                                                <button
                                                    onClick={generateKey}
                                                    className="text-xs font-bold text-purple-600 hover:text-purple-700 underline"
                                                >
                                                    Generate New Key
                                                </button>
                                            </div>
                                            <div className="flex flex-col sm:flex-row gap-4">
                                                <div className="flex-1 bg-white dark:bg-slate-900 border border-purple-200 px-6 py-4 rounded-2xl font-mono text-sm md:text-base font-bold text-gray-800 dark:text-slate-100 tracking-wider flex items-center shadow-sm overflow-x-auto whitespace-nowrap">
                                                    {licenseKey}
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(licenseKey);
                                                        setCopied(true);
                                                        setTimeout(() => setCopied(false), 2000);
                                                    }}
                                                    className={`flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-black transition-all active:scale-95 whitespace-nowrap ${copied
                                                        ? 'bg-green-500 text-white shadow-lg shadow-green-200'
                                                        : 'bg-purple-600 text-white shadow-lg shadow-purple-200 hover:bg-purple-700'
                                                        }`}
                                                >
                                                    {copied ? (
                                                        <>
                                                            <CheckCircle className="w-5 h-5" />
                                                            Copied!
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Copy className="w-5 h-5" />
                                                            Copy Key
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Current Active Key from Firebase */}
                                    {userData?.licenseKey ? (
                                        <div className="p-6 bg-emerald-50 dark:bg-emerald-900/10 rounded-3xl border border-emerald-200 dark:border-emerald-800 space-y-4">
                                            <div className="flex items-center gap-2 mb-1">
                                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                                                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                                                    Current Active Key
                                                </span>
                                            </div>

                                            <div className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-700 px-5 py-3 rounded-2xl font-mono text-xs font-bold text-gray-800 dark:text-slate-100 tracking-wider overflow-x-auto whitespace-nowrap select-all">
                                                {userData.licenseKey.key}
                                            </div>

                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                                <div>
                                                    <span className="text-gray-500 dark:text-slate-400 text-xs font-medium block mb-0.5">Plan</span>
                                                    <p className="font-bold text-gray-900 dark:text-white capitalize">
                                                        {userData.licenseKey.plan || 'N/A'}
                                                    </p>
                                                </div>
                                                <div>
                                                    <span className="text-gray-500 dark:text-slate-400 text-xs font-medium block mb-0.5">Duration</span>
                                                    <p className="font-bold text-gray-900 dark:text-white">
                                                        {userData.licenseKey.duration?.replace('custom-', '').replace('-', ' ') || 'N/A'}
                                                    </p>
                                                </div>
                                                <div>
                                                    <span className="text-gray-500 dark:text-slate-400 text-xs font-medium block mb-0.5">Created</span>
                                                    <p className="font-bold text-gray-900 dark:text-white">
                                                        {userData.licenseKey.createdAt
                                                            ? new Date(userData.licenseKey.createdAt).toLocaleString()
                                                            : 'N/A'}
                                                    </p>
                                                </div>
                                                <div>
                                                    <span className="text-gray-500 dark:text-slate-400 text-xs font-medium block mb-0.5">Expires</span>
                                                    <p className={`font-bold font-mono ${new Date(userData.licenseKey.expiresAt) > new Date()
                                                        ? 'text-emerald-600 dark:text-emerald-400'
                                                        : 'text-red-600 dark:text-red-400'
                                                        }`}>
                                                        {userData.licenseKey.expiresAt
                                                            ? new Date(userData.licenseKey.expiresAt).toLocaleString()
                                                            : 'N/A'}
                                                    </p>
                                                </div>
                                                <div className="col-span-2">
                                                    <span className="text-gray-500 dark:text-slate-400 text-xs font-medium block mb-0.5">Linked Device</span>
                                                    <div className="flex flex-col gap-1">
                                                        <p className="font-bold text-gray-900 dark:text-white font-mono text-[10px] truncate">
                                                            {userData.licenseKey.deviceName || 'No Name'}
                                                        </p>
                                                        <p className="text-[10px] text-gray-500 dark:text-slate-500 font-mono truncate">
                                                            {userData.licenseKey.deviceOS || 'No OS Info'}
                                                        </p>
                                                        <p className="text-[9px] text-gray-400 dark:text-slate-600 font-mono truncate">
                                                            ID: {userData.licenseKey.deviceId || 'None'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Status */}
                                            {userData.licenseKey.expiresAt && (
                                                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest ${new Date(userData.licenseKey.expiresAt) > new Date()
                                                    ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                                                    : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                                                    }`}>
                                                    <div className={`w-1.5 h-1.5 rounded-full ${new Date(userData.licenseKey.expiresAt) > new Date()
                                                        ? 'bg-emerald-500'
                                                        : 'bg-red-500'
                                                        }`} />
                                                    {new Date(userData.licenseKey.expiresAt) > new Date() ? 'Active' : 'Expired'}
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="p-6 bg-gray-50 dark:bg-slate-800 rounded-3xl border border-gray-100 dark:border-slate-700 text-center">
                                            <p className="text-sm text-gray-500 dark:text-slate-400">No active license key. Generate one above to get started.</p>
                                        </div>
                                    )}

                                    <div className="space-y-4">
                                        <h4 className="font-bold text-gray-900 dark:text-white">How to use your key:</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            {[
                                                { step: '01', title: 'Download', desc: 'Install the desktop app' },
                                                { step: '02', title: 'Open App', desc: 'Launch and go to settings' },
                                                { step: '03', title: 'Activate', desc: 'Paste your key to unlock' }
                                            ].map((s, i) => (
                                                <div key={i} className="p-4 bg-gray-50 dark:bg-slate-800 rounded-2xl">
                                                    <span className="text-xs font-black text-purple-600 block mb-1">{s.step}</span>
                                                    <p className="text-sm font-bold text-gray-900 dark:text-white">{s.title}</p>
                                                    <p className="text-xs text-gray-500 dark:text-slate-400">{s.desc}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'notifications' && (
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Notification Preferences</h3>
                                        <p className="text-gray-500 dark:text-slate-400 text-sm">Control how and when you receive updates.</p>
                                    </div>

                                    <div className="space-y-2">
                                        {[
                                            { label: 'Email Notifications', desc: 'Get updates on your daily reports', active: true },
                                            { label: 'Marketing Emails', desc: 'New feature announcements and tips', active: false },
                                            { label: 'Security Alerts', desc: 'Critical alerts about your account', active: true }
                                        ].map((n, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                                                <div>
                                                    <p className="text-sm font-bold text-gray-900 dark:text-white">{n.label}</p>
                                                    <p className="text-xs text-gray-400">{n.desc}</p>
                                                </div>
                                                <div className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${n.active ? 'bg-purple-600' : 'bg-gray-200 dark:bg-slate-700'}`}>
                                                    <div className={`absolute top-1 w-4 h-4 bg-white dark:bg-slate-900 rounded-full transition-all ${n.active ? 'right-1' : 'left-1'}`}></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Profile;
