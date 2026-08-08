import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Mail, Phone, MapPin, Twitter, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6 text-white">
              <Home size={28} className="text-primary" />
              <span className="text-2xl font-black tracking-tight">SafeHome</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Leading provider of residential and commercial property inspections. We deliver clarity and confidence for every property transaction.
            </p>
            <div className="flex gap-4">
              <a href="#" className="size-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="size-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="size-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h6 className="text-white font-bold mb-6">Quick Links</h6>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h6 className="text-white font-bold mb-6">Services</h6>
            <ul className="space-y-4 text-sm">
              <li><Link to="/services" className="hover:text-white transition-colors">Pre-Purchase Inspection</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Commercial Inspection</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Mold & Air Quality</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Radon Testing</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Infrared Thermography</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h6 className="text-white font-bold mb-6">Contact Info</h6>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0" />
                <span>123 Inspector Way, Suite 100<br />Real Estate City, ST 54321</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <span>info@safehomeinspections.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p>© 2024 SafeHome Inspections. All Rights Reserved. Licensed & Insured.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
