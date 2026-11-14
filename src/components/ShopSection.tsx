import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { SHOP_PRODUCTS, ShopProduct } from '@/src/data/farmData';
import { SectionHeading } from '@/src/components/SectionHeading';

interface ShopSectionProps {
  onAddToCart: (product: ShopProduct, optionLabel: string, price: number) => void;
}

export const ShopSection: React.FC<ShopSectionProps> = ({ onAddToCart }) => {
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(
    null
  );
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(0);
  const [justAddedId, setJustAddedId] = useState<number | null>(null);

  const openOptions = (product: ShopProduct) => {
    setSelectedProduct(product);
    setSelectedOptionIdx(0);
  };

  const handleConfirmAdd = () => {
    if (!selectedProduct) return;
    const chosen = selectedProduct.options[selectedOptionIdx];
    onAddToCart(selectedProduct, chosen.label, chosen.price);
    setJustAddedId(selectedProduct.id);
    setSelectedProduct(null);
    setTimeout(() => setJustAddedId(null), 1800);
  };

  return (
    <>
      <section id="shop" className="w-full bg-white pt-20 pb-12 sm:pt-24">
        <div className="content-wrap">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading title="Our Shop" align="center" variant="default" />

            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {SHOP_PRODUCTS.map((product, idx) => {
                const isJustAdded = justAddedId === product.id;
                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group bg-[#fff3d3]/35 hover:bg-[#fff3d3] border border-[#e8dab5]/60 transition-colors duration-300 flex flex-col text-center"
                  >
                    <button
                      type="button"
                      onClick={() => openOptions(product)}
                      className="block w-full aspect-square bg-white df-thumb-zoom cursor-pointer"
                      aria-label={`View options for ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="p-6 flex flex-col items-center flex-1">
                      <h3 className="font-serif-display font-bold text-[19px] text-[#231f20] mb-2">
                        <button
                          type="button"
                          onClick={() => openOptions(product)}
                          className="hover:text-[#d7a92b] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      <div className="font-oswald text-[15px] text-[#231f20] mb-5 tabular-nums">
                        ${product.priceMin.toFixed(2)} &ndash; $
                        {product.priceMax.toFixed(2)}
                      </div>

                      <div className="mt-auto">
                        <button
                          type="button"
                          onClick={() => openOptions(product)}
                          className="df-btn df-btn-filled gap-1.5"
                        >
                          {isJustAdded ? (
                            <>
                              <Check size={14} />
                              <span>Added to Cart</span>
                            </>
                          ) : (
                            <span>Select options</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Options Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative w-full max-w-xl bg-white text-[#231f20] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-[#f6f6f6] hover:bg-[#fec321] text-[#231f20] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close product options"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="bg-white p-6 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-[#efefef]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full max-w-[220px] aspect-square object-cover"
                />
              </div>

              <div className="p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <span className="font-oswald uppercase text-[11px] tracking-[0.12em] text-[#d7a92b]">
                    {selectedProduct.category}
                  </span>
                  <h3 className="font-serif-display font-bold text-[22px] text-[#231f20] mt-1 mb-3">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-[14px] text-[#727272] leading-[1.6] mb-5">
                    {selectedProduct.description}
                  </p>

                  <p className="font-oswald uppercase text-[12px] tracking-[0.08em] text-[#231f20] mb-2">
                    Select Portion Size
                  </p>
                  <div className="space-y-2 mb-6">
                    {selectedProduct.options.map((opt, idx) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSelectedOptionIdx(idx)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 text-[14px] border transition-colors cursor-pointer ${
                          selectedOptionIdx === idx
                            ? 'border-[#fec321] bg-[#fff3d3]/60 text-[#231f20] font-semibold'
                            : 'border-[#e5e5e5] text-[#555] hover:border-[#fec321]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="font-oswald tabular-nums">
                          ${opt.price.toFixed(2)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmAdd}
                  className="df-btn df-btn-filled w-full"
                >
                  Add to cart &mdash; $
                  {selectedProduct.options[selectedOptionIdx].price.toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
