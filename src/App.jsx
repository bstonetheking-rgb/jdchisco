import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdvantageStrip } from './components/AdvantageStrip';
import { BodyworkAndPartsSection } from './components/BodyworkAndPartsSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101110]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AdvantageStrip />
        <ServicesSection onSelectService={setSelectedService} />
        <BodyworkAndPartsSection onSelectService={setSelectedService} />
        <AboutSection />
        <WhyChooseSection />
        <GallerySection />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer onSelectService={setSelectedService} />
      <FloatingWhatsApp />
    </div>
  );
}
