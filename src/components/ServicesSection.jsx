import {
  ArrowRight,
  ClipboardCheck,
  Cpu,
  Disc,
  Droplets,
  Gauge,
  Package,
  Paintbrush,
  Settings,
  Wrench,
} from 'lucide-react';
import { SERVICES } from '../data/workshopData';
import { MotionReveal } from './MotionReveal';

const SERVICE_ICONS = {
  Wrench,
  Cpu,
  Gauge,
  Disc,
  Settings,
  ClipboardCheck,
  Paintbrush,
  Package,
  Droplets,
};

export function ServicesSection({ onSelectService }) {
  const handleChooseService = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-black/10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                OUR SERVICES
              </p>
              <h2 className="mt-2 font-display font-extrabold text-4xl sm:text-5xl text-[#101110] tracking-[-0.01em] leading-[1.02] text-balance">
                Complete Automotive Care.
              </h2>
            </div>
            <p className="text-base text-[#101110]/70 max-w-md leading-relaxed">
              Professional attention for your vehicle, from routine maintenance to repair services.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] || Wrench;
            return (
              <MotionReveal key={service.title} delay={index * 60}>
                <button
                  type="button"
                  onClick={() => handleChooseService(service.title)}
                  className="group w-full h-full text-left p-7 bg-[#F7F7F3]/55 hover:bg-white border border-black/10 hover:border-[#2563EB] rounded-[3px] transition-all duration-200 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-11 h-11 bg-white border border-black/10 group-hover:border-[#2563EB] group-hover:bg-[#101110] flex items-center justify-center rounded-[3px] transition-colors duration-200">
                        <Icon
                          className="w-5 h-5 text-[#101110] group-hover:text-[#3B82F6] transition-colors duration-200"
                          strokeWidth={1.8}
                        />
                      </div>
                      <span className="font-display text-lg font-bold text-[#101110]/35 group-hover:text-[#2563EB] tabular-nums transition-colors">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display font-bold text-2xl text-[#101110] tracking-tight">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-[15px] text-[#101110]/72 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-black/8 flex items-center justify-between text-xs font-bold uppercase tracking-[0.1em] text-[#101110]">
                    <span className="group-hover:text-[#2563EB] transition-colors">
                      Request Service Quote
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#2563EB] transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </button>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
