import React from 'react';
import { Facebook, Linkedin, MapPin, Share2, Twitter } from 'lucide-react';
import { FARM_ADDRESS, SECTION_ASSETS } from '@/src/data/farmData';

interface FooterProps {
  onNavigate: (href: string) => void;
}

const FOOTER_COLUMNS = [
  {
    title: 'Quick Navigation',
    links: [
      { label: 'Home Showcase', href: '#hero' },
      { label: 'My Team', href: '#team' },
      { label: 'About Us', href: '#about' },
      { label: 'Our Products', href: '#products' },
      { label: 'Contact Us', href: '#footer' },
    ],
  },
  {
    title: 'Farm Expertise',
    links: [
      { label: 'Business Management', href: '#team' },
      { label: 'Financial Planning', href: '#team' },
      { label: 'Animal Nutrition', href: '#team' },
      { label: 'Farm Operations', href: '#team' },
    ],
  },
  {
    title: 'Pure Dairy',
    links: [
      { label: 'Fresh Milk', href: '#products' },
      { label: 'Pure Butter', href: '#products' },
      { label: 'Natural Cream', href: '#products' },
      { label: 'Quality Cheese', href: '#products' },
    ],
  },
  {
    title: 'About Us',
    links: [
      { label: 'Our Farm Story', href: '#about' },
      { label: 'Our Leadership Team', href: '#team' },
      { label: 'Quality Standards', href: '#about' },
      { label: 'Get in Touch', href: '#footer' },
    ],
  },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      <footer id="footer" className="w-full bg-[#231f20] text-[#8a8a8a]">
        <div className="content-wrap pt-12 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Upper 4-Column Navigation Menus */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="font-serif-display font-bold text-[19px] text-[#fec321] mb-5">
                  {col.title}
                </h4>
                <ul className="space-y-2.5 text-[14px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className="text-[#a0a0a0] hover:text-[#fec321] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom 4-Column Information Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-center pt-9 pb-3">
            {/* Col 1: MDCF Footer Logo */}
            <div>
              <a
                href="#hero"
                onClick={(e) => handleLinkClick(e, '#hero')}
                className="inline-block group"
                aria-label="Back to top"
              >
                <img
                  src={SECTION_ASSETS.footerLogo}
                  alt="MDCF Dairy & Cattle Farm Logo"
                  width={74}
                  height={74}
                  className="w-[74px] h-[74px] object-cover rounded-full border-2 border-[#fec321]/40 group-hover:border-[#fec321] transition-all shadow-md"
                />
              </a>
            </div>

            {/* Col 2: Exact Farm Address Only */}
            <div className="text-[14px] leading-[1.7] text-[#cccccc]">
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  className="text-[#fec321] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <address className="not-italic font-average tracking-[0.02em] text-white">
                  {FARM_ADDRESS}
                </address>
              </div>
            </div>

            {/* Col 3: Spacer */}
            <div className="hidden lg:block" />

            {/* Col 4: Social Icons */}
            <div className="flex items-center lg:justify-end gap-2.5">
              {[
                { label: 'Twitter', icon: <Twitter size={14} />, href: '#hero' },
                {
                  label: 'Facebook',
                  icon: <Facebook size={14} />,
                  href: '#team',
                },
                { label: 'Share', icon: <Share2 size={14} />, href: '#about' },
                {
                  label: 'LinkedIn',
                  icon: <Linkedin size={14} />,
                  href: '#team',
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-label={item.label}
                  className="w-9 h-9 rounded-full border border-white/25 text-white/75 hover:border-[#fec321] hover:bg-[#fec321] hover:text-[#231f20] flex items-center justify-center transition-colors"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Copyright Strip */}
      <div className="w-full bg-[#181516] text-[#727272] py-7">
        <div className="content-wrap max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px]">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} MDCF Dairy & Cattle Farm. All Rights Reserved.
          </p>

          <ul className="flex items-center gap-6">
            <li>
              <a
                href="#about"
                onClick={(e) => handleLinkClick(e, '#about')}
                className="hover:text-[#fec321] transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#team"
                onClick={(e) => handleLinkClick(e, '#team')}
                className="hover:text-[#fec321] transition-colors"
              >
                Team
              </a>
            </li>
            <li>
              <a
                href="#footer"
                onClick={(e) => handleLinkClick(e, '#footer')}
                className="hover:text-[#fec321] transition-colors"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};