import React from 'react';
import { motion } from 'motion/react';
import { SECTION_ASSETS } from '@/src/data/farmData';

interface BreakfastIceCreamProps {
  onNavigate: (href: string) => void;
}

export const BreakfastIceCream: React.FC<BreakfastIceCreamProps> = ({
  onNavigate,
}) => {
  return (
    <section id="breakfast-icecream" className="w-full bg-white pt-6 pb-20">
      <div className="content-wrap">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7"
        >
          {/* Left 7/12 Column: Breakfast Ideas */}
          <div
            onClick={() => onNavigate('#products')}
            className="lg:col-span-7 sc-intro-card cursor-pointer min-h-[247px] bg-cover bg-center flex items-end p-8 sm:p-10"
            style={{ backgroundImage: `url(${SECTION_ASSETS.intro1})` }}
          >
            <div className="relative z-10 max-w-[440px]">
              <h2 className="font-serif-display font-bold text-white text-[28px] sm:text-[34px] leading-[1.2] mb-3 drop-shadow-xs">
                Breakfast Ideas
              </h2>
              <p className="text-white/95 text-[16px] leading-[1.35] drop-shadow-xs">
                Heat up your mornings with a bowl of warm cereal. Whether you
                prefer oatmeal, farina, or any other kind of porridge, make your
                instant version a bit creamier!
              </p>
            </div>
          </div>

          {/* Right 5/12 Column: Ice Cream */}
          <div
            onClick={() => onNavigate('#recipe')}
            className="lg:col-span-5 sc-intro-card cursor-pointer min-h-[247px] bg-cover bg-center flex items-end p-8 sm:p-10"
            style={{ backgroundImage: `url(${SECTION_ASSETS.intro2})` }}
          >
            <div className="relative z-10 max-w-[330px]">
              <h2 className="font-serif-display font-bold text-white text-[28px] sm:text-[34px] leading-[1.2] mb-3 drop-shadow-xs">
                Ice Cream
              </h2>
              <p className="text-white/95 text-[16px] leading-[1.35] drop-shadow-xs">
                Try our low fat, fruitty, caramel, vanilla and chocolate ice
                cream all made by our best farm cooks!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
