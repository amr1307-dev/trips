import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, Phone, Search, Heart, User } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Tours', href: '#tours' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'About', href: '#about' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/90 backdrop-blur-lg shadow-lg py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-teal rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-teal/30">
            Y
          </div>
          <span className={`text-2xl font-serif font-bold tracking-tight ${isScrolled ? 'text-ocean' : 'text-white'}`}>
            YALLATRIP
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-teal ${
                isScrolled ? 'text-ocean' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <button className={`p-2 rounded-full transition-colors ${isScrolled ? 'text-ocean hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}>
            <Search size={20} />
          </button>
          <button className={`p-2 rounded-full transition-colors ${isScrolled ? 'text-ocean hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}>
            <Globe size={20} />
          </button>
          <button className="btn-primary py-2.5 px-6 text-sm">
            Book Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`lg:hidden p-2 rounded-xl ${isScrolled ? 'text-ocean' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 lg:hidden"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-ocean hover:text-teal transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-gray-100" />
              <div className="flex items-center justify-between">
                <div className="flex gap-4">
                  <button className="p-3 bg-gray-50 rounded-xl text-ocean"><Globe size={20} /></button>
                  <button className="p-3 bg-gray-50 rounded-xl text-ocean"><Search size={20} /></button>
                </div>
                <button className="btn-primary py-3 px-8">Book Now</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
