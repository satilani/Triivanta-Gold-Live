import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AREA_STATEMENT, RERA_DETAILS, TOWNSHIP_VISION } from '../data/rera';
import { TriivantaMonogram } from './TriivantaMonogram';

interface ProjectPhilosophyProps {
  onOpenVipModal: () => void;
}

export const ProjectPhilosophy: React.FC<ProjectPhilosophyProps> = ({
  onOpenVipModal,
}) => {
  const pillars = [
    {
      value: `${AREA_STATEMENT.totalAcres} ACRES`,
      label: 'LOW-DENSITY PHASE 1 ENCLAVE',
    },
    {
      value: `${TOWNSHIP_VISION.grandVisionAcres} ACRES`,
      label: 'INTEGRATED MASTER PLAN VISION',
    },
    {
      value: `${AREA_STATEMENT.totalPlots} PLOTS`,
      label: '36 RES. + 2 SEMI-COMM. (A1/A2)',
    },
  ];

  return (
    <section
      id="philosophy"
      className="relative py-16 sm:py-24 tg-surface-espresso text-[#FAF5EA] border-b border-[#C59F50]/25 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        {/* Outer Gold Architectural Hairline Frame (Direct Echo of Brochure Page 2) */}
        <div className="relative border border-[#C59F50]/45 px-6 sm:px-14 lg:px-20 py-14 sm:py-20 text-center">
          {/* Oversized Subtle Watermark Monogram */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]"
          >
            <TriivantaMonogram className="w-72 h-66 sm:w-96 sm:h-88" variant="watermark" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.28em] font-medium text-[#E9CD88] mb-4">
              The Philosophy of Legacy Land
            </p>
            <h2 className="font-display font-medium text-[28px] sm:text-[36px] lg:text-[42px] text-[#FAF5EA] uppercase tracking-[0.07em] leading-[1.18] text-balance">
              Crafting Landmarks of Lasting Value
            </h2>

            <div className="w-16 h-px bg-[#C59F50] mx-auto my-7" aria-hidden="true" />

            <p className="text-[#EFE7D8] text-[14px] sm:text-[15px] leading-[1.88] font-normal">
              True permanence begins with the earth beneath our feet. Long before brick or stone
              rises, carefully selected, legally clear residential land defines how a family lives,
              grows, and passes stewardship from one generation to the next. At TRIIVANTA GOLD,
              every parcel is conceived as an enduring personal estate shaped around open skies,
              wide avenues, and quiet dignity.
            </p>

            <p className="mt-5 text-[#EFE7D8] text-[14px] sm:text-[15px] leading-[1.88] font-normal">
              Guided by disciplined civil engineering and complete statutory transparency under
              Zila Panchayat Lucknow &amp; U.P. RERA ({RERA_DETAILS.regNumber}), our gated plotted
              enclave pairs bespoke architectural freedom with dependable subterranean infrastructure.
            </p>

            <p className="mt-7 font-editorial italic text-[19px] sm:text-[21px] text-[#E9CD88] tracking-[0.02em]">
              — Leadership Team, KSGSK Infra Projects Private Limited
            </p>

            {/* Quiet Dual Actions */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
              <button
                type="button"
                onClick={onOpenVipModal}
                className="px-6 py-3 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#160D09] bg-gradient-to-r from-[#F0D594] via-[#D8B464] to-[#E9CD88] hover:brightness-105 rounded-sm inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>Request Plot Availability</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#160D09]" />
              </button>
            </div>
          </div>

          {/* Brochure Page 2 Bottom Gold-Ruled Metrics Strip */}
          <div className="relative z-10 mt-14 pt-8 border-t border-[#C59F50]/40 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left max-w-4xl mx-auto">
            {pillars.map((item) => (
              <div key={item.value} className="border-l border-[#C59F50] pl-5">
                <span className="font-sans text-[29px] font-medium text-[#E9CD88] tracking-[0.03em] tabular-nums block">
                  {item.value}
                </span>
                <span className="mt-1 text-[10px] sm:text-[10.5px] uppercase tracking-[0.14em] text-[#EFE7D8]/90 font-medium block">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Brochure Folio Marker */}
        <div className="mt-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.24em] text-[#E9CD88]/85">
          <span>01 — Philosophy</span>
          <span className="hidden sm:inline">TRIIVANTA GOLD · Sultanpur Road</span>
        </div>
      </div>
    </section>
  );
};
