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

export default function App() {
  const handleNavigate = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#727272]">
      {/* Clean Navbar */}
      <Navbar onNavigate={handleNavigate} />

      <main className="flex-1">
        {/* 1. Home / Hero Section */}
        <HeroSlider onNavigate={handleNavigate} />

        {/* 2. Welcome To Our Farm */}
        <WelcomeSection onNavigate={handleNavigate} />

        {/* 3. What's Fresh */}
        <FreshSection onNavigate={handleNavigate} />

        {/* 4. My Team Section */}
        <TeamSection />

        {/* 5. About Us Section */}
        <AboutTimeline />

        {/* 6. Products Section */}
        <ProductsSection />
      </main>

      {/* 7. Contacts / Footer Section */}
      <Footer onNavigate={handleNavigate} />

      {/* Scroll to top floating button */}
      <ScrollToTop />
    </div>
  );
}