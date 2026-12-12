import { BUSINESS_INFO } from '../data/workshopData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <a
      href={BUSINESS_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with JDCHISCO Auto Workshop"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-lg border border-black/15 transition-colors duration-200"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[#3B82F6] animate-whatsapp-pulse pointer-events-none"
      />
      <WhatsAppIcon className="relative z-10 w-6 h-6 sm:w-7 sm:h-7" />
    </a>
  );
}
