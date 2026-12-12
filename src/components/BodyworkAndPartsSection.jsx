import { ArrowRight, Package } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO, SPECIALTY_OFFERINGS } from '../data/workshopData';
import { MotionReveal } from './MotionReveal';
import { WhatsAppIcon } from './WhatsAppIcon';

export function BodyworkAndPartsSection({ onSelectService }) {
  const [failedImages, setFailedImages] = useState({});

  const handleRequestOffering = (serviceKey) => {
    if (onSelectService) {
      onSelectService(serviceKey);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="parts-bodywork"
      className="bg-[#F7F7F3] border-t border-black/10 py-20 sm:py-24"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-black/10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                BODYWORK, PARTS &amp; SUPPLIES
              </p>
              <h2 className="mt-2 font-display font-extrabold text-4xl sm:text-5xl text-[#101110] tracking-[-0.01em] leading-[1.02] text-balance">
                Painting, Panel Beating &amp; Genuine Auto Supplies.
              </h2>
            </div>
            <p className="text-base text-[#101110]/70 max-w-md leading-relaxed">
              Beyond mechanical repairs, we handle car painting and panel beating, and sell
              engine oil, brake pads, replacement parts, and car accessories.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SPECIALTY_OFFERINGS.map((item, idx) => {
            const hasFailed = Boolean(failedImages[item.id]);
            const itemWhatsAppHref = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
              `Hello ${BUSINESS_INFO.name}, I would like to inquire about ${item.title}.`
            )}`;

            return (
              <MotionReveal key={item.id} delay={idx * 70}>
                <article className="h-full bg-white border border-black/10 hover:border-[#2563EB] rounded-[3px] overflow-hidden flex flex-col justify-between transition-colors duration-200 group">
                  <div>
                    <div
                      className={`relative h-[240px] sm:h-[260px] overflow-hidden border-b border-black/10 ${
                        item.isProductPhoto ? 'bg-white' : 'bg-[#171817]'
                      }`}
                    >
                      {!hasFailed ? (
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                            item.isProductPhoto
                              ? 'object-contain p-5'
                              : 'object-cover object-center contrast-[1.05]'
                          }`}
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#171817] text-white/75">
                          <Package className="w-10 h-10 text-[#3B82F6] mb-2" />
                          <span className="font-display text-lg font-bold">
                            {item.title}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                        {item.category}
                      </span>
                      <h3 className="mt-1.5 font-display font-bold text-2xl text-[#101110] leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#101110]/72 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-black/8 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleRequestOffering(item.serviceKey)}
                      className="text-xs font-bold uppercase tracking-[0.09em] text-[#101110] hover:text-[#2563EB] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#2563EB]" />
                    </button>

                    <a
                      href={itemWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[11px] font-bold uppercase tracking-[0.08em] inline-flex items-center gap-1.5 rounded-[3px] transition-colors whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>Inquire</span>
                    </a>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
