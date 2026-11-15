
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SECTION_ASSETS } from '@/src/data/farmData';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#hero' },
  { label: 'My Team', href: '#team' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Contacts', href: '#footer' },
];

interface NavbarProps {
  onNavigate: (href: string) => void;
  cartCount?: number;
  cartTotal?: number;
  onOpenCart?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sectionIds = [
        'hero',
        'team',
        'gallery',
        'about',
        'products',
        'footer',
      ];

      const scrollPos = window.scrollY + 150;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);

        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full bg-white transition-all duration-300 ${
          isScrolled
            ? 'shadow-[0_4px_20px_rgba(0,0,0,0.09)]'
            : 'border-b border-[#efefef]'
        }`}
      >
        <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 xl:px-10">

          <div className="grid grid-cols-[auto_1fr_auto] items-center min-h-[76px] lg:min-h-[88px] gap-2 sm:gap-4 lg:gap-6">

            {/* LEFT: LOGO */}
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, '#hero')}
              className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-[#fec321]"
              aria-label="Dairy Farm Home"
            >
              <img
                src={SECTION_ASSETS.logo}
                alt="Dairy Farm"
                width={239}
                height={59}
                className="h-[38px] xs:h-[44px] sm:h-[50px] lg:h-[55px] w-auto max-w-[115px] sm:max-w-[180px] lg:max-w-[220px] object-contain"
              />
            </a>

            {/* CENTER: FARM BRANDING */}
            <div className="min-w-0 flex flex-col items-center justify-center text-center px-1 sm:px-3 lg:px-5">

              <h2 className="font-oswald font-semibold uppercase text-[#292526] text-[13px] sm:text-[17px] md:text-[19px] lg:text-[22px] xl:text-[24px] leading-tight tracking-[0.035em] whitespace-nowrap">
                Mian Dairy <span className="text-[#d9a916]">&amp;</span> Cattle Farm
              </h2>

              <p className="font-sans text-[#77716f] text-[8px] sm:text-[10px] md:text-[11px] lg:text-[12px] xl:text-[13px] font-medium leading-snug tracking-[0.015em] mt-1 max-w-[390px]">
                We deal in every thing Fresh-Straight From Our Farm To Your Home
              </p>

              <div className="w-9 sm:w-12 h-[2px] bg-[#fec321] mt-1.5 rounded-full" />

            </div>

            {/* RIGHT: DESKTOP NAVIGATION */}
            <nav
              className="hidden lg:flex items-center justify-end shrink-0"
              aria-label="Main navigation"
            >
              <ul className="flex items-center gap-0 xl:gap-1">

                {NAV_ITEMS.map((item) => {
                  const isActive = activeNav === item.href;

                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className={`relative font-oswald uppercase text-[12px] xl:text-[14px] font-medium tracking-[0.035em] px-1.5 xl:px-2.5 py-3 inline-flex items-center whitespace-nowrap transition-colors duration-300 ${
                          isActive
                            ? 'text-[#d9a916]'
                            : 'text-[#292526] hover:text-[#d9a916]'
                        }`}
                      >
                        {item.label}

                        <span
                          className={`absolute bottom-1 left-2 right-2 h-[2px] bg-[#fec321] rounded-full transition-transform duration-300 origin-left ${
                            isActive ? 'scale-x-100' : 'scale-x-0'
                          }`}
                        />
                      </a>
                    </li>
                  );
                })}

              </ul>
            </nav>

            {/* MOBILE MENU BUTTON */}
            <div className="flex items-center justify-end lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="flex items-center justify-center w-10 h-10 rounded-full text-[#292526] hover:bg-[#fff8e5] hover:text-[#d9a916] transition-all duration-300"
                aria-label="Open mobile navigation menu"
              >
                <Menu size={25} strokeWidth={1.8} />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* MOBILE NAVIGATION DRAWER */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">

          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-[3px]"
            onClick={() => setMobileOpen(false)}
          />

          <aside className="absolute right-0 top-0 w-[300px] max-w-[85vw] h-full bg-[#231f20] text-white flex flex-col overflow-y-auto shadow-2xl animate-in slide-in-from-right duration-300">

            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">

              <div className="flex items-center gap-3">
                <img
                  src={SECTION_ASSETS.footerLogo}
                  alt="Dairy Farm"
                  className="h-11 w-11 object-contain"
                />

                <div>
                  <h3 className="font-oswald uppercase font-semibold text-[14px] text-white">
                    Main Dairy
                  </h3>
                  <p className="text-[10px] text-[#fec321] tracking-wide">
                    & Cattle Farm
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-white/80 hover:text-[#fec321] transition-colors"
                aria-label="Close mobile menu"
              >
                <X size={23} />
              </button>

            </div>

            {/* Mobile Branding */}
            <div className="px-6 py-5 border-b border-white/10">
              <p className="text-white/60 text-[11px] leading-relaxed">
                We deal in every thing Fresh-Straight From Our Farm To Your Home
              </p>
              <div className="w-10 h-[2px] bg-[#fec321] mt-3 rounded-full" />
            </div>

            {/* Navigation Links */}
            <nav className="py-3 flex-1" aria-label="Mobile navigation">
              <ul>
                {NAV_ITEMS.map((item, index) => {
                  const isActive = activeNav === item.href;

                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className={`flex items-center justify-between px-6 py-4 font-oswald uppercase text-[15px] tracking-[0.07em] border-b border-white/[0.07] transition-all duration-300 ${
                          isActive
                            ? 'text-[#fec321] bg-white/[0.04]'
                            : 'text-white hover:text-[#fec321] hover:bg-white/[0.04]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-[11px] opacity-50">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Drawer Footer */}
            <div className="px-6 py-5 border-t border-white/10">
              <p className="text-[10px] text-white/40 uppercase tracking-[0.15em]">
                Fresh From Our Farm To Your Home
              </p>
            </div>

          </aside>
        </div>
      )}
    </>
  );
};
