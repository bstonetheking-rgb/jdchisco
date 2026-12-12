import { ArrowRight, MapPin, Wrench } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data/workshopData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative bg-[#101110] text-white overflow-hidden min-h-[560px] md:min-h-[640px] lg:min-h-[680px] flex items-center"
    >
      {/* Cinematic Workshop Background Image */}
      {!imgError ? (
        <img
          src={HERO_IMAGE}
          alt="Professional automobile mechanic inspecting a vehicle engine inside the JDCHISCO Auto Workshop"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-right contrast-[1.05]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#171817] flex items-center justify-end pr-20 opacity-20"
        >
          <Wrench className="w-64 h-64 text-[#3B82F6]" />
        </div>
      )}

      {/* Measured Directional Scrims for 4.5:1+ Text Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#101110] via-[#101110]/90 md:via-[#101110]/80 to-[#101110]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#101110]/90 via-transparent to-[#101110]/40"
      />

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
        <div className="max-w-[650px]">
          <h1 className="font-display font-extrabold text-[2.65rem] sm:text-[3.75rem] lg:text-[4.65rem] leading-[0.98] tracking-[-0.01em] text-white text-balance">
            Expert Car Repairs
            <br />
            &amp; Professional
            <br />
            Auto Services
            <br />
            <span className="text-[#3B82F6]">in Kubwa, Abuja.</span>
          </h1>

          <p className="mt-5 sm:mt-6 text-[15px] sm:text-[17px] leading-[1.6] text-neutral-200 max-w-[540px]">
            Looking for reliable automobile repairs and professional vehicle maintenance?
            JDCHISCO AUTO WORKSHOP is here to help keep your vehicle running smoothly.
            Contact us today to discuss your vehicle&apos;s service needs.
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href="#contact"
              className="min-h-[48px] px-6 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.09em] inline-flex items-center justify-center gap-2.5 transition-colors duration-150 rounded-[3px] whitespace-nowrap shrink-0"
            >
              <span>GET A SERVICE QUOTE</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>

            <a
              href={BUSINESS_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-6 py-3.5 bg-transparent hover:bg-white/10 text-white border border-white/80 hover:border-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.09em] inline-flex items-center justify-center gap-2.5 transition-colors duration-150 rounded-[3px] whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#3B82F6] shrink-0" />
              <span>CHAT ON WHATSAPP</span>
            </a>
          </div>

          {/* Workshop Location Strip */}
          <div className="mt-9 sm:mt-11 pt-5 border-t border-white/15 inline-flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-neutral-300">
            <MapPin className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5 sm:mt-0" />
            <span>{BUSINESS_INFO.addressShort}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
