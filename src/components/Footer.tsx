
import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  MailCheck,
  AtSign,
  X,
  ShieldCheck,
  FileText,
} from 'lucide-react';

import { FARM_ADDRESS, SECTION_ASSETS } from '@/src/data/farmData';

interface FooterProps {
  onNavigate: (href: string) => void;
}

const FOOTER_COLUMNS = [
  {
    title: 'Quick Navigation',
    links: [
      { label: 'Home', href: '#hero' },
      { label: 'My Team', href: '#team' },
      { label: 'Our Gallery', href: '#gallery' },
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

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Mian+Dairy+%26+Cattle+Farm%2C+Samundri%2C+Pakistan";

const TERMS_CONTENT = [
  {
    title: 'Website Usage',
    text: 'By accessing and using the Mian Dairy & Cattle Farm website, you agree to follow these terms and conditions.',
  },
  {
    title: 'Products & Information',
    text: 'Product descriptions, images and information are provided for general guidance. Actual availability may vary.',
  },
  {
    title: 'Prices & Availability',
    text: 'Prices, products and services may change without prior notice. Please contact us for current information.',
  },
  {
    title: 'Responsible Use',
    text: 'Visitors agree not to misuse the website or attempt to disrupt its functionality or security.',
  },
  {
    title: 'Contact',
    text: 'For questions about these terms, contact info@miandairycattlefarm.com.',
  },
];

const PRIVACY_CONTENT = [
  {
    title: 'Information We Receive',
    text: 'When you contact us by phone or email, we may receive the contact details and information you choose to share.',
  },
  {
    title: 'How We Use Information',
    text: 'We use the information you provide to respond to inquiries, communicate with you and assist with your requests.',
  },
  {
    title: 'Information Sharing',
    text: 'We do not intentionally sell or rent your personal contact information to third parties.',
  },
  {
    title: 'Website Information',
    text: 'Basic technical information may be used to maintain website functionality and improve the visitor experience.',
  },
  {
    title: 'Contact Us',
    text: 'For privacy-related questions, contact info@miandairycattlefarm.com.',
  },
];

type LegalType = 'terms' | 'privacy' | null;

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [activeModal, setActiveModal] = useState<LegalType>(null);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  const closeModal = () => setActiveModal(null);

  const legalContent =
    activeModal === 'terms' ? TERMS_CONTENT : PRIVACY_CONTENT;

  return (
    <>
      <footer id="footer" className="w-full bg-[#231f20] text-[#8a8a8a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">

          {/* Footer Navigation */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-12 border-b border-white/10">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="font-serif-display font-bold text-[19px] text-[#fec321] mb-5">
                  {col.title}
                </h4>

                <ul className="space-y-3 text-[14px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className="text-[#a0a0a0] hover:text-[#fec321] transition-colors duration-300"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Footer Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 pt-10">

            {/* Logo */}
            <div className="flex items-start">
              <a
                href="#hero"
                onClick={(e) => handleLinkClick(e, '#hero')}
                aria-label="Back to home"
                className="inline-block group"
              >
                <img
                  src={SECTION_ASSETS.footerLogo}
                  alt="MDCF Dairy and Cattle Farm"
                  width={85}
                  height={85}
                  className="w-[85px] h-[85px] object-contain rounded-full border-2 border-[#fec321]/40 group-hover:border-[#fec321] transition-all shadow-md"
                />
              </a>
            </div>

            {/* Location */}
            <div>
              <h4 className="font-serif-display font-bold text-[17px] text-[#fec321] mb-5">
                Our Location
              </h4>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-[14px] leading-7 text-[#cccccc] hover:text-[#fec321] transition-colors group"
              >
                <div className="w-9 h-9 rounded-full bg-[#fec321]/10 flex items-center justify-center shrink-0 group-hover:bg-[#fec321]/20 transition-colors">
                  <MapPin size={17} className="text-[#fec321]" />
                </div>
                <address className="not-italic">
                  {FARM_ADDRESS}
                </address>
              </a>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-serif-display font-bold text-[17px] text-[#fec321] mb-5">
                Contact Us
              </h4>

              <div className="space-y-4 text-[13px]">

                <a
                  href="tel:+923150461419"
                  className="flex items-center gap-3 text-[#cccccc] hover:text-[#fec321] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#fec321]/10 flex items-center justify-center shrink-0 group-hover:bg-[#fec321]/20">
                    <Phone size={16} className="text-[#fec321]" />
                  </div>
                  <div>
                    <span className="block text-[#888888] text-[11px] mb-1">
                      Phone Number
                    </span>
                    <span className="font-medium">+923150461419 
                      For online Customer service</span>
                  </div>
                </a>

                <a
                  href="mailto:info@miandairycattlefarm.com"
                  className="flex items-center gap-3 text-[#cccccc] hover:text-[#fec321] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#fec321]/10 flex items-center justify-center shrink-0 group-hover:bg-[#fec321]/20">
                    <MailCheck size={16} className="text-[#fec321]" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[#888888] text-[11px] mb-1">
                      Official Email
                    </span>
                    <span className="font-medium break-all">
                      info@miandairycattlefarm.com
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:mdcf545@gmail.com"
                  className="flex items-center gap-3 text-[#cccccc] hover:text-[#fec321] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#fec321]/10 flex items-center justify-center shrink-0 group-hover:bg-[#fec321]/20">
                    <AtSign size={16} className="text-[#fec321]" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[#888888] text-[11px] mb-1">
                      Alternative Email
                    </span>
                    <span className="font-medium break-all">
                      mdcf545@gmail.com
                    </span>
                  </div>
                </a>

              </div>
            </div>

            {/* Farm Branding */}
            <div>
              <h4 className="font-serif-display font-bold text-[17px] text-[#fec321] mb-5">
                Mian Dairy & Cattle Farm
              </h4>
              <p className="text-[14px] leading-7 text-[#a0a0a0]">
                We deal in every thing Fresh — Straight From Our Farm To Your Home.
              </p>
              <div className="w-12 h-[2px] bg-[#fec321] mt-5 rounded-full" />
            </div>

          </div>
        </div>
      </footer>

      {/* Copyright and Legal Links */}
      
<div className="w-full bg-[#181516] text-[#727272] py-6">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5 text-[13px]">

    <div className="flex flex-col items-center md:items-start gap-2">
      <p className="text-center md:text-left">
  &copy; 2012 MDCF Dairy & Cattle Farm.
  All Rights Reserved.
</p>

      <p className="text-center md:text-left">
        Designed & Developed by{' '}
        <a
          href="https://www.buildsbyahmad.online/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#fec321] font-semibold hover:text-white transition-colors"
        >
          BuildsByAhmad
        </a>
      </p>
    </div>

    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
      <a
        href="#about"
        onClick={(e) => handleLinkClick(e, '#about')}
        className="hover:text-[#fec321] transition-colors"
      >
        About
      </a>

      <a
        href="#team"
        onClick={(e) => handleLinkClick(e, '#team')}
        className="hover:text-[#fec321] transition-colors"
      >
        Team
      </a>

      <button
        type="button"
        onClick={() => setActiveModal('terms')}
        className="hover:text-[#fec321] transition-colors"
      >
        Terms & Conditions
      </button>

      <button
        type="button"
        onClick={() => setActiveModal('privacy')}
        className="hover:text-[#fec321] transition-colors"
      >
        Privacy Policy
      </button>
    </div>

  </div>
</div>


      {/* Legal Popup Modal */}
      {activeModal && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-2xl bg-[#231f20] border border-[#fec321]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-6 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-[#fec321]/10 flex items-center justify-center">
                  {activeModal === 'terms' ? (
                    <FileText size={21} className="text-[#fec321]" />
                  ) : (
                    <ShieldCheck size={21} className="text-[#fec321]" />
                  )}
                </div>

                <div>
                  <h2
                    id="legal-modal-title"
                    className="font-serif-display text-white text-xl sm:text-2xl font-bold"
                  >
                    {activeModal === 'terms'
                      ? 'Terms & Conditions'
                      : 'Privacy Policy'}
                  </h2>
                  <p className="text-[#999999] text-xs mt-1">
                    Mian Dairy & Cattle Farm
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close popup"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#fec321] hover:text-[#231f20] text-white flex items-center justify-center transition-colors shrink-0"
              >
                <X size={19} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="px-6 sm:px-8 py-7 overflow-y-auto max-h-[calc(85vh-100px)]">
              <p className="text-[#b8b8b8] text-sm leading-7 mb-6">
                {activeModal === 'terms'
                  ? 'Please read these terms before using our website and services.'
                  : 'Your privacy matters to us. This policy explains how we handle information shared with our farm.'}
              </p>

              <div className="space-y-6">
                {legalContent.map((item, index) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#fec321]/10 text-[#fec321] flex items-center justify-center shrink-0 text-sm font-bold">
                      {index + 1}
                    </div>

                    <div>
                      <h3 className="text-[#fec321] font-semibold text-[15px] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[#b8b8b8] text-[13px] sm:text-sm leading-7">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10">
                <p className="text-[#888888] text-xs leading-6">
                  Mian Dairy & Cattle Farm
                  <br />
                  Email: info@miandairycattlefarm.com
                  <br />
                  Phone: +923150461419 For online Customer service
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="mt-6 w-full sm:w-auto px-8 py-3 rounded-md bg-[#fec321] text-[#231f20] font-bold text-sm hover:bg-[#e5ad12] transition-colors"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
