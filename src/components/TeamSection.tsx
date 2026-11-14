import React from 'react';
import { motion } from 'motion/react';
import { SECTION_ASSETS, TEAM_MEMBERS } from '@/src/data/farmData';

export const TeamSection: React.FC = () => {
  return (
    <section
      id="team"
      className="relative w-full bg-[#231f20] bg-cover bg-center py-20 sm:py-24 overflow-hidden"
      style={{ backgroundImage: `url(${SECTION_ASSETS.teamBg})` }}
    >
      <div className="absolute inset-0 bg-[#181516]/60 pointer-events-none" />

      <div className="content-wrap relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <span className="text-[#fec321] font-oswald uppercase tracking-[0.2em] text-sm block mb-3">
              Our Experts
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Meet My Team
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {TEAM_MEMBERS.map((member, idx) => {
              // Even index comes from Left (-70px), Odd index comes from Right (+70px)
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, x: isEven ? -70 : 70 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: idx * 0.15 }}
                  className="group text-center flex flex-col items-center"
                >
                  {/* Original Circular Avatar Format & Size */}
                  <div className="relative w-[215px] h-[215px] rounded-full border-4 border-[#e2e1dd] overflow-hidden mb-7 shadow-xl">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Name */}
                  <h4 className="font-serif-display font-bold text-[21px] text-white mb-1.5">
                    {member.name}
                  </h4>

                  {/* Role */}
                  <p className="text-[#fec321] font-oswald uppercase tracking-wider text-[15px]">
                    {member.role}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};