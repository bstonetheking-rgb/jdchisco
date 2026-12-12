import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO, NAV_LINKS } from '../data/workshopData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.querySelector(link.href);
        if (!el) return { href: link.href, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { href: link.href, top: Math.abs(rect.top - 110) };
      });

      const nearest = offsets.reduce((prev, curr) =>
        curr.top < prev.top ? curr : prev
      );
      if (nearest && nearest.top < 800) {
        setActiveSection(nearest.href);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-white border-b transition-shadow duration-200 ${
        scrolled ? 'border-black/15 shadow-sm' : 'border-black/10'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark */}
        <BrandLogo theme="light" />

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#101110]'
                    : 'text-[#101110]/70 hover:text-[#101110]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#2563EB] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Call Action */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={BUSINESS_INFO.phoneHref}
            aria-label={`Dial ${BUSINESS_INFO.phoneDisplay}`}
            className="w-10 h-10 border border-black/15 flex items-center justify-center text-[#101110] hover:border-[#2563EB] hover:bg-[#F7F7F3] transition-colors rounded-[3px] shrink-0"
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="h-10 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-[0.08em] inline-flex items-center gap-2 transition-colors duration-150 rounded-[3px] whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>CALL NOW · {BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden w-11 h-11 inline-flex items-center justify-center border border-black/15 text-[#101110] hover:border-[#2563EB] rounded-[3px] transition-colors shrink-0"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] bg-white border-t border-black/10 ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <nav
          className="px-5 py-4 flex flex-col gap-1"
          aria-label="Mobile Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="py-3 px-2 text-sm font-bold uppercase tracking-[0.1em] text-[#101110] hover:text-[#2563EB] border-b border-black/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 pb-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={BUSINESS_INFO.phoneHref}
              onClick={handleNavClick}
              className="min-h-[44px] px-4 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 rounded-[3px] tabular-nums transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>CALL {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="min-h-[44px] px-4 py-2.5 bg-[#101110] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 rounded-[3px]"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#3B82F6]" />
              <span>CHAT ON WHATSAPP</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
