
import React from 'react';
import { motion } from 'motion/react';
import { SECTION_ASSETS, WELCOME_FEATURES } from '@/src/data/farmData';
import { SectionHeading } from '@/src/components/SectionHeading';

interface WelcomeSectionProps {
  onNavigate: (href: string) => void;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({
  onNavigate,
}) => {
  return (
    <section id="welcome" className="w-full bg-white overflow-hidden">

      {/* Upper Golden Textured Banner */}
      <div
        className="relative w-full pt-16 pb-28 sm:pt-20 sm:pb-36 bg-[#fec321] bg-cover bg-center"
        style={{ backgroundImage: `url(${SECTION_ASSETS.yellowBg})` }}
      >
        <div className="content-wrap text-center max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <SectionHeading
              title="Welcome To Our Farm!"
              align="center"
              variant="dark-on-yellow"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="max-w-[800px] mx-auto mt-6 text-[#231f20] text-[17px] sm:text-[18px] leading-[1.55]"
            >
              Here you will find a wide range of healthy and fresh dairy
              products that were proudly produced at our farm by our farmers and
              cows. Welcome to Mian Dairy & Cattle Farm!
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Overlapping Cow Photograph with Spring Animation */}
      <div className="content-wrap max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.8,
            type: 'spring',
            stiffness: 80,
            damping: 15,
          }}
          className="relative z-10 -mt-16 sm:-mt-24 flex justify-center"
        >
          <img
            src={SECTION_ASSETS.bigCow}
            alt="Dairy farm pasture cow"
            className="w-[210px] sm:w-[259px] h-auto object-contain drop-shadow-xl"
          />
        </motion.div>

        {/* Three-Column Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 pb-20">

          {WELCOME_FEATURES.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.18,
                ease: 'easeOut',
              }}
              className="bg-white text-center flex flex-col items-center group rounded-2xl p-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >

              {/* Video for Our Dairy Farm, Images for Others */}
              <a
                href={feature.targetSection}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(feature.targetSection);
                }}
                className="block w-full df-thumb-zoom mb-7 overflow-hidden rounded-xl shadow-sm"
              >
                {feature.id === 'our-dairy-farm' ? (
                  <video
                    src="/images/service3-370x300.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full aspect-[370/300] object-cover"
                  />
                ) : (
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full aspect-[370/300] object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                )}
              </a>

              {/* Feature Title */}
              <h4 className="font-serif-display font-bold text-[22px] sm:text-[26px] text-[#231f20] mb-3.5">
                <a
                  href={feature.targetSection}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(feature.targetSection);
                  }}
                  className="hover:text-[#fec321] transition-colors"
                >
                  {feature.title}
                </a>
              </h4>

              {/* Feature Description */}
              <p className="text-[#727272] text-[15px] leading-[1.6] max-w-[330px] mx-auto mb-7 flex-1">
                {feature.description}
              </p>

              {/* Button */}
              <a
                href={feature.targetSection}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(feature.targetSection);
                }}
                className="df-btn df-btn-filled"
              >
                {feature.buttonLabel}
              </a>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};
