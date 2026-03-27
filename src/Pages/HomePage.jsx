import React from 'react'
import HeroSection from '../Components/Home/HeroSection'
import AboutSection from '../Components/Home/AboutSection'
import TeamSection from '../Components/Home/TeamSection'
import ServiceSection from '../Components/Home/ServiceSection'
import GallerySection from '../Components/Home/GallerySection'
import ContactSection from '../Components/Home/ContactSection'

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <ServiceSection />
      <TeamSection />
      <GallerySection />
      <ContactSection />
    </div>
  )
}

export default HomePage
