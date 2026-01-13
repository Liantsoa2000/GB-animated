import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Product', href: '#product' },
  { label: 'Notes', href: '#notes' },
  { label: 'Ingredients', href: '#ingredients' },
  { label: 'Nutrition', href: '#nutrition' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 2.6 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
        isScrolled || isMobileOpen
          ? 'bg-white/95 backdrop-blur-md border-gold-500/20 py-4 shadow-sm'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-display text-xl tracking-[0.15em] uppercase font-bold transition-colors">
          <span className="text-gold-500">Gold</span> <span className={isScrolled || isMobileOpen ? 'text-deep-blue' : 'text-white'}>Blanche</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-xs tracking-widest uppercase transition-colors hover:text-gold-500 ${isScrolled ? 'text-deep-blue/70' : 'text-white/80'}`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#product"
            className={`px-6 py-2 border text-xs tracking-widest uppercase transition-all duration-300 rounded-full hover:bg-gold-500 hover:border-gold-500 hover:text-white ${
              isScrolled 
                ? 'border-deep-blue text-deep-blue' 
                : 'border-white text-white'
            }`}
          >
            Buy Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={isScrolled || isMobileOpen ? 'text-deep-blue' : 'text-white'}
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-white border-b border-gray-100"
          >
            <div className="flex flex-col items-center py-8 space-y-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="text-sm tracking-widest uppercase text-deep-blue/80 hover:text-gold-500"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#product"
                onClick={() => setIsMobileOpen(false)}
                className="mt-4 px-8 py-3 bg-gold-500 text-white text-xs tracking-widest uppercase font-bold rounded-full"
              >
                Buy Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;