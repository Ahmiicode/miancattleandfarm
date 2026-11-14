import React from 'react';
import { motion } from 'motion/react';
import { PRODUCT_CATEGORIES } from '@/src/data/farmData';
import { SectionHeading } from '@/src/components/SectionHeading';

export const ProductsSection: React.FC = () => {
  return (
    <section id="products" className="w-full bg-white py-20 sm:py-28">
      <div className="content-wrap max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeading title="Our Pure Farm Products" align="center" variant="default" />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
            {PRODUCT_CATEGORIES.map((category, idx) => {
              // Even index comes from Left (-50px), Odd index comes from Right (+50px)
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  className="flex flex-col items-center group"
                >
                  {/* Circular Image Display */}
                  <div className="w-[215px] h-[215px] rounded-full overflow-hidden mb-7 shadow-lg border-4 border-[#f6f6f6] group-hover:border-[#fec321] transition-all duration-300">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Product Title */}
                  <h3 className="font-serif-display font-bold text-[22px] text-[#231f20] mb-2.5">
                    {category.name}
                  </h3>

                  {/* Product Description */}
                  <p className="text-[#727272] text-[15px] leading-[1.6] max-w-[260px]">
                    {category.description}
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