
import React, { useEffect, useRef } from "react";

import g1 from "../assets/images/g1.jpeg";
import g2 from "../assets/images/g2.jpeg";
import g3 from "../assets/images/g3.jpeg";
import g4 from "../assets/images/g4.jpeg";
import g5 from "../assets/images/g5.jpeg";
import g6 from "../assets/images/g6.jpeg";
import g7 from "../assets/images/g7.jpeg";
import g8 from "../assets/images/g8.jpeg";
import g9 from "../assets/images/g9.jpeg";
import g10 from "../assets/images/g10.jpeg";
import g11 from "../assets/images/g11.jpeg";
import g12 from "../assets/images/g12.jpeg";
import g13 from "../assets/images/g13.jpeg";
import g14 from "../assets/images/g14.jpeg";
import g15 from "../assets/images/g15.jpeg";
import g16 from "../assets/images/g16.jpeg";
import g17 from "../assets/images/g17.jpeg";
import g18 from "../assets/images/g18.jpeg";
import g19 from "../assets/images/g19.jpeg";
import g20 from "../assets/images/g20.jpeg";
import g21 from "../assets/images/g21.jpeg";
import g22 from "../assets/images/g22.jpeg";
import g23 from "../assets/images/g23.jpeg";
import g24 from "../assets/images/g24.jpeg";


const images = [
  { src: g1, alt: "Our dairy farm" },
  { src: g2, alt: "Fresh milk production" },
  { src: g3, alt: "Farm cattle" },
  { src: g4, alt: "Dairy farm life" },
  { src: g5, alt: "Fresh dairy products" },
  { src: g6, alt: "Our farm environment" },
  { src: g7, alt: "Our dairy farm activities" },
  { src: g8, alt: "Farm cattle and livestock" },
  { src: g9, alt: "Dairy farm production" },
  { src: g10, alt: "Life at our dairy farm" },
  { src: g11, alt: "Life at our dairy farm" },
  { src: g12, alt: "Our dairy farm" },
  { src: g13, alt: "Fresh milk production" },
  { src: g14, alt: "Farm cattle" },
  { src: g15, alt: "Dairy farm life" },
  { src: g16, alt: "Fresh dairy products" },
  { src: g17, alt: "Our farm environment" },
  { src: g18, alt: "Our dairy farm activities" },
  { src: g19, alt: "Farm cattle and livestock" },
  { src: g20, alt: "Dairy farm production" },
  { src: g21, alt: "Life at our dairy farm" },
  { src: g22, alt: "Our dairy farm" },
  { src: g23, alt: "Fresh milk production" },
  { src: g24, alt: "Farm cattle" },
];

const Gallery: React.FC = () => {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements =
      galleryRef.current?.querySelectorAll(".gallery-item");

    if (!elements) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("gallery-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="gallery"
      className="bg-[#fffdf8] py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <style>{`
        .gallery-item {
          opacity: 0;
          transform: translateY(30px);
          transition:
            opacity 0.8s ease,
            transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
          break-inside: avoid;
        }

        .gallery-item.gallery-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .gallery-image {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
          transition: filter 0.5s ease;
        }

        .gallery-item:hover .gallery-image {
          filter: brightness(0.94);
        }

        @media (prefers-reduced-motion: reduce) {
          .gallery-item,
          .gallery-image {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-[#d9a916] text-xs sm:text-sm font-semibold tracking-[4px] uppercase">
            Moments From Our Farm
          </span>

          <h2 className="font-oswald text-4xl sm:text-5xl md:text-6xl text-[#292526] mt-4">
            Life At Our Farm
          </h2>

          <p className="text-gray-500 max-w-xl mx-auto mt-5 leading-7">
            Discover the beauty of our farm, our animals and the
            passion behind everything we produce.
          </p>

          <div className="w-16 h-[3px] bg-[#d9a916] mx-auto mt-7" />
        </div>

        {/* Responsive Masonry Gallery */}
        <div
          ref={galleryRef}
          className="columns-2 md:columns-3 gap-3 sm:gap-5 space-y-3 sm:space-y-5"
        >
          {images.map((image, index) => (
            <div
              key={index}
              className="gallery-item w-full mb-3 sm:mb-5 overflow-hidden rounded-lg bg-[#f3f0e8]"
              style={{
                transitionDelay: `${(index % 3) * 120}ms`,
              }}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                draggable={false}
                className="gallery-image"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Gallery;
