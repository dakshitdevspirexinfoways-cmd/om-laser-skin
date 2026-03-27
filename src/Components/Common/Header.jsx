import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Sparkles } from 'lucide-react';
import LanguageSelector from './LanguageSelector';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect for header transparency
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Team', href: '#team' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed w-full z-[100] top-0 left-0 font-montserrat transition-all duration-500">
      <div className={`max-w-[1600px] mx-auto px-6 md:px-12 py-6 transition-all duration-500 ${scrolled ? 'py-3' : 'py-6'}`}>
        
        {/* Main Glass Header Container */}
        <div 
          className="relative flex justify-between items-center backdrop-blur-2xl border border-white/10 rounded-[32px] px-8 h-20 transition-all duration-500 shadow-2xl"
          style={{ backgroundColor: scrolled ? 'var(--primary-dark)' : 'var(--bg-glass)' }}
        >
          
          {/* Logo Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 group cursor-pointer"
          >
            <div 
              className="p-3 rounded-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-lg shadow-purple-900/20"
              style={{ backgroundColor: 'var(--accent-purple)' }}
            >
              <Sparkles className="text-white" size={22} />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl md:text-3xl font-black text-white leading-none tracking-tighter">
                OM <span style={{ color: 'var(--accent-purple)' }}>SKIN</span>
              </h1>
              <span className="text-[9px] uppercase tracking-[0.45em] font-black text-white/50 mt-1">
                & Dental Clinic
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] font-black text-white/70 hover:text-white uppercase tracking-[0.25em] transition-all relative group"
              >
                {link.name}
                <span 
                  className="absolute -bottom-2 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: 'var(--accent-purple)' }}
                ></span>
              </a>
            ))}
          </div>

          {/* Action Button */}
          <div className="hidden lg:block">
           <LanguageSelector />
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-white bg-white/10 p-4 rounded-2xl hover:bg-white/20 transition-all border border-white/10"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 w-full h-screen z-[-1] flex flex-col items-center justify-center p-12 lg:hidden"
            style={{ backgroundColor: 'var(--primary-dark)' }}
          >
            {/* Background Decorative Accent */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[120px] opacity-20"
              style={{ backgroundColor: 'var(--accent-purple)' }}
            ></div>

            <div className="flex flex-col items-center gap-10 relative z-10">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-5xl font-black text-white hover:text-[var(--accent-purple)] transition-colors tracking-tighter uppercase"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-12 text-white px-12 py-6 rounded-3xl font-black uppercase text-xs tracking-[0.3em] flex items-center gap-4"
                style={{ backgroundColor: 'var(--accent-purple)' }}
              >
                <Phone size={18} /> Book via WhatsApp
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Header;