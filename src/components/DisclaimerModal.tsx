import React, { useEffect, useRef } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { RERA_DETAILS } from '../data/rera';

interface DisclaimerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DisclaimerModal: React.FC<DisclaimerModalProps> = ({ isOpen, onClose }) => {
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#140B08]/78 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[86vh] bg-[#FAF6EE] border border-[#C59F50]/60 overflow-hidden shadow-2xl flex flex-col">
        <div className="px-5 py-4 border-b border-[#C59F50]/45 tg-surface-espresso text-[#FAF5EA] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 border border-[#C59F50]/50 bg-[#1F140F] flex items-center justify-center text-[#E6C67E] shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] tracking-[0.18em] uppercase text-[#E6C67E] font-semibold">
                Legal &amp; Buyer Protection
              </div>
              <h3
                id="disclaimer-modal-title"
                className="text-[18px] sm:text-[20px] font-display font-medium tracking-[0.06em] uppercase text-[#FAF5EA] truncate"
              >
                Privacy Policy &amp; Statutory Disclaimer
              </h3>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#DED0B6] hover:text-[#FAF5EA] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close legal disclaimer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto space-y-5 text-[13px] text-[#3B2D25] leading-[1.8]">
          <div>
            <h4 className="font-editorial text-[20px] font-medium text-[#1A120E] mb-1.5">
              1. U.P. RERA Registration &amp; Official Specifications
            </h4>
            <p>
              <strong>{RERA_DETAILS.projectName}</strong> is developed by{' '}
              <strong>{RERA_DETAILS.promoterName}</strong> (CIN:{' '}
              <span className="font-mono text-[#1A120E]">{RERA_DETAILS.cin}</span>) and registered
              with the {RERA_DETAILS.authorityName} under Registration No.{' '}
              <span className="font-mono font-semibold text-[#1A120E]">
                {RERA_DETAILS.regNumber}
              </span>
              . Buyers are encouraged to independently verify Form C registration records at{' '}
              <a
                href={RERA_DETAILS.authorityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7A5612] underline underline-offset-2"
              >
                {RERA_DETAILS.authorityDisplayUrl}
              </a>
              .
            </p>
          </div>

          <div>
            <h4 className="font-editorial text-[20px] font-medium text-[#1A120E] mb-1.5">
              2. Artistic Impressions &amp; Approximate Distances
            </h4>
            <p>
              Visual renders, landscaping illustrations, and streetscape imagery are artistic
              impressions intended for conceptual representation only. Final plot boundaries, road
              widths, civic works, and amenities strictly follow the sanctioned layout approved by
              Zila Panchayat Lucknow and U.P. RERA. Drive times shown in the location matrix are
              approximate under standard traffic conditions.
            </p>
          </div>

          <div>
            <h4 className="font-editorial text-[20px] font-medium text-[#1A120E] mb-1.5">
              3. Direct Payment Advisory
            </h4>
            <p>
              Never hand over cash or transfer booking funds to personal bank accounts or
              unverified UPI IDs. Always verify official allotment paperwork and account details
              directly with {RERA_DETAILS.promoterName} on{' '}
              <a
                href={RERA_DETAILS.helplineHref}
                className="font-mono font-semibold text-[#1A120E] hover:text-[#7A5612]"
              >
                {RERA_DETAILS.helplineDisplay}
              </a>{' '}
              or{' '}
              <a
                href={`mailto:${RERA_DETAILS.email}`}
                className="font-mono font-semibold text-[#1A120E] hover:text-[#7A5612]"
              >
                {RERA_DETAILS.email}
              </a>{' '}
              prior to any transaction.
            </p>
          </div>

          <div>
            <h4 className="font-editorial text-[20px] font-medium text-[#1A120E] mb-1.5">
              4. Inquiry Privacy Notice
            </h4>
            <p>
              Contact details submitted through the site visit request form (name, phone/WhatsApp
              number, preferred plot size, and optional visit date) are used solely to schedule
              your consultation and share official project documentation. We do not sell personal
              contact information to third-party brokers. To request deletion or correction of your
              details, email{' '}
              <a
                href={`mailto:${RERA_DETAILS.email}`}
                className="font-mono font-semibold text-[#1A120E] hover:text-[#7A5612]"
              >
                {RERA_DETAILS.email}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F3EBDE] border-t border-[#C59F50]/35 flex items-center justify-between gap-4 text-[11.5px] text-[#3B2D25]">
          <span className="truncate">
            © {new Date().getFullYear()} {RERA_DETAILS.promoterName}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 text-[10.5px] uppercase tracking-[0.16em] font-semibold text-[#FAF5EA] bg-[#190F0B] hover:bg-[#2B1B14] border border-[#C59F50]/50 cursor-pointer whitespace-nowrap"
          >
            Close Notice
          </button>
        </div>
      </div>
    </div>
  );
};
