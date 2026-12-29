import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { INVESTOR_FAQS } from '../data/faq';
import { RERA_DETAILS } from '../data/rera';

interface InvestorFaqSectionProps {
  onOpenVipModal: () => void;
  onOpenBrochureModal: () => void;
}

export const InvestorFaqSection: React.FC<InvestorFaqSectionProps> = ({
  onOpenVipModal,
  onOpenBrochureModal,
}) => {
  return (
    <section
      id="faq"
      className="py-24 tg-surface-linen border-b border-[#C59F50]/35"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Folio Line */}
        <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.26em] text-[#7A5612] font-medium pb-5 mb-12 border-b border-[#C59F50]/30">
          <span>08 — Due Diligence FAQ</span>
          <span className="font-mono text-[#3B2D25] font-normal tracking-[0.16em]">
            Verified Project Facts
          </span>
        </div>

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-7 border-l border-[#C59F50] pl-5 sm:pl-6">
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] font-medium text-[#7A5612] mb-2.5">
              Due Diligence · Verified Project Facts
            </p>
            <h2 className="font-display font-medium text-[26px] sm:text-[32px] lg:text-[35px] text-[#1A120E] leading-[1.18] tracking-[0.05em] uppercase text-balance">
              Investor & Buyer Due-Diligence FAQ.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[13.5px] text-[#3B2D25] leading-[1.82]">
              Direct, factual answers covering U.P. RERA registration ({RERA_DETAILS.regNumber}),
              Sultanpur Road &amp; Purvanchal Expressway connectivity, plot sizes, site visits, and
              planned civic infrastructure.
            </p>
          </div>
        </div>

        {/* Crawlable Semantic Q&A Grid — All Answers Always Rendered in DOM */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {INVESTOR_FAQS.map((item, idx) => (
            <article
              key={item.id}
              id={item.id}
              className="bg-[#FFFDF8] border border-[#C59F50]/35 border-l-2 border-l-[#C59F50] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.2em] mb-2.5">
                  <span className="font-mono font-semibold text-[#7A5612] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[#5C3F0B] font-medium">{item.category}</span>
                </div>
                <h3 className="font-editorial text-[22px] sm:text-[24px] font-medium text-[#1A120E] leading-snug tracking-[0.01em]">
                  {item.question}
                </h3>
                <p className="mt-3 text-[13px] sm:text-[13.5px] text-[#3B2D25] leading-[1.8]">
                  {item.answer}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Action Strip */}
        <div className="mt-12 pt-8 border-t border-[#C59F50]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[12px] sm:text-[13px] text-[#3B2D25]">
            Ready to walk the site and review plot-wise availability? Connect directly with{' '}
            <strong className="text-[#1A120E]">{RERA_DETAILS.promoterName}</strong> at{' '}
            <a
              href={RERA_DETAILS.helplineHref}
              className="font-mono font-semibold text-[#1A120E] hover:text-[#7A5612] tabular-nums"
            >
              {RERA_DETAILS.helplineDisplay}
            </a>
            .
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBrochureModal}
              className="px-5 py-3 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#1A120E] bg-[#FFFDF8] border border-[#C59F50]/60 hover:border-[#7A5612] inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#7A5612]" />
              <span>Project Dossier</span>
            </button>
            <button
              type="button"
              onClick={onOpenVipModal}
              className="px-5 py-3 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#FAF5EA] bg-[#190F0B] hover:bg-[#2B1B14] border border-[#C59F50]/50 inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Book a Guided Site Visit</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#E6C67E]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
