import { ChevronLeft, ChevronRight, Maximize2, Wrench, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { GALLERY_ITEMS } from '../data/workshopData';
import { MotionReveal } from './MotionReveal';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="our-work" className="bg-white py-20 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-black/10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                OUR WORK
              </p>
              <h2 className="mt-2 font-display font-extrabold text-4xl sm:text-5xl text-[#101110] tracking-[-0.01em] leading-[1.02] text-balance">
                Inside the Workshop.
              </h2>
            </div>
            <p className="text-base text-[#101110]/70 max-w-md leading-relaxed">
              A closer look at engine diagnostics, brake servicing, suspension work, and daily
              vehicle care in our workshop bays.
            </p>
          </div>
        </MotionReveal>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_ITEMS.map((item, idx) => {
            const hasFailed = Boolean(failedImages[item.id]);
            return (
              <MotionReveal key={item.id} delay={idx * 70} className={item.span}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative w-full h-[280px] sm:h-[340px] lg:h-[360px] bg-[#171817] overflow-hidden rounded-[3px] border border-black/10 text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                  aria-label={`View ${item.title}`}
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
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-white/70 p-6">
                      <Wrench className="w-10 h-10 text-[#3B82F6] mb-2" />
                      <span className="font-display text-xl font-bold">{item.title}</span>
                    </div>
                  )}

                  {/* Measured Bottom Gradient Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101110]/90 via-[#101110]/30 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#3B82F6]">
                        {item.category}
                      </span>
                      <h3 className="mt-1 font-display font-bold text-2xl text-white leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-neutral-300 line-clamp-1">
                        {item.description}
                      </p>
                    </div>
                    <span className="w-9 h-9 shrink-0 border border-white/25 bg-[#101110]/70 text-white flex items-center justify-center rounded-[3px] group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#101110]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl bg-[#171817] border border-white/15 rounded-[3px] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3B82F6]">
                  {activeItem.category}
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close gallery preview"
                className="w-10 h-10 border border-white/15 text-white hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] flex items-center justify-center rounded-[3px] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#101110] aspect-video max-h-[70vh] w-full flex items-center justify-center overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4 border-t border-white/10">
              <p className="text-sm text-neutral-300">{activeItem.description}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous workshop photo"
                  className="w-10 h-10 border border-white/15 text-white hover:border-[#3B82F6] hover:text-[#3B82F6] flex items-center justify-center rounded-[3px] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next workshop photo"
                  className="w-10 h-10 border border-white/15 text-white hover:border-[#3B82F6] hover:text-[#3B82F6] flex items-center justify-center rounded-[3px] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
