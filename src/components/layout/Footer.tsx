import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark/95 border-t border-white/5 pt-32 pb-12 px-6 lg:px-12 text-white">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
        <div>
          <h2 className="text-xl font-display font-semibold tracking-[0.4em] uppercase mb-8 text-gold">ONYX ATELIER</h2>
          <p className="text-white/40 text-[10px] max-w-xs leading-relaxed uppercase tracking-[0.2em] font-medium">
            Elevating the cinematic experience of luxury apparel. Crafted for the bold, the confident, and the timeless.
          </p>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold mb-10">Collections</h3>
          <ul className="space-y-6">
            <li><Link to="/category/Men" className="text-xs tracking-widest text-white/60 hover:text-white transition-colors flex items-center gap-2 group uppercase">Men <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-gold" /></Link></li>
            <li><Link to="/category/Women" className="text-xs tracking-widest text-white/60 hover:text-white transition-colors flex items-center gap-2 group uppercase">Women <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-gold" /></Link></li>
            <li><Link to="/shop?filter=new" className="text-xs tracking-widest text-white/60 hover:text-white transition-colors flex items-center gap-2 group uppercase">New Drops <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-gold" /></Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold mb-10">Atelier</h3>
          <ul className="space-y-6">
            <li><Link to="/about" className="text-xs tracking-widest text-white/60 hover:text-white transition-colors uppercase">Our Story</Link></li>
            <li><Link to="/sustainability" className="text-xs tracking-widest text-white/60 hover:text-white transition-colors uppercase">Craftsmanship</Link></li>
            <li><Link to="/contact" className="text-xs tracking-widest text-white/60 hover:text-white transition-colors uppercase">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold mb-10">Socials</h3>
          <div className="flex space-x-10">
            <a href="#" className="text-white/40 hover:text-gold transition-colors"><Instagram size={22} strokeWidth={1} /></a>
            <a href="#" className="text-white/40 hover:text-gold transition-colors"><Twitter size={22} strokeWidth={1} /></a>
            <a href="#" className="text-white/40 hover:text-gold transition-colors"><Facebook size={22} strokeWidth={1} /></a>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.4em] text-white/20 font-bold">
        <p>© {currentYear} ONYX ATELIER. crafted with excellence.</p>
        <div className="flex space-x-12 mt-6 md:mt-0">
          <a href="#" className="hover:text-gold transition-colors">Privacy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms</a>
          <a href="#" className="hover:text-gold transition-colors">Atelier Services</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
