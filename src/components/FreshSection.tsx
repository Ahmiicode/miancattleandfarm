import React from 'react';
import { motion } from 'motion/react';
import { SECTION_ASSETS } from '@/src/data/farmData';
import { SectionHeading } from '@/src/components/SectionHeading';

interface FreshSectionProps {
  onNavigate: (href: string) => void;
}

export const FreshSection: React.FC<FreshSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="fresh"
      className="relative w-full bg-[#231f20] bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${SECTION_ASSETS.freshBg})` }}
    >
      {/* Subtle scrim for crisp white text legibility */}
      <div className="absolute inset-0 bg-black/35 pointer-events-none" />

      <div className="content-wrap relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 lg:pl-6"
          >
            <SectionHeading
              title="What's Fresh"
              align="left"
              variant="gold-on-dark"
              className="mb-8"
            />

            <h3 className="font-serif-display font-bold text-white text-[26px] sm:text-[32px] leading-[1.25] mb-5 max-w-[420px]">
              From Our Family
              <br />
              to Yours
            </h3>

            <p className="text-white/90 text-[15px] sm:text-[16px] leading-[1.65] mb-9 max-w-[500px]">
              Although any mammal can produce milk, commercial dairy farms are
              typically one-species enterprises. In developed countries, dairy
              farms typically consist of high producing dairy cows. Other
              species used in commercial dairy farming include goats, sheep, and
              camels. Donkeys in Italy.
            </p>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#about');
              }}
              className="df-btn df-btn-border-white"
            >
              read more
            </a>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <img
              src={SECTION_ASSETS.girl}
              alt="Fresh farm dairy family portrait"
              className="w-[290px] sm:w-[360px] lg:w-[391px] h-auto object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
