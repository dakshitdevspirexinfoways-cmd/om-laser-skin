import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Sparkles, ArrowUpRight } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Sparkles style={{ color: 'var(--accent-purple)' }} size={24} />,
      title: "Advanced Technology",
      desc: "Equipped with US-FDA approved laser systems for safe and permanent results."
    },
    {
      icon: <ShieldCheck style={{ color: 'var(--accent-purple)' }} size={24} />,
      title: "Certified Experts",
      desc: "Our team consists of gold-medalist dermatologists and senior dental surgeons."
    },
    {
      icon: <Award style={{ color: 'var(--accent-purple)' }} size={24} />,
      title: "Premium Care",
      desc: "Personalized treatment plans in a high-end, hygienic, and relaxing environment."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 lg:px-12 bg-[#F3F3F1] font-montserrat overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        
        {/* --- Top Header Section --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-20 border-b border-gray-300 pb-16">
          <div className="lg:col-span-8">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="font-black text-xs uppercase tracking-[0.4em] mb-6 block"
              style={{ color: 'var(--accent-purple)' }}
            >
              The Science of Beauty
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl lg:text-7xl font-black leading-[0.85] tracking-tighter uppercase"
              style={{ color: 'var(--primary-dark)' }}
            >
              DEFINING RADIANCE <br /> 
              <span style={{ color: 'var(--accent-purple)', opacity: 0.3 }}>SINCE 2010</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-4">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gray-600 text-lg font-medium leading-relaxed border-l-4 pl-6"
              style={{ borderColor: 'var(--accent-purple)' }}
            >
              At Om Skin & Dental Clinic, we blend medical expertise with artistic precision to bring out your most confident self.
            </motion.p>
          </div>
        </div>

        {/* --- Main Content Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-24 items-center">
          
          {/* Left: Image with Overlays */}
          <div className="lg:col-span-6 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="rounded-[40px] overflow-hidden bg-[var(--primary-dark)] aspect-[4/5] relative"
            >
              <img 
                src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwer0j1rrVYKH8-VYD3UPB4Pw4go5C3wW_reOp_kHVlAgE6-q28il4UfUHMvtgijBTgNCrPmKFXHj_KCIezRTXPhYlz3kQtEpt3x18CqwYDLhmbN2ApJ5DivmT5L8K5xhTTN52fY=s1360-w1360-h1020-rw" 
                alt="Clinic Interior"
                className="w-full h-full object-cover opacity-80 transition-transform duration-1000 hover:scale-105"
              />
              
              {/* Floating Experience Card */}
              <div 
                className="absolute top-10 right-10 p-8 rounded-[30px] backdrop-blur-xl border border-white/20 hidden md:block"
                style={{ backgroundColor: 'var(--bg-glass)' }}
              >
                <h4 className="text-white text-5xl font-black leading-none mb-1">15+</h4>
                <p className="text-white/70 text-[10px] font-black uppercase tracking-widest">Years of <br /> Clinical Mastery</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Detailed Content */}
          <div className="lg:col-span-6 space-y-12">
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tight" style={{ color: 'var(--primary-dark)' }}>
                "Your Transformation is <br /> our <span style={{ color: 'var(--accent-purple)' }}>masterpiece</span>."
              </h3>
              <p className="text-gray-500 font-medium leading-relaxed max-w-xl text-lg">
                Located in the heart of Rajkot, our clinic offers a unique blend of high-end skincare and advanced dentistry. Led by <b>Dr. Bhargavi Agravat</b>, we ensure world-class care through international protocols.
              </p>
            </div>

            {/* Features List - Enhanced Interactivity */}
            <div className="space-y-6">
              {features.map((f, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 items-center p-6 rounded-[24px] bg-white border border-gray-100 transition-all duration-300 group hover:border-[var(--accent-purple)]"
                >
                  <div className="p-4 rounded-xl bg-[#F3F3F1] group-hover:bg-[var(--accent-purple)] transition-colors duration-300">
                    <div className="group-hover:scale-110 group-hover:brightness-0 group-hover:invert transition-transform">
                      {f.icon}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-black text-lg uppercase tracking-tight mb-1" style={{ color: 'var(--primary-dark)' }}>{f.title}</h4>
                    <p className="text-gray-500 text-sm font-medium leading-snug">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

           
             
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;