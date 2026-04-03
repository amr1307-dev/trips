import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-ocean text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-teal rounded-xl flex items-center justify-center text-white font-bold text-xl">
                Y
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight">
                YALLATRIP
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Premium Egyptian travel experiences. We specialize in luxury tours, excursions, and private adventures across the Red Sea and beyond.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              {['Home', 'All Tours', 'Destinations', 'About Us', 'Travel Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-teal transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-gray-400">
              {['Help Center', 'Terms & Conditions', 'Privacy Policy', 'Booking Guide', 'Refund Policy', 'FAQ'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-teal transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="text-teal shrink-0" size={20} />
                <span>Marina Hurghada, Red Sea, Egypt</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="text-teal shrink-0" size={20} />
                <span>+20 123 456 7890</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="text-teal shrink-0" size={20} />
                <span>info@yallatrip.com</span>
              </li>
            </ul>
            <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
              <ShieldCheck className="text-teal" size={24} />
              <div className="text-xs">
                <p className="font-bold">Secure Booking</p>
                <p className="text-gray-500">SSL Encrypted Payment</p>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-white/10 mb-10" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-500">
          <p>© 2026 YALLATRIP. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-50 grayscale" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-50 grayscale" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-50 grayscale" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
