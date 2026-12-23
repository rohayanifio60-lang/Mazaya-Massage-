import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { Language } from '../types/mazaya';
import { UI_COPY } from '../data/content';
import { buildWhatsAppUrl } from '../utils/booking';

interface FloatingControlsProps {
  lang: Language;
}

export function FloatingControls({ lang }: FloatingControlsProps) {
  const copy = UI_COPY[lang];
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = buildWhatsAppUrl(
    lang === 'id'
      ? 'Halo Mazaya Massage, saya ingin memesan pijat panggilan 24 jam di Jakarta.'
      : 'Hello Mazaya Massage, I would like to book a 24-hour on-call massage in Jakarta.'
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2 pointer-events-none">
      {/* Back-to-top cursor button */}
      <button
        type="button"
        onClick={handleBackToTop}
        aria-label={copy.floating.backToTopAria}
        className={`pointer-events-auto inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFFFFF] dark:bg-[#1A211E] border border-[#CDD4D0] dark:border-[#2E3833] text-[#121413] dark:text-[#F1F3F1] shadow-md hover:border-[#1F4E43] dark:hover:border-[#5CB7A0] hover:text-[#1F4E43] dark:hover:text-[#6CC2AC] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E43] ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* WhatsApp floating corner button (081401610376) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.floating.whatsappAria}
        className="pointer-events-auto inline-flex items-center gap-2 px-3.5 sm:px-4 h-11 rounded-full bg-[#18664E] hover:bg-[#124F3C] dark:bg-[#237A62] dark:hover:bg-[#2B8F74] text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#18664E] dark:focus-visible:ring-offset-[#0E1110]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="text-[13px] font-semibold tracking-tight tabular-nums whitespace-nowrap">
          081401610376
        </span>
      </a>
    </div>
  );
}
