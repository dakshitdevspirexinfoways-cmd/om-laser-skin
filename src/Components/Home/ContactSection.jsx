import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, ChevronDown, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const services = [
  "Laser Hair Removal",
  "Advanced Facials",
  "Acne Treatment",
  "Digital Smile Design",
  "Anti-Aging & Botox",
  "Painless Implants"
];

const Contact = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Select Service");
  const [formData, setFormData] = useState({ name: '', phone: '' });

  const handleWhatsAppRedirect = (e) => {
    e.preventDefault();
    const message = `Hello Om Skin & Dental Clinic, I am ${formData.name}. I am interested in ${selectedService}. Please contact me.`;
    const whatsappUrl = `https://wa.me/919999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 px-6 lg:px-12 bg-white font-montserrat overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* --- Left Column: Premium Form --- */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-[var(--accent-purple)] font-black text-xs uppercase tracking-[0.4em] mb-4 block"
              >
                Get in Touch
              </motion.span>
              <h2 className="text-5xl md:text-7xl font-black text-[var(--primary-dark)] tracking-tighter leading-none mb-6">
                START YOUR <br /> <span className="text-[var(--accent-purple)]">JOURNEY</span>
              </h2>
              <p className="text-gray-500 font-medium">Book your consultation today and experience world-class care in Rajkot.</p>
            </div>

            <form onSubmit={handleWhatsAppRedirect} className="space-y-6">
              {/* Name Input */}
              <div className="relative border-b-2 border-gray-200 focus-within:border-[var(--accent-purple)] transition-colors py-4">
                <input 
                  type="text" 
                  required
                  placeholder="Your Full Name"
                  className="w-full bg-transparent outline-none text-[var(--primary-dark)] font-bold placeholder:text-gray-300 uppercase text-sm tracking-widest"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              {/* Phone Input */}
              <div className="relative border-b-2 border-gray-200 focus-within:border-[var(--accent-purple)] transition-colors py-4">
                <input 
                  type="tel" 
                  required
                  placeholder="Phone Number"
                  className="w-full bg-transparent outline-none text-[var(--primary-dark)] font-bold placeholder:text-gray-300 uppercase text-sm tracking-widest"
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              {/* Custom Premium Dropdown (Service Selector) */}
              <div className="relative">
                <div 
                  onClick={() => setIsOpen(!isOpen)}
                  className="flex justify-between items-center border-b-2 border-gray-200 py-4 cursor-pointer hover:border-[var(--accent-purple)] transition-colors"
                >
                  <span className={`text-sm font-bold uppercase tracking-widest ${selectedService === "Select Service" ? "text-gray-300" : "text-[var(--primary-dark)]"}`}>
                    {selectedService}
                  </span>
                  <ChevronDown className={`transition-transform duration-300 ${isOpen ? "rotate-180 text-[var(--accent-purple)]" : "text-gray-300"}`} size={18} />
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
                    >
                      {services.map((service, i) => (
                        <div 
                          key={i}
                          onClick={() => {
                            setSelectedService(service);
                            setIsOpen(false);
                          }}
                          className="px-6 py-4 hover:bg-[var(--accent-purple)] hover:text-white text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer text-[var(--primary-dark)]"
                        >
                          {service}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Submit Button - WhatsApp */}
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-6 rounded-[20px] bg-[var(--accent-purple)] text-white font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 transition-all hover:shadow-2xl hover:shadow-purple-900/20"
              >
                Confirm via WhatsApp <FaWhatsapp size={18} />
              </motion.button>
            </form>

            {/* Quick Contact Info */}
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-100">
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Emergency Call</p>
                <p className="font-black text-[var(--primary-dark)] text-sm">+91 98765 43210</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Mail Us</p>
                <p className="font-black text-[var(--primary-dark)] text-sm">hello@omskin.com</p>
              </div>
            </div>
          </div>

          {/* --- Right Column: Map & Address --- */}
          <div className="lg:col-span-7 h-full min-h-[500px] relative">
            <div className="absolute inset-0 rounded-[40px] overflow-hidden bg-gray-100 border border-gray-200">
              {/* Actual Google Map Embed */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118147.68202052449!2d70.73889418659556!3d22.292613531637734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959c98ac1dbc5ed%3A0x3105786444855d49!2sRajkot%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1711456000000!5m2!1sen!2sin" 
                className="w-full h-full  hover:grayscale-0 transition-all duration-700"
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
              ></iframe>

              {/* Floating Address Card (Glassmorphism) */}
              <div 
                className="absolute top-8 left-8 p-8 rounded-[30px] backdrop-blur-xl border border-white/20 max-w-xs hidden md:block"
                style={{ backgroundColor: 'var(--bg-glass)' }}
              >
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-xl bg-white/10 text-white">
                    <MapPin size={20} />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-white font-black text-sm uppercase tracking-widest">Visit Our Clinic</h4>
                    <p className="text-white/60 text-xs font-medium leading-relaxed">
                      102, Crystal Mall Complex, Kalawad Road, Rajkot, Gujarat - 360005
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;     