import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../../context/CartContext';
import { cn } from '../../lib/utils';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Men', path: '/category/Men' },
    { name: 'Women', path: '/category/Women' },
    { name: 'New Arrivals', path: '/shop?filter=new' },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 lg:px-12",
        isScrolled ? "bg-dark/90 backdrop-blur-xl py-4 border-b border-white/5" : "bg-transparent py-8"
      )}
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        {/* Mobile Menu Icon */}
        <button 
          className="lg:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
          <div className="flex flex-col items-center lg:items-start leading-none group">
            <h1 className="text-xl lg:text-2xl font-display font-semibold tracking-[0.5em] uppercase text-gold transition-all duration-500 group-hover:tracking-[0.6em]">
              ONYX
            </h1>
            <span className="text-[9px] tracking-[0.7em] uppercase text-white/40 mt-1 font-bold group-hover:text-gold transition-colors duration-500">ATELIER</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-12">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className="text-[11px] uppercase tracking-[0.25em] font-bold text-white/70 hover:text-gold transition-all duration-300 relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4 lg:space-x-8 text-white">
          <button className="hidden sm:block p-2 hover:text-gold transition-colors">
            <Search size={18} strokeWidth={1.5} />
          </button>
          <button className="p-2 hover:text-gold transition-colors">
            <User size={18} strokeWidth={1.5} />
          </button>
          <Link to="/cart" className="p-2 flex items-center gap-1 hover:text-gold transition-colors">
            <ShoppingBag size={18} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="text-[9px] font-bold bg-gold text-dark w-4 h-4 rounded-full flex items-center justify-center -mt-4 -ml-2">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 top-0 left-0 w-full h-screen bg-dark/95 backdrop-blur-2xl lg:hidden px-12 py-32 flex flex-col items-center justify-center space-y-10"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-4xl font-display font-medium tracking-tight text-white hover:text-gold transition-colors text-center"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-20 flex gap-10 opacity-40">
                <Search size={24} />
                <User size={24} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
