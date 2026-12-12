import { MapPin, SearchCheck, Users, Wrench } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/workshopData';
import { MotionReveal } from './MotionReveal';

const BENEFIT_ICONS = {
  Wrench,
  Users,
  SearchCheck,
  MapPin,
};

export function WhyChooseSection() {
  return (
    <section className="bg-[#101110] text-white py-20 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3B82F6]">
                THE JDCHISCO STANDARD
              </p>
              <h2 className="mt-2 font-display font-extrabold text-4xl sm:text-5xl text-white tracking-[-0.01em] leading-[1.02] text-balance">
                Why Choose JDCHISCO?
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-300 max-w-md leading-relaxed">
              Straightforward automotive diagnostics, attentive mechanical work, and clear
              communication for drivers in Kubwa, Abuja.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, index) => {
            const Icon = BENEFIT_ICONS[item.icon] || Wrench;
            return (
              <MotionReveal key={item.title} delay={index * 70}>
                <div className="h-full p-7 bg-[#171817] border border-white/10 hover:border-[#3B82F6]/60 rounded-[3px] transition-colors duration-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 border border-white/15 bg-[#101110] flex items-center justify-center rounded-[3px]">
                        <Icon className="w-5 h-5 text-[#3B82F6]" strokeWidth={1.8} />
                      </div>
                      <span className="font-display text-lg font-bold text-white/30 tabular-nums">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display font-bold text-2xl text-white tracking-[0.01em]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-neutral-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
