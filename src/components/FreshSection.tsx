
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
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/45 pointer-events-none" />

      <div className="content-wrap relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-12">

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

          {/* Right Column - Circular Image */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative flex items-center justify-center w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] lg:w-[410px] lg:h-[410px]">

              {/* Decorative Background Circle */}
              <div className="absolute inset-0 rounded-full bg-[#fec321]/10 scale-100" />

              {/* Outer Gold Ring */}
              <div className="absolute inset-[5px] rounded-full border border-[#fec321]/50" />

              {/* Inner Image Frame */}
              <div className="relative w-[88%] h-[88%] rounded-full overflow-hidden border-[5px] border-[#fec321] shadow-[0_0_45px_rgba(254,195,33,0.22)]">
                <img
                  src={SECTION_ASSETS.girl}
                  alt="Child enjoying fresh farm life"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Decorative Gold Dot */}
              <div className="absolute top-[12%] right-[9%] w-4 h-4 rounded-full bg-[#fec321] shadow-[0_0_15px_rgba(254,195,33,0.7)]" />

              <div className="absolute bottom-[12%] left-[8%] w-3 h-3 rounded-full bg-[#fec321]/70" />

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
