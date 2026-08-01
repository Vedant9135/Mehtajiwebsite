import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Download, ChevronDown, User, LogOut, Settings, Sun, Moon } from 'lucide-react';
import AppIcon from '../assets/Appicon.png';
import { auth } from '../lib/firebase';
import { onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';
import { useTheme } from '../lib/ThemeContext';

interface NavLink {
  label: string;
  href?: string;
  to?: string;
  sectionId?: string;
  children?: { label: string; to: string; description: string }[];
}

const navLinks: NavLink[] = [
  {
    label: 'Features',
    to: '/features'
  },
  { label: 'Documentation', to: '/documentation' },
  { label: 'Changelog', to: '/changelog' },
  { label: 'Download', to: '/download' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const { scrollY } = useScroll();
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  // Listen to auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setOpenDropdown(null);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 50);
    
    if (latest > 100 && latest > previous) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  // Close dropdown on outside click
  useEffect(() => {
    if (!openDropdown) return;
    const handler = () => setOpenDropdown(null);
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [openDropdown]);


  const handleScrollTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  // Scroll to section after navigation
  useEffect(() => {
    if (location.pathname === '/' && location.state && (location.state as any).scrollTo) {
      const id = (location.state as any).scrollTo;
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        navigate('/', { replace: true, state: {} });
      }, 100);
    }
  }, [location, navigate]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || mobileOpen
            ? 'bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] py-3'
            : 'bg-transparent py-5'
          } ${hidden && !mobileOpen ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-20">
          <div className="flex items-center justify-between h-12">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-md shadow-indigo-500/40 group-hover:scale-105 transition-transform flex items-center justify-center">
                <img src={AppIcon} alt="Mahetaji Logo" className="w-10 h-10 object-cover" />
              </div>
              <span className="text-2xl font-bold text-purple-700 tracking-tight">
                Mahetaji
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = link.to && (location.pathname === link.to || location.pathname.startsWith(link.to + '/'));
                const hasChildren = !!link.children;

                if (hasChildren) {
                  return (
                    <div key={link.label} className="relative">
                      <button
                        id={`nav-${link.label.toLowerCase()}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenDropdown(openDropdown === link.label ? null : link.label);
                        }}
                        className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive ? 'text-purple-500 bg-purple-500/10' : 'text-gray-600 dark:text-slate-300 hover:text-purple-500 dark:hover:text-purple-400 hover:bg-gray-50 dark:hover:bg-slate-800'
                          }`}
                      >
                        {link.label}
                        <motion.div animate={{ rotate: openDropdown === link.label ? 180 : 0 }} transition={{ duration: 0.15 }}>
                          <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {openDropdown === link.label && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.97 }}
                            transition={{ duration: 0.15 }}
                            className="absolute top-full left-0 mt-2 w-64 bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl backdrop-saturate-150 border border-white/60 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {(link.children ?? []).map((child) => (
                              <Link
                                key={child.to}
                                to={child.to}
                                className="flex flex-col px-4 py-3 hover:bg-white/50 transition-colors group"
                              >
                                <span className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-purple-500 transition-colors">
                                  {child.label}
                                </span>
                                <span className="text-xs text-gray-500 mt-0.5">{child.description}</span>
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.label}
                    to={link.to ?? '#'}
                    id={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive ? 'text-purple-500 bg-purple-500/10' : 'text-gray-600 dark:text-slate-300 hover:text-purple-500 dark:hover:text-purple-400 hover:bg-gray-50 dark:hover:bg-slate-800'
                      }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-gray-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-500/10 transition-colors"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              {user ? (
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenDropdown(openDropdown === 'profile' ? null : 'profile');
                    }}
                    className="flex items-center gap-2 p-1.5 pr-3 rounded-full bg-purple-50 dark:bg-slate-800 hover:bg-purple-100 dark:hover:bg-slate-700 transition-colors border border-purple-100 dark:border-slate-700 group"
                  >
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="Profile" className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-700 shadow-sm" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-xs">
                        {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                      </div>
                    )}
                    <span className="text-sm font-bold text-gray-700 dark:text-slate-200">{user.displayName?.split(' ')[0] || 'Profile'}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openDropdown === 'profile' ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {openDropdown === 'profile' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-700 overflow-hidden py-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="px-4 py-3 border-b border-gray-50 mb-1">
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Account</p>
                          <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user.email}</p>
                        </div>
                        <Link 
                          to="/profile"
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                        >
                          <Settings className="w-4 h-4" />
                          Settings
                        </Link>
                        <button 
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Log Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-5 py-2 text-sm font-bold text-gray-700 dark:text-slate-200 hover:text-purple-600 transition-colors"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/signup"
                    className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold rounded-full shadow-lg shadow-purple-200 transition-all active:scale-95"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Hamburger & Theme Toggle */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-gray-600 dark:text-slate-300 hover:text-purple-500 dark:hover:text-purple-400 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                id="mobile-menu-toggle"
                className="p-2 rounded-full text-gray-600 dark:text-slate-300 hover:text-purple-500 dark:hover:text-purple-400 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Floating Paper Menu */}
            <motion.div
              className="fixed top-[60px] right-6 sm:right-10 w-64 z-50 bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl backdrop-saturate-150 rounded-2xl rounded-tr-none shadow-2xl shadow-purple-500/20 border border-purple-500/40 flex flex-col origin-top-right md:hidden overflow-hidden"
              initial={{ opacity: 0, scale: 0.4, rotateX: -45, rotateY: 15, y: -20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.4, rotateX: -45, rotateY: 15, y: -20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{ perspective: 1000 }}
            >
              <div className="max-h-[80vh] overflow-y-auto border-2 border-purple-500/60 rounded-2xl rounded-tr-none p-2">
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <div key={link.label}>
                      {link.to && (
                        <Link
                          to={link.to}
                          className={`block px-4 py-3 rounded-xl text-sm font-bold transition-colors ${location.pathname === link.to || location.pathname.startsWith(link.to + '/')
                              ? 'text-purple-500 bg-purple-500/10'
                              : 'text-gray-700 dark:text-slate-200 hover:text-purple-500 hover:bg-white/50'
                            }`}
                        >
                          {link.label}
                        </Link>
                      )}
                    </div>
                  ))}
                  <div className="h-px bg-purple-500/10 my-1 mx-2" />
                  {user ? (
                    <>
                      <div className="px-4 py-3 flex items-center gap-3 bg-purple-50/50 dark:bg-slate-800/80 rounded-xl mx-1 mb-1">
                        <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
                          {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user.displayName || 'User'}</p>
                          <p className="text-xs text-gray-500 dark:text-slate-400 truncate">{user.email}</p>
                        </div>
                      </div>
                      <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Log Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="block px-4 py-3 rounded-xl text-sm font-bold text-gray-700 dark:text-slate-200 hover:text-purple-500 transition-colors"
                      >
                        Log In
                      </Link>
                      <Link
                        to="/signup"
                        className="block px-4 py-3 m-1 bg-purple-600 text-white rounded-xl text-sm font-black text-center shadow-lg shadow-purple-200 active:scale-95 transition-all"
                      >
                        Sign Up
                      </Link>
                    </>
                  )}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;