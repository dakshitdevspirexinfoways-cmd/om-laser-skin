import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { BsInstagram } from 'react-icons/bs';
import { LiaLinkedin } from 'react-icons/lia';

const doctors = [
  {
    name: "DR. BHARGAVI AGRAVAT",
    role: "Senior Cosmetologist & Skin Specialist",
    education: "MD - Dermatology, Gold Medalist",
    img: "https://cdn.apollohospitals.com/cancer-centre/2024/05/dr-bhargavi-ilangovan.jpg",
  },
  {
    name: "DR. BIMAL VASANI",
    role: "Senior Dental Surgeon",
    education: "MDS - Oral & Maxillofacial Surgery",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2000",
  }
];

const Team = () => {
  return (
    <section id="team" className="py-24 px-6 lg:px-12 bg-[#F3F3F1] font-montserrat">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Section Header - Fixed Spacing */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="font-black text-xs uppercase tracking-[0.4em] mb-4 block"
              style={{ color: 'var(--accent-purple)' }}
            >
              The Experts Behind Your Glow
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tighter"
              style={{ color: 'var(--primary-dark)' }}
            >
              MEET OUR <br /> 
              <span style={{ color: 'var(--accent-purple)' }}>SPECIALISTS</span>
            </motion.h2>
          </div>
          <p className="text-gray-500 font-medium text-lg max-w-sm md:text-right italic">
            "Combining years of clinical experience with a passion for aesthetic perfection."
          </p>
        </div>

        {/* Doctors Grid - Two Columns with limited max-width */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {doctors.map((doc, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group relative flex flex-col items-center"
            >
              
              {/* Image Container - LIMITED MAX WIDTH for Refined Look */}
              <div className="relative aspect-[3/4] w-full max-w-[480px] overflow-hidden rounded-[30px] bg-[var(--primary-dark)]">
                <img 
                  src={doc.img} 
                  alt={doc.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-95"
                />
                
                {/* Floating Info Card (Using --bg-glass) */}
                <div 
                  className="absolute bottom-6 left-6 right-6 p-6 rounded-[24px] backdrop-blur-xl border border-white/10 flex flex-col gap-2 transition-all duration-500 group-hover:translate-y-[-5px]"
                  style={{ backgroundColor: 'var(--bg-glass)' }}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-black text-white tracking-tighter leading-none mb-1 uppercase">
                        {doc.name}
                      </h3>
                      <p style={{ color: 'var(--accent-purple)' }} className="text-xs font-bold uppercase tracking-widest">
                        {doc.role}
                      </p>
                    </div>
                    <div className="bg-white/10 p-2.5 rounded-xl shrink-0">
                      <Award className="text-white" size={20} />
                    </div>
                  </div>
                  
                  <div className="h-[1px] w-full bg-white/10 my-3"></div>
                  
                  <div className="flex justify-between items-center gap-4">
                    <p className="text-white/60 text-[9px] font-bold uppercase tracking-widest leading-relaxed max-w-[180px]">
                      {doc.education}
                    </p>
                    <div className="flex gap-4 shrink-0">
                      <BsInstagram size={16} className="text-white hover:text-[var(--accent-purple)] cursor-pointer transition-colors" />
                      <LiaLinkedin size={18} className="text-white hover:text-[var(--accent-purple)] cursor-pointer transition-colors" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Accent (using --accent-purple) */}
              <div 
                className="absolute -top-3 -left-3 w-16 h-16 rounded-full opacity-0 group-hover:opacity-15 transition-opacity blur-3xl"
                style={{ backgroundColor: 'var(--accent-purple)' }}
              ></div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA for Team */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-28 flex flex-col items-center text-center"
        >
          <div className="w-16 h-[2px] mb-8" style={{ backgroundColor: 'var(--accent-purple)' }}></div>
          <p className="text-[var(--primary-dark)] font-bold text-sm uppercase tracking-[0.5em] mb-6">
            TRUSTED BY 10,000+ PATIENTS
          </p>
        
        </motion.div>

      </div>
    </section>
  );
};

export default Team;