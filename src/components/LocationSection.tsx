
import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Map } from 'lucide-react';

const MAP_URL =
  'https://maps.google.com/maps?q=CHAK%20NO%20140%20GOJRA%20ROAD%20NEW%20SAMUNDRI%20Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed';

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=CHAK+NO+140+GOJRA+ROAD+NEW+SAMUNDRI+Pakistan';

export const LocationSection: React.FC = () => {
  return (
    <section
      id="location"
      className="relative w-full bg-[#fffdf8] overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#d9a916] uppercase tracking-[4px] text-[12px] font-bold">
            Visit Our Farm
          </span>

          <h2 className="font-serif-display text-[#231f20] text-[32px] sm:text-[42px] font-bold mt-3">
            Find Our Location
          </h2>

          <p className="text-[#777777] text-[14px] sm:text-[16px] mt-4 max-w-xl mx-auto leading-7">
            We welcome you to visit Mian Dairy & Cattle Farm and experience
            freshness straight from our farm.
          </p>
        </motion.div>

        {/* Map and Address */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden shadow-xl border border-[#e9e1d1]"
        >

          {/* Google Map */}
          <div className="lg:col-span-8 h-[320px] sm:h-[400px] lg:h-[460px]">
            <iframe
              src={MAP_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="Mian Dairy and Cattle Farm Location"
              className="w-full h-full"
            />
          </div>

          {/* Location Details */}
          <div className="lg:col-span-4 bg-[#231f20] p-7 sm:p-9 lg:p-8 flex flex-col justify-center">

            <div className="w-14 h-14 rounded-full bg-[#fec321]/10 flex items-center justify-center mb-6">
              <MapPin size={27} className="text-[#fec321]" />
            </div>

            <span className="text-[#fec321] text-[12px] uppercase tracking-[3px] font-bold mb-3">
              Our Farm Address
            </span>

            <h3 className="font-serif-display text-white text-[24px] sm:text-[27px] font-bold leading-snug mb-5">
              Mian Dairy & Cattle Farm
            </h3>

            <p className="text-white/75 text-[15px] leading-7 mb-8">
              CHAK NO 140 GOJRA ROAD NEW SAMUNDRI
            </p>

            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#fec321] hover:bg-[#e5ad12] text-[#231f20] font-bold text-[14px] px-6 py-4 rounded-md transition-all duration-300 hover:-translate-y-1"
            >
              <Navigation size={18} />
              Get Directions
            </a>

            <div className="flex items-center gap-2 mt-6 text-white/50 text-[12px]">
              <Map size={15} />
              <span>Open location in Google Maps</span>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};
