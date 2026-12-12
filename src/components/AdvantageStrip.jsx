import { Headset, SearchCheck, Wrench } from 'lucide-react';
import { ADVANTAGES } from '../data/workshopData';

const ICON_MAP = {
  Wrench,
  SearchCheck,
  Headset,
};

export function AdvantageStrip() {
  return (
    <section
      aria-label="Service Advantages"
      className="bg-[#F7F7F3] border-b border-black/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10">
          {ADVANTAGES.map((item) => {
            const Icon = ICON_MAP[item.icon] || Wrench;
            return (
              <div
                key={item.number}
                className="py-6 md:py-7 md:px-7 first:md:pl-0 last:md:pr-0 flex items-start gap-4"
              >
                <div className="w-10 h-10 shrink-0 border border-black/12 bg-white flex items-center justify-center rounded-[3px]">
                  <Icon className="w-[18px] h-[18px] text-[#2563EB]" strokeWidth={1.9} />
                </div>
                <div>
                  <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.06em] text-[#101110] tabular-nums">
                    {item.number} — {item.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#101110]/70 leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
