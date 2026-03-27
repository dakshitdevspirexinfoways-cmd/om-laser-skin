import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowUpRight  } from 'lucide-react';
import { BsInstagram, BsYoutube } from 'react-icons/bs';
import { FaFacebook } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About Clinic", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "Meet Doctors", href: "#team" },
    { name: "Patient Gallery", href: "#gallery" },
    { name: "Book Appointment", href: "#contact" },
  ];

  const socialLinks = [
    { icon: <BsInstagram size={20} />, href: "#" },
    { icon: <FaFacebook size={20} />, href: "#" },
    { icon: <BsYoutube size={20} />, href: "#" },
  ];

  return (
    <footer className="pt-24 pb-12 px-6 lg:px-12 font-montserrat" style={{ backgroundColor: 'var(--primary-dark)' }}>
      <div className="max-w-[1600px] mx-auto">
        
        {/* --- Top Section: Brand & Contact --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
          
          {/* Logo & Vision */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-2xl" style={{ backgroundColor: 'var(--accent-purple)' }}>O</div>
              <h2 className="text-3xl font-black text-white tracking-tighter">OM <span style={{ color: 'var(--accent-purple)' }}>SKIN & DENTAL</span></h2>
            </div>
            <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-md uppercase tracking-wider">
              Redefining aesthetic excellence in Rajkot with advanced medical technology and personalized care. Your transformation is our masterpiece.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <motion.a 
                  key={i}
                  href={social.href}
                  whileHover={{ y: -5, color: 'var(--accent-purple)' }}
                  className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-8">
            <h4 className="text-white font-black text-xs uppercase tracking-[0.4em]">Navigation</h4>
            <ul className="space-y-4">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-[var(--accent-purple)] text-sm font-bold uppercase tracking-widest transition-colors flex items-center gap-2 group"
                  >
                    {link.name} <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all -translate-y-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-8">
            <h4 className="text-white font-black text-xs uppercase tracking-[0.4em]">Visit Us</h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin style={{ color: 'var(--accent-purple)' }} size={20} className="shrink-0" />
                <p className="text-gray-400 text-sm font-bold uppercase tracking-widest leading-relaxed">
                  102, Crystal Mall Complex, Kalawad Road, Rajkot, Gujarat
                </p>
              </div>
              <div className="flex gap-4">
                <Phone style={{ color: 'var(--accent-purple)' }} size={20} />
                <p className="text-white font-black text-lg">+91 98765 43210</p>
              </div>
              <div className="flex gap-4">
                <Mail style={{ color: 'var(--accent-purple)' }} size={20} />
                <p className="text-gray-400 text-sm font-bold tracking-widest uppercase">support@omskinclinic.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* --- Bottom Section: Copyright & Credit --- */}
        <div className="pt-12 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em]">
            © {currentYear} OM SKIN & DENTAL CLINIC. ALL RIGHTS RESERVED.
          </p>
          
          <div className="flex items-center gap-2 group cursor-default">
            <span className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em]">Crafted by</span>
            <a 
              href="https://spirexinfoway.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white font-black text-[11px] uppercase tracking-[0.4em] transition-all group-hover:text-[var(--accent-purple)]"
            >
              Spirex Infoway
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;