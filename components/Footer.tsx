import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-midnight text-white py-12 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-center md:text-left">
          <h3 className="font-display text-xl uppercase tracking-widest font-bold mb-2"><span className="text-gold-500">Gold</span> <span className="text-white">Blanche</span></h3>
          <p className="text-slate-500 text-xs">© 2024 Gold Blanche Brewery. All rights reserved.</p>
        </div>

        <div className="flex space-x-6">
          <a href="#" className="text-slate-400 hover:text-gold-500 transition-colors"><Instagram size={20} /></a>
          <a href="#" className="text-slate-400 hover:text-gold-500 transition-colors"><Twitter size={20} /></a>
          <a href="#" className="text-slate-400 hover:text-gold-500 transition-colors"><Facebook size={20} /></a>
        </div>
        
        <div className="text-center md:text-right text-xs text-slate-500 uppercase tracking-widest space-x-4">
           <a href="#" className="hover:text-white transition-colors">Privacy</a>
           <a href="#" className="hover:text-white transition-colors">Terms</a>
           <span className="block mt-2 text-[10px] text-slate-600">Drink Responsibly</span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;