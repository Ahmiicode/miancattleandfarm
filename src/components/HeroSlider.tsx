import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '@/src/data/farmData';

interface HeroSliderProps {
  onNavigate: (href: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5800);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section
      id="hero"
      className="relative w-full h-[540px] sm:h-[640px] lg:h-[760px] xl:h-[820px] bg-[#231f20] overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured farm showcase slider"
    >
      {/* Slides */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive
                ? 'opacity-100 z-10'
                : 'opacity-0 z-0 pointer-events-none'
            }`}
            aria-hidden={!isActive}
          >
            <motion.img
              initial={{ scale: 1 }}
              animate={{ scale: isActive ? 1.05 : 1 }}
              transition={{ duration: 6.5, ease: 'easeOut' }}
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
            />

            {/* Contrast Scrim */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/30 to-black/45" />

            {/* Sliding Content from Top */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, y: -45 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                  className="max-w-4xl mx-auto"
                >
                  <motion.h1
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.15, ease: 'easeOut' }}
                    className="font-serif-display font-bold text-white drop-shadow-md leading-[1.08] mb-5"
                    style={{ fontSize: 'clamp(2.5rem, 6vw, 4.75rem)' }}
                  >
                    {slide.title}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.3, ease: 'easeOut' }}
                    className="font-oswald uppercase text-white tracking-[0.28em] text-[13px] sm:text-[15px] mb-9"
                  >
                    {slide.subtitle}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.45, ease: 'easeOut' }}
                  >
                    <a
                      href={slide.targetSection}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(slide.targetSection);
                      }}
                      className="font-oswald uppercase text-[13px] tracking-[0.14em] inline-block px-9 py-4 bg-[#fec321] text-[#231f20] border-2 border-[#fec321] hover:bg-transparent hover:text-white hover:border-white transition-all duration-250 cursor-pointer"
                    >
                      {slide.ctaLabel}
                    </a>
                  </motion.div>
                </motion.div>
              )}
            </div>
          </div>
        );
      })}

      {/* Prev / Next Navigation Controls */}
      <button
        type="button"
        onClick={prevSlide}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-black/35 hover:bg-[#fec321] text-white hover:text-[#231f20] transition-colors duration-200 cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-black/35 hover:bg-[#fec321] text-white hover:text-[#231f20] transition-colors duration-200 cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Bottom Slide Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
            className={`h-2.5 transition-all duration-300 cursor-pointer ${
              idx === currentIndex
                ? 'w-8 bg-[#fec321]'
                : 'w-2.5 bg-white/60 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
};