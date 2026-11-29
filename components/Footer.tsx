import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Github, Linkedin, Mail } from 'lucide-react';
import AppIcon from '../assets/Appicon.png';

const footerLinks = {
  Product: [
    { label: 'Features', to: '/features' },
    { label: 'Download', to: '/download' },
    { label: 'Changelog', to: '/changelog' },
    { label: 'Documentation', to: '/documentation' },
  ],
  Features: [
    { label: 'Smart Accounting', to: '/features/accounting' },
    { label: 'Inventory', to: '/features/inventory' },
    { label: 'GST & Taxation', to: '/features/taxation' },
    { label: 'Reports', to: '/features/reports' },
    { label: 'Tag Management', to: '/features/tag-management' },
    { label: 'Material Exchange', to: '/features/material-exchange' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms of Service', to: '/terms-of-service' },
  ],
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-20 pb-10">
      <div className="w-[90%] max-w-[1600px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-5 lg:col-span-4">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img src={AppIcon} alt="Mahetaji Logo" className="w-8 h-8 object-cover rounded-md shadow-sm" />
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">Mahetaji</span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed text-sm">
              The integrated desktop software designed specifically for Indian jewelers and retailers. Privacy-first, offline, and deeply secure.
            </p>
            <div className="flex gap-5 mt-8">
              <a href="#" aria-label="Twitter" className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" aria-label="GitHub" className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:support@mahetaji.com" aria-label="Email" className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="col-span-1 md:col-span-7 lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="text-slate-900 dark:text-white font-bold mb-6 text-xs uppercase tracking-widest">{heading}</h4>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm font-medium">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            &copy; {new Date().getFullYear()} Mahetaji. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium">
            <span>Made with</span>
            <span className="text-rose-500">♥</span>
            <span>for Indian businesses</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;