import React, { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { RERA_DETAILS } from '../data/rera';
import { captureAttribution, formatAttributionLine } from '../utils/attribution';

export const QuickContactFab: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [attributionLine, setAttributionLine] = useState('');

  useEffect(() => {
    captureAttribution();
    setAttributionLine(formatAttributionLine());

    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.45);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = `${RERA_DETAILS.whatsappBaseUrl}?text=${encodeURIComponent(
    `Hello TRIIVANTA GOLD, I would like details and to schedule a guided site visit.${attributionLine}`
  )}`;

  return (
    <div
      className={`hidden lg:flex fixed right-6 bottom-6 z-40 flex-col items-end gap-2.5 transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <a
        href={RERA_DETAILS.helplineHref}
        aria-label={`Call ${RERA_DETAILS.helplineDisplay}`}
        className="inline-flex items-center gap-2.5 pl-4 pr-3.5 py-2.5 bg-[#190F0B]/95 hover:bg-[#2B1B14] border border-[#C59F50]/55 text-[#FAF5EA] shadow-xl backdrop-blur-md transition-colors group"
      >
        <span className="text-[10.5px] uppercase tracking-[0.16em] font-medium text-[#E9DEC7] group-hover:text-[#FAF5EA]">
          {RERA_DETAILS.helplineDisplay}
        </span>
        <Phone className="w-4 h-4 text-[#E6C67E] shrink-0" />
      </a>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message TRIIVANTA GOLD on WhatsApp"
        className="inline-flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-[#E6C67E] via-[#F2D99B] to-[#D4AF5A] hover:brightness-105 text-[#190F0B] border border-[#C59F50] shadow-xl transition-all"
      >
        <MessageCircle className="w-4 h-4 text-[#190F0B] shrink-0" />
        <span className="text-[10.5px] uppercase tracking-[0.16em] font-semibold">
          WhatsApp Desk
        </span>
      </a>
    </div>
  );
};
