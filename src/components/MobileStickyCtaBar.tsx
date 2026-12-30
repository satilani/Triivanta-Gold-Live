import React, { useEffect, useState } from 'react';
import { CalendarCheck, FileText, MessageCircle } from 'lucide-react';
import { RERA_DETAILS } from '../data/rera';
import { captureAttribution, formatAttributionLine } from '../utils/attribution';

interface MobileStickyCtaBarProps {
  onOpenVipModal: () => void;
  onOpenBrochureModal: () => void;
}

export const MobileStickyCtaBar: React.FC<MobileStickyCtaBarProps> = ({
  onOpenVipModal,
  onOpenBrochureModal,
}) => {
  const [attributionLine, setAttributionLine] = useState('');

  useEffect(() => {
    captureAttribution();
    setAttributionLine(formatAttributionLine());
  }, []);

  const whatsappHref = `${RERA_DETAILS.whatsappBaseUrl}?text=${encodeURIComponent(
    `Hello TRIIVANTA GOLD, I would like details and to book a site visit.${attributionLine}`
  )}`;

  return (
    <div
      role="region"
      aria-label="Quick project actions"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#160D09]/96 backdrop-blur-md border-t border-[#C59F50]/45 shadow-[0_-6px_24px_rgba(20,11,8,0.45)] px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]"
    >
      <div className="max-w-xl mx-auto grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={onOpenBrochureModal}
          className="min-h-[44px] py-2.5 px-2 text-[10px] uppercase tracking-[0.1em] font-semibold text-[#FAF5EA] bg-[#241610] hover:bg-[#311F17] border border-[#C59F50]/50 inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5 text-[#E6C67E] shrink-0" />
          <span>Brochure</span>
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] py-2.5 px-2 text-[10px] uppercase tracking-[0.1em] font-semibold text-[#FAF5EA] bg-[#241610] hover:bg-[#311F17] border border-[#C59F50]/50 inline-flex items-center justify-center gap-1 whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#E6C67E] shrink-0" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onOpenVipModal}
          className="min-h-[44px] py-2.5 px-2 text-[10px] uppercase tracking-[0.1em] font-semibold text-[#190F0B] bg-gradient-to-r from-[#E6C67E] via-[#F2D99B] to-[#D4AF5A] hover:brightness-105 inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
        >
          <CalendarCheck className="w-3.5 h-3.5 text-[#190F0B] shrink-0" />
          <span>Book Visit</span>
        </button>
      </div>
    </div>
  );
};
