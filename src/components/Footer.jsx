import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS, SERVICES } from '../data/workshopData';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer({ onSelectService }) {
  const handleServiceLink = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
  };

  return (
    <footer className="bg-[#101110] text-white border-t-2 border-[#3B82F6]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo theme="dark" />
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Car repairs, diagnostics, painting &amp; panel beating, engine oil, brake pads, car
              parts, and accessories in Kubwa, Abuja.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with JDCHISCO Auto Workshop on WhatsApp"
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-white/15 hover:border-[#3B82F6] text-xs font-bold uppercase tracking-wider text-white hover:text-[#3B82F6] rounded-[3px] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#3B82F6]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-white/15 hover:border-[#3B82F6] text-xs font-bold uppercase tracking-wider text-white hover:text-[#3B82F6] rounded-[3px] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#3B82F6]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-neutral-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#3B82F6]">
              Services &amp; Sales
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2">
              {SERVICES.map((service) => (
                <li key={service.title}>
                  <a
                    href="#contact"
                    onClick={() => handleServiceLink(service.title)}
                    className="text-sm text-neutral-300 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Workshop Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#3B82F6]">
              Workshop Location
            </h3>
            <div className="mt-4 space-y-3 text-sm text-neutral-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-1" />
                <address className="not-italic leading-relaxed">
                  {BUSINESS_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© 2026 JDCHISCO AUTO WORKSHOP. All Rights Reserved.</p>
          <p>Kubwa, Abuja, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
