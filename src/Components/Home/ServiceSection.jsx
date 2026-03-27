import React from 'react';
import { motion } from 'framer-motion';
import { Target, Sparkles, Droplets, ArrowRight, Zap, Smile, Shield } from 'lucide-react';

const services = [
  {
    icon: <Sparkles style={{ color: 'var(--accent-purple)' }} size={28} />,
    title: "Laser Hair Removal",
    desc: "US-FDA approved painless laser for permanent hair reduction on all skin types.",
    img: "https://www.tricureclinics.com/wp-content/uploads/2025/08/Procedure-for-Laser-Hair-Removal-on-the-Face-express-med-spa.jpeg.webp",
  },
  {
    icon: <Droplets style={{ color: 'var(--accent-purple)' }} size={28} />,
    title: "Advanced Facials",
    desc: "Hydra-facials and carbon peels for instant glow and deep skin detoxification.",
    img: "https://myhomesalon.in/wp-content/uploads/2023/12/Facial-Versus-Clean-up_1024x400-1-1.jpg",
  },
  {
    icon: <Target style={{ color: 'var(--accent-purple)' }} size={28} />,
    title: "Acne Treatment",
    desc: "Specialized clinical solutions for active acne, pigmentation, and deep scarring.",
    img: "https://perfectskinsolutions.co.uk/wp-content/uploads/2024/10/before-after-acne-min.jpg",
  },
  {
    icon: <Smile style={{ color: 'var(--accent-purple)' }} size={28} />,
    title: "Digital Smile Design",
    desc: "Full mouth rehabilitation and veneers for a perfect, natural-looking smile.",
    img: "https://static.wixstatic.com/media/bed9b2_d9ddf697fe8c4180a4f197f936d62e05~mv2.jpg/v1/fill/w_2500,h_1259,al_c/bed9b2_d9ddf697fe8c4180a4f197f936d62e05~mv2.jpg",
  },
  {
    icon: <Zap style={{ color: 'var(--accent-purple)' }} size={28} />,
    title: "Anti-Aging & Botox",
    desc: "Non-surgical face lifts and fillers to restore youthful volume and radiance.",
    img: "https://fgaestheticsandmedicine.com/storage/2025/06/Botox-by-FG-Aesthetics-and-Medicine-in-Missoula-MT.webp",
  },
  {
    icon: <Shield style={{ color: 'var(--accent-purple)' }} size={28} />,
    title: "Painless Implants",
    desc: "Advanced dental implants with minimal downtime and maximum durability.",
    img: "https://dentistrywithcare.co.uk/wp-content/uploads/2025/05/WhatsApp-Image-2025-05-01-at-6.57.39-AM-1.jpeg",
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 px-6 lg:px-12 bg-[#F3F3F1] font-montserrat">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-b-2 border-[var(--primary-dark)] pb-10">
          <div className="max-w-4xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="font-black text-xs uppercase tracking-[0.4em] mb-4 block"
              style={{ color: 'var(--accent-purple)' }}
            >
              Elite Medical Aesthetic Excellence
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter"
              style={{ color: 'var(--primary-dark)' }}
            >
              OUR SPECIALIZED <br />
              <span style={{ color: 'var(--accent-purple)' }}>TREATMENTS</span>
            </motion.h2>
          </div>
          <p className="text-gray-600 text-lg font-medium max-w-sm leading-relaxed md:text-right italic">
            "6 Core Pillars of Modern Skin & Dental Care in Rajkot."
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[40px] overflow-hidden flex flex-col group border border-gray-200 transition-all duration-500 hover:border-[var(--accent-purple)]"
            >
              {/* Image with Purple Screen Overlay */}
              <div className="aspect-[4/3] relative overflow-hidden bg-[var(--primary-dark)]">
                <img 
                  src={s.img} 
                  alt={s.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary-dark)]/40 to-transparent"></div>
              </div>
              
              {/* Content Card */}
              <div className="p-8 md:p-10 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                     
                    <div className="h-[2px] w-12" style={{ backgroundColor: 'var(--accent-purple)' }}></div>
                  </div>
                  
                  <h4 className="font-black text-2xl leading-tight tracking-tight uppercase mb-4" style={{ color: 'var(--primary-dark)' }}>
                    {s.title}
                  </h4>
                  <p className="text-gray-500 text-sm font-medium leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <motion.a 
                  href="#contact"
                  className="flex items-center gap-2 font-black text-[11px] uppercase tracking-[0.3em] mt-10 transition-all hover:gap-4 border-b-2 w-fit pb-1 border-transparent hover:border-[var(--accent-purple)]"
                  style={{ color: 'var(--accent-purple)' }}
                >
                  Book Session <ArrowRight size={14} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        

      </div>
    </section>
  );
};

export default Services;