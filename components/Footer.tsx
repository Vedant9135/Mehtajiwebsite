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
    { label: 'Smart Accounting', to: '/features/smart-accounting' },
    { label: 'Inventory', to: '/features/inventory-management' },
    { label: 'GST & Taxation', to: '/features/taxation' },
    { label: 'Reports', to: '/features/advanced-reports' },
    { label: 'Trade-in & Exchange', to: '/features/jewelry-exchange' },
    { label: 'Offline POS', to: '/features/companion-scanning' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms of Service', to: '/terms-of-service' },
  ],
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 pt-16 pb-8">
      <div className="w-full px-4 sm:px-8 lg:px-20 xl:px-32">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <p className="text-gray-600 dark:text-slate-300 max-w-sm leading-relaxed text-sm">
              The smart, AI-powered accounting solution for modern Indian businesses. Privacy-first, offline, and secure.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-purple-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" aria-label="GitHub" className="text-gray-400 hover:text-purple-500 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-purple-500 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:support@mahetaji.com" aria-label="Email" className="text-gray-400 hover:text-purple-500 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-gray-900 dark:text-white font-bold mb-4 text-sm uppercase tracking-wide">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-gray-600 dark:text-slate-300 hover:text-purple-500 transition-colors text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 dark:border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 dark:text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Mahetaji. All rights reserved.
          </p>
          <p className="text-gray-400 text-xs">
            Made with ♥ for Indian businesses
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;