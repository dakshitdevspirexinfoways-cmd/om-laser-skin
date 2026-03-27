import React from 'react';
import { motion } from 'framer-motion';
import { Expand,  } from 'lucide-react';

const galleryImages = [
  {
    id: 1,
    title: "Advanced Clinical Setup",
    category: "INTERIOR",
    img: "https://lh3.googleusercontent.com/p/AF1QipPZlUT4c__awouG4o4riRvQKqvAELh-45_Oywik=s1360-w1360-h1020-rw",
    size: "lg" // Badi image
  },
  {
    id: 2,
    title: "Laser Precision",
    category: "TREATMENT",
    img: "https://lh3.googleusercontent.com/p/AF1QipNs-CKTrOiw76pMNkgA-juvfpMlpXd6eS97DzHe=s1360-w1360-h1020-rw",
    size: "sm" // Choti image
  },
  {
    id: 3,
    title: "Smile Transformation",
    category: "DENTAL",
    img: "https://lh3.googleusercontent.com/p/AF1QipOLTJhlgtQp7dG4w5wrKWfYUfgM-AFJZTzTSAMZ=s1360-w1360-h1020-rw",
    size: "sm"
  },
  {
    id: 4,
    title: "Hygienic Environment",
    category: "SAFETY",
    img: "https://lh3.googleusercontent.com/p/AF1QipN4RTesp-uNRp44-SvthRU8nrIvwUxdvTY9F0K1=s1360-w1360-h1020-rw",
    size: "md" // Medium image
  }
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 px-6 lg:px-12 bg-white font-montserrat">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="font-black text-xs uppercase tracking-[0.4em] mb-4 block"
              style={{ color: 'var(--accent-purple)' }}
            >
              Visual Excellence
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black leading-none tracking-tighter"
              style={{ color: 'var(--primary-dark)' }}
            >
              CLINIC <span style={{ color: 'var(--accent-purple)' }}>INSIGHTS</span>
            </motion.h2>
          </div>
          
          
        </div>

        {/* --- Premium Asymmetric Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 h-auto lg:h-[800px]">
          
          {/* Left Large Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="md:col-span-7 relative group overflow-hidden rounded-[40px] bg-[var(--primary-dark)]"
          >
            <img 
              src={galleryImages[0].img} 
              alt={galleryImages[0].title}
              className="w-full h-full object-cover opacity-90 transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary-dark)]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
               <span className="text-[var(--accent-purple)] text-xs font-bold tracking-[0.3em] uppercase mb-2">{galleryImages[0].category}</span>
               <h3 className="text-white text-3xl font-black tracking-tight">{galleryImages[0].title}</h3>
            </div>
          </motion.div>

          {/* Right Column Grid */}
          <div className="md:col-span-5 grid grid-cols-1 gap-6 lg:gap-8">
            
            {/* Top row of right column (2 small images) */}
            <div className="grid grid-cols-2 gap-6 lg:gap-8 h-full">
              {galleryImages.slice(1, 3).map((item, i) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative group overflow-hidden rounded-[32px] bg-[var(--primary-dark)] aspect-square"
                >
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-[var(--accent-purple)]/20 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                    <Expand className="text-white" size={32} />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom wide image of right column */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="relative group overflow-hidden rounded-[40px] bg-[var(--primary-dark)] flex-grow"
            >
              <img 
                src={galleryImages[3].img} 
                alt={galleryImages[3].title}
                className="w-full h-full object-cover opacity-90 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                <span className="text-white text-[10px] font-black uppercase tracking-widest">{galleryImages[3].category}</span>
              </div>
            </motion.div>

          </div>
        </div>
  
      </div>
    </section>
  );
};

export default Gallery;