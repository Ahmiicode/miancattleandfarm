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
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Contacts', href: '#footer' },
];

interface NavbarProps {
  onNavigate: (href: string) => void;
  // Optional rakha hai taake App.tsx mein foran TypeScript error na aaye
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

      // 5 Main Sections in order
      const sectionIds = ['hero', 'team', 'about', 'products', 'footer'];
      const scrollPos = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
        className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
          isScrolled ? 'shadow-md' : 'border-b border-[#efefef]'
        }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between h-[76px] lg:h-[86px] gap-4">
            {/* Left: Logo */}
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
                className="h-[44px] sm:h-[52px] w-auto object-contain"
              />
            </a>

            {/* Right/Center: Desktop Navigation (5 items, no cart) */}
            <nav
              className="hidden lg:flex items-center justify-end flex-1"
              aria-label="Main navigation"
            >
              <ul className="flex items-center gap-3 xl:gap-6">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeNav === item.href;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className={`font-oswald uppercase text-[15px] tracking-[0.04em] px-4 py-3 inline-flex items-center whitespace-nowrap transition-colors duration-200 ${
                          isActive
                            ? 'text-[#fec321]'
                            : 'text-[#181516] hover:text-[#fecf4d]'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="p-2.5 text-[#181516] hover:text-[#fec321] transition-colors cursor-pointer"
                aria-label="Open mobile navigation menu"
              >
                <Menu size={26} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-[280px] max-w-[85vw] h-full bg-[#231f20] text-white flex flex-col overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <img
                src={SECTION_ASSETS.footerLogo}
                alt="Dairy Farm"
                className="h-10 w-10 object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-white/80 hover:text-[#fec321] cursor-pointer"
                aria-label="Close mobile menu"
              >
                <X size={22} />
              </button>
            </div>

            <nav className="py-4 flex-1" aria-label="Mobile navigation">
              <ul className="divide-y divide-white/10">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`block px-6 py-4 font-oswald uppercase text-[15px] tracking-[0.06em] transition-colors ${
                        activeNav === item.href
                          ? 'text-[#fec321]'
                          : 'text-white hover:text-[#fec321]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
};