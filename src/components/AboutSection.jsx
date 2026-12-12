import { ArrowRight, Wrench } from 'lucide-react';
import { useState } from 'react';
import { ABOUT_IMAGE, BUSINESS_INFO } from '../data/workshopData';
import { MotionReveal } from './MotionReveal';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="bg-[#F7F7F3] border-y border-black/10 py-20 sm:py-24"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Cinematic Mechanic Photograph */}
          <MotionReveal className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] sm:min-h-[420px] bg-[#171817] overflow-hidden rounded-[3px] border border-black/10">
              {!imgError ? (
                <img
                  src={ABOUT_IMAGE}
                  alt="Mechanic performing careful under-hood vehicle inspection at JDCHISCO Auto Workshop"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center text-white">
                  <Wrench className="w-12 h-12 text-[#3B82F6] mb-3" />
                  <p className="font-display text-2xl font-bold uppercase tracking-wide">
                    {BUSINESS_INFO.name}
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101110]/35 via-transparent to-transparent pointer-events-none"
              />
            </div>
          </MotionReveal>

          {/* Right Column: Editorial Narrative */}
          <MotionReveal delay={100} className="lg:col-span-6 flex flex-col justify-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                ABOUT JDCHISCO
              </p>
              <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-[#101110] tracking-[-0.01em] leading-[1.02] text-balance">
                Keeping You Moving With Professional Automotive Care.
              </h2>
              <p className="mt-5 text-base sm:text-[17px] text-[#101110]/78 leading-[1.68]">
                JDCHISCO AUTO WORKSHOP is dedicated to providing vehicle owners with dependable
                automotive repair and maintenance services. Our focus is on understanding your
                vehicle&apos;s needs and helping you get back on the road with confidence.
              </p>

              <div className="mt-7 pt-6 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#101110]/80">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101110]/50">
                    Workshop Address
                  </span>
                  <span className="mt-1 block font-medium text-[#101110]">
                    {BUSINESS_INFO.addressShort}
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#101110]/50">
                    Direct Line
                  </span>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 inline-block font-bold text-[#101110] hover:text-[#2563EB] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="#contact"
                  className="min-h-[48px] px-6 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.09em] inline-flex items-center justify-center gap-2.5 transition-colors duration-150 rounded-[3px] whitespace-nowrap"
                >
                  <span>CONTACT OUR WORKSHOP</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
