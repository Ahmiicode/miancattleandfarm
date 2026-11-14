import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { FEATURED_RECIPE } from '@/src/data/farmData';
import { SectionHeading } from '@/src/components/SectionHeading';

export const FeaturedRecipe: React.FC = () => {
  const [recipeModalOpen, setRecipeModalOpen] = useState(false);

  return (
    <>
      <section
        id="recipe"
        className="relative w-full bg-[#231f20] bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${FEATURED_RECIPE.bgImage})` }}
      >
        <div className="absolute inset-0 bg-black/45 pointer-events-none" />

        <div className="content-wrap relative z-10 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            {/* Left Large Dish Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-5 lg:col-start-2 flex justify-center"
            >
              <div className="w-full max-w-[440px] overflow-hidden shadow-2xl border-4 border-white/15">
                <img
                  src={FEATURED_RECIPE.dishImage}
                  alt={FEATURED_RECIPE.title}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </motion.div>

            {/* Right Recipe Copy */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6"
            >
              <SectionHeading
                title={FEATURED_RECIPE.eyebrow}
                align="left"
                variant="gold-on-dark"
                className="mb-7"
              />

              <h3 className="font-serif-display font-bold text-white text-[26px] sm:text-[31px] leading-[1.28] mb-5 max-w-[460px]">
                {FEATURED_RECIPE.title}
              </h3>

              <p className="text-white/90 text-[15px] sm:text-[16px] leading-[1.65] mb-9 max-w-[510px]">
                {FEATURED_RECIPE.description}
              </p>

              <button
                type="button"
                onClick={() => setRecipeModalOpen(true)}
                className="df-btn df-btn-border-white"
              >
                read more
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full Recipe Modal */}
      {recipeModalOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          onClick={() => setRecipeModalOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white text-[#231f20] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setRecipeModalOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 hover:bg-[#fec321] text-[#231f20] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close recipe"
            >
              <X size={20} />
            </button>

            <img
              src={FEATURED_RECIPE.dishImage}
              alt={FEATURED_RECIPE.title}
              className="w-full h-64 object-cover"
            />

            <div className="p-7 sm:p-10">
              <p className="font-oswald uppercase text-[12px] tracking-[0.14em] text-[#d7a92b] mb-2">
                {FEATURED_RECIPE.eyebrow}
              </p>
              <h3 className="font-serif-display font-bold text-[26px] text-[#231f20] mb-6">
                {FEATURED_RECIPE.title}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-oswald uppercase text-[14px] tracking-[0.08em] text-[#231f20] border-b border-[#e8dab5] pb-2 mb-4">
                    Ingredients
                  </h4>
                  <ul className="space-y-2 text-[14px] text-[#555]">
                    {FEATURED_RECIPE.ingredients.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#fec321] font-bold">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-oswald uppercase text-[14px] tracking-[0.08em] text-[#231f20] border-b border-[#e8dab5] pb-2 mb-4">
                    Method
                  </h4>
                  <ol className="space-y-3 text-[14px] text-[#555] list-decimal list-inside">
                    {FEATURED_RECIPE.steps.map((step) => (
                      <li key={step} className="leading-[1.55]">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
