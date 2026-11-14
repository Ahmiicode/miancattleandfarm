import React, { useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { FARM_ADDRESS } from '@/src/data/farmData';

export const WhereToBuy: React.FC = () => {
  const [locatorOpen, setLocatorOpen] = useState(false);

  return (
    <>
      <section
        id="where-to-buy"
        className="w-full bg-[#231f20] text-[#fec321]"
      >
        <div className="content-wrap">
          <div className="py-12 sm:py-14 border-b border-white/10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
              <h2 className="font-serif-display font-bold text-[34px] sm:text-[42px] text-[#fec321] leading-none shrink-0">
                Where to Buy
              </h2>
              <p className="text-[#fec321]/90 text-[16px] sm:text-[17px] leading-[1.45] max-w-[440px]">
                Our Products are currently available at select retailers and
                directly from our dairy farmstead.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => setLocatorOpen(true)}
                className="df-btn df-btn-border-gold"
              >
                Store Locator
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Store Locator Modal displaying exact requested farm address */}
      {locatorOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          onClick={() => setLocatorOpen(false)}
        >
          <div
            className="relative w-full max-w-lg bg-white text-[#231f20] shadow-2xl p-7 sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLocatorOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 bg-[#f6f6f6] hover:bg-[#fec321] text-[#231f20] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close store locator"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="w-11 h-11 bg-[#fec321] text-[#231f20] flex items-center justify-center shrink-0">
                <MapPin size={22} />
              </span>
              <div>
                <p className="font-oswald uppercase text-[11px] tracking-[0.12em] text-[#d7a92b]">
                  Farmstead Pickup &amp; Retail
                </p>
                <h3 className="font-serif-display font-bold text-[22px] text-[#231f20]">
                  Where to Buy
                </h3>
              </div>
            </div>

            <div className="mt-5 p-5 bg-[#fff3d3]/65 border border-[#e8dab5]">
              <p className="font-oswald uppercase text-[12px] tracking-[0.1em] text-[#727272] mb-1.5">
                Farm Address
              </p>
              <p className="font-serif-display font-bold text-[17px] text-[#231f20] leading-[1.45]">
                {FARM_ADDRESS}
              </p>
            </div>

            <div className="mt-5 space-y-2 text-[14px] text-[#727272]">
              <p>
                Fresh whole milk, aged Pecorino Romano, cultured butter, farm
                sour cream, and seasonal ice cream are stocked daily at our
                farmstead counter.
              </p>
              <p className="font-oswald uppercase text-[12px] tracking-[0.06em] text-[#231f20] pt-2">
                Open Daily &middot; Morning &amp; Evening Milking Hours
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
