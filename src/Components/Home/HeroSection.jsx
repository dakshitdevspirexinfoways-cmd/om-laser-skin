import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, ArrowRight, Phone } from 'lucide-react';

const slides = [
  {
    title: "ACHIEVE YOUR PUREST SKIN",
    desc: "Crafting flawless results with precision laser treatments, advanced dermatology, and expert care teams.",
    img: "https://lh3.googleusercontent.com/p/AF1QipNZsQlJDywH4BxCA76PwJ2Eigl5QbO0XqglgoSk=s1360-w1360-h1020-rw",
    stat: "5,000+",
    label: "Satisfied Patients"
  },
  {
    title: "PREMIUM DENTAL SOLUTIONS",
    desc: "From digital smile design to painless implants, we provide world-class dental care in Rajkot.",
    img: "https://lh3.googleusercontent.com/p/AF1QipPrDkyoZSeWmataAIkhbsLmrVxpgpO4BX65N-S3=s1360-w1360-h1020-rw",
    stat: "15+",
    label: "Expert Doctors"
  }
];

const HeroSlider = () => {
  const [index, setIndex] = useState(0);

  // --- AUTO SLIDE LOGIC ---
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen w-full font-montserrat flex items-center justify-center bg-[#F3F3F1]">
      <div className="relative h-screen w-full overflow-hidden shadow-2xl" style={{ backgroundColor: 'var(--primary-dark)' }}>
        
        {/* Background Layer */}
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img src={slides[index].img} className="w-full h-full object-cover" alt="Clinic" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
          </motion.div>
        </AnimatePresence>

        {/* --- Main UI Layer --- */}
        <div className="relative z-10 h-full w-full flex flex-col justify-between p-6 md:p-12 lg:p-20 py-24">
          
          {/* MIDDLE SECTION: Title & Description */}
          <div className="max-w-5xl mt-auto">
            <motion.div
              key={index + "content"}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-7xl font-black text-white leading-[0.85] tracking-tighter mb-8 uppercase">
                {slides[index].title}
              </h1>
              <p className="text-white/80 text-lg md:text-xl max-w-2xl font-medium leading-relaxed mb-12">
                {slides[index].desc}
              </p>
            </motion.div>

            <div className="flex flex-wrap gap-8 items-center">
             <a href="#services">

              <button 
                className="hover:scale-105 active:scale-95 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-3 shadow-xl"
                style={{ backgroundColor: 'var(--accent-purple)' }}
                >
                <Phone size={16} /> Our Services
              </button>
              </a>
              <a href="#about">

              <button 
                className="group flex items-center gap-3 text-white font-black text-xs uppercase tracking-[0.3em] pb-2 border-b-2 border-transparent hover:border-white transition-all"
                >
                Learn More <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" style={{ color: 'var(--accent-purple)' }} />
              </button>
                  </a>
            </div>
          </div>

          {/* BOTTOM SECTION: Status & Pagination */}
          <div className="flex flex-col md:flex-row justify-between items-end mt-16 gap-8">
            
            {/* Pagination Loader */}
            <div className="flex items-center gap-6">
              <span className="text-white font-black text-sm tracking-tighter">0{index + 1}</span>
              <div className="w-32 md:w-56 h-[4px] bg-white/20 relative rounded-full overflow-hidden">
                <motion.div 
                  key={index}
                  className="absolute left-0 top-0 h-full"
                  style={{ backgroundColor: 'var(--accent-purple)' }}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5, ease: "linear" }}
                />
              </div>
              <span className="text-white/40 font-black text-sm tracking-tighter">0{slides.length}</span>
            </div>

            {/* Bottom Glass Card (Using --bg-glass) */}
            <motion.div 
              key={index + "featured"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="backdrop-blur-xl border border-white/10 p-6 rounded-[32px] flex items-center gap-5 max-w-sm"
              style={{ backgroundColor: 'var(--bg-glass)' }}
            >
              <div className="h-12 w-12 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--accent-purple)' }}>
                <Target className="text-white" size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest mb-1" style={{ color: 'var(--accent-purple)' }}>Featured Service</p>
                <p className="text-white text-sm font-bold leading-tight">Advanced Skin & Laser Hair Removal Treatments.</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSlider;