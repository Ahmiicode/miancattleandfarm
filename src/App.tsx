
import React, { useCallback } from 'react';

import { Navbar } from '@/src/components/Navbar';
import { HeroSlider } from '@/src/components/HeroSlider';
import { WelcomeSection } from '@/src/components/WelcomeSection';
import { FreshSection } from '@/src/components/FreshSection';
import { TeamSection } from '@/src/components/TeamSection';
import { AboutTimeline } from '@/src/components/AboutTimeline';
import { ProductsSection } from '@/src/components/ProductsSection';
import { Footer } from '@/src/components/Footer';
import { ScrollToTop } from '@/src/components/ScrollToTop';

import Gallery from './components/Galley';
import WhatsAppButton from './components/WhatsAppButton';
import { LocationSection } from './components/LocationSection';

export default function App() {
  const handleNavigate = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    const target = document.getElementById(id);

    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#727272]">

      <Navbar onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSlider onNavigate={handleNavigate} />

        <WelcomeSection onNavigate={handleNavigate} />

        <FreshSection onNavigate={handleNavigate} />

        <TeamSection />

        <Gallery />

        <AboutTimeline />

        <ProductsSection />
        <LocationSection/>
      </main>

      <Footer onNavigate={handleNavigate} />

      <ScrollToTop />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />

    </div>
  );
}
