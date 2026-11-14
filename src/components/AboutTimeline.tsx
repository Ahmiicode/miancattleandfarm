import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SECTION_ASSETS, TIMELINE_ENTRIES } from '@/src/data/farmData';
import { SectionHeading } from '@/src/components/SectionHeading';

export const AboutTimeline: React.FC = () => {
  const [activeYearIndex, setActiveYearIndex] = useState(0);
  const [expandedStory, setExpandedStory] = useState(false);

  const activeEntry = TIMELINE_ENTRIES[activeYearIndex];

  return (
    <section id="about" className="w-full bg-white py-20 sm:py-28 overflow-hidden">
      <div className="content-wrap max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading title="About Us" align="center" variant="default" />

          {/* 50/50 Promo Split Box */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 items-stretch bg-[#fafafa] border border-[#efefef] rounded-2xl overflow-hidden shadow-sm">
            {/* Left Image Half (Slides in from Left) */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-[480px] overflow-hidden group"
            >
              <img
                src={SECTION_ASSETS.cowLittle}
                alt="Pasture calf at the dairy farm"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>

            {/* Right Interactive Timeline Half (Slides in from Right) */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="p-8 sm:p-12 lg:p-14 flex flex-col items-center justify-center text-center bg-white"
            >
              {/* Year Pill Track */}
              <div
                role="tablist"
                aria-label="Farm history timeline"
                className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-full mb-9 shadow-inner"
                style={{ backgroundColor: 'rgba(254, 195, 33, 0.22)' }}
              >
                {TIMELINE_ENTRIES.map((entry, idx) => {
                  const isActive = idx === activeYearIndex;
                  return (
                    <button
                      key={entry.year}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveYearIndex(idx);
                        setExpandedStory(false);
                      }}
                      className={`font-oswald text-[13px] tracking-[0.06em] px-4 py-2 rounded-full transition-all duration-300 cursor-pointer tabular-nums ${
                        isActive
                          ? 'bg-[#fec321] text-[#231f20] shadow-md scale-105'
                          : 'text-[#231f20] hover:bg-[#fec321]/60'
                      }`}
                    >
                      {entry.year}
                    </button>
                  );
                })}
              </div>

              {/* Active Timeline Milestone Content with Smooth Transition */}
              <div className="min-h-[180px] flex flex-col items-center justify-center max-w-[440px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEntry.year}
                    initial={{ opacity: 0, y: 15, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -15, scale: 0.97 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                  >
                    <h4 className="font-serif-display font-bold text-[24px] sm:text-[28px] text-[#231f20] mb-4">
                      {activeEntry.title}
                    </h4>
                    <p className="text-[#727272] text-[15px] leading-[1.65]">
                      {activeEntry.description}
                    </p>
                    {expandedStory && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-[#231f20]/85 text-[14px] leading-[1.65] mt-4 pt-4 border-t border-[#e8dab5]"
                      >
                        {activeEntry.fullStory}
                      </motion.p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setExpandedStory((prev) => !prev)}
                  className="df-btn df-btn-filled transition-transform duration-200 hover:scale-105 cursor-pointer"
                >
                  {expandedStory ? 'show less' : 'read more'}
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};