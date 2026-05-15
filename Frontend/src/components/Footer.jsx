import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-primary">CareLoop</span>
            </Link>
            <p className="text-text-muted leading-relaxed mb-6">
              Empowering families with seamless healthcare management. Book doctors, store records, and track recovery all in one place.
            </p>
            <div className="flex gap-4">
              {['twitter', 'facebook', 'instagram', 'linkedin'].map((social) => (
                <a key={social} href={`#${social}`} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-text-muted hover:bg-primary hover:text-white transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current mask-icon" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-text-primary mb-6">Platform</h4>
            <ul className="space-y-4">
              <li><Link to="/patient/find-doctor" className="text-text-muted hover:text-primary transition-colors">Find Doctors</Link></li>
              <li><Link to="/patient/health-vault" className="text-text-muted hover:text-primary transition-colors">Health Vault</Link></li>
              <li><Link to="/patient/mindspace" className="text-text-muted hover:text-primary transition-colors">MindSpace</Link></li>
              <li><Link to="/patient/recovery" className="text-text-muted hover:text-primary transition-colors">Recovery Tracker</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-bold text-text-primary mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-text-muted hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="text-text-muted hover:text-primary transition-colors">Careers</Link></li>
              <li><Link to="/privacy" className="text-text-muted hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-text-muted hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-text-primary mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-text-muted">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                support@careloop.com
              </li>
              <li className="flex gap-3 text-text-muted">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                123 Health Street, Wellness City
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted text-center">
          <p>© 2025 CareLoop. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#privacy" className="hover:text-primary">Privacy</a>
            <a href="#terms" className="hover:text-primary">Terms</a>
            <a href="#cookies" className="hover:text-primary">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
