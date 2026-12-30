import React from 'react';
import { ArrowRight, Download, ShieldCheck } from 'lucide-react';
import { RERA_DETAILS, AREA_STATEMENT, TOWNSHIP_VISION, PROJECT_RENDERS } from '../data/rera';
import { TriivantaMonogram } from './TriivantaMonogram';

interface HeroProps {
  onOpenVipModal: () => void;
  onOpenBrochureModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenVipModal,
  onOpenBrochureModal,
}) => {
  const trustRibbonItems = [
    'UP-RERA & ZILA PANCHAYAT APPROVED',
    `LOW DENSITY ${AREA_STATEMENT.totalPlots} PLOTS`,
    '3 KM OFF NH-731 (SULTANPUR RD)',
    'PLOT & HOME LOAN AVAILABLE',
  ];

  const marqueeItems = [
    'UP-RERA Registered',
    'Zila Panchayat Approved',
    '100 Ft. Grand Entrance',
    '60 Ft. Main Boulevard',
    '38 Exclusive Freehold Plots',
    '30,000 Sq.Ft. Central Park',
    '52.75% Open & Road Area',
    'Plot & Home Loan Available',
    '3 KM off NH-731 Sultanpur Rd',
  ];

  const keyMetrics = [
    {
      value: `${AREA_STATEMENT.totalAcres} Acres`,
      sub: `Low-Density Phase 1 Enclave`,
    },
    {
      value: `${TOWNSHIP_VISION.grandVisionAcres} Acres`,
      sub: 'Integrated Master Plan Vision',
    },
    {
      value: `${AREA_STATEMENT.totalPlots} Plots`,
      sub: '36 Res. + 2 Semi-Comm. (A1/A2)',
    },
    {
      value: `${TOWNSHIP_VISION.entranceWidthFt} Gateway`,
      sub: '18.0m Boulevard · Proposed 24m Rd',
    },
  ];

  return (
    <section id="overview" className="relative flex flex-col bg-[#160D09]">
      {/* Full-Bleed Architectural Cover Frame (Inspired by Brochure Page 1) */}
      <div className="relative min-h-[78vh] lg:min-h-[84vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={PROJECT_RENDERS.mainEntranceSunset}
            srcSet={`${PROJECT_RENDERS.mainEntranceSunsetMobile} 900w, ${PROJECT_RENDERS.mainEntranceSunset} 1600w`}
            sizes="100vw"
            width={1600}
            height={1065}
            alt="Actual sunset render of TRIIVANTA GOLD 100-foot grand entrance with sculpted pillars, TRIIVANTA GOLD totem, paved arrival roundabout, guardhouse, and royal palm trees on Sultanpur Road, Lucknow"
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover object-[center_40%]"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140B07]/96 via-[#190F0B]/58 to-[#140B07]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#140B07]/88 via-[#190F0B]/42 to-transparent" />
        </div>

        {/* Cover Editorial Composition */}
        <div className="relative z-10 w-full max-w-7xl mx-auto pt-[69px] pb-[10px] px-[20px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-8">
              {/* Quiet Crest + Metadata Line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] leading-[1.4] sm:text-[10.5px] tracking-[0.24em] uppercase text-[#F2D99B] font-medium mb-3">
                <TriivantaMonogram className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 mr-1" variant="gold" />
                <span>An Address Built to Endure</span>
                <span aria-hidden="true" className="text-[#C59F50]/60">
                  ·
                </span>
                <span className="text-[#FAF5EA]/95 text-[10px] sm:text-[10.5px] leading-[1.4]">{RERA_DETAILS.shortLocation}</span>
              </div>

              {/* Refined Cormorant Garamond Cover Wordmark & Italic Tagline */}
              <h1 className="font-display font-bold text-[36px] sm:text-[44px] lg:text-[52px] text-[#FAF5EA] tracking-[0.13em] sm:tracking-[0.18em] leading-[1.06] text-balance max-w-3xl">
                TRIIVANTA <span className="text-[#E9CD88]">GOLD</span>
                <span className="mt-2 flex items-center gap-3.5 font-editorial text-[17px] sm:text-[20px] lg:text-[21px] font-normal tracking-[0.04em] text-[#FAF5EA]/95 leading-[1.2]">
                  <span aria-hidden="true" className="hidden sm:inline-block w-8 h-px bg-[#C59F50]" />
                  <span className="italic">Where Luxury Meets Land</span>
                  <span aria-hidden="true" className="hidden sm:inline-block w-8 h-px bg-[#C59F50]" />
                </span>
              </h1>

              <p className="mt-4 text-[#F6EFE2] text-[12px] sm:text-[13.5px] leading-[1.7] max-w-lg font-normal">
                A 45-acre gated township vision on Sultanpur Road, opening Phase 1 with{' '}
                <span className="text-white font-semibold">38 private freehold plots</span>—welcoming
                you through a landmark{' '}
                <span className="text-[#F2D99B] font-medium">100-foot grand entrance</span> into
                wide palm-lined avenues and timeless serenity.
              </p>

              {/* Refined Primary & Secondary Actions */}
              <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5">
                <button
                  type="button"
                  onClick={onOpenVipModal}
                  className="w-full sm:w-auto px-5 py-2.5 text-[10px] uppercase tracking-[0.17em] font-semibold text-[#160D09] bg-gradient-to-r from-[#F0D594] via-[#D8B464] to-[#E9CD88] hover:brightness-105 active:scale-[0.98] rounded-sm transition-all duration-200 inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shadow-lg"
                >
                  <span>Book a Guided Site Visit</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#160D09] shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onOpenBrochureModal}
                  className="w-full sm:w-auto px-4.5 sm:px-5 py-2.5 text-[10px] uppercase tracking-[0.15em] font-medium text-[#FAF5EA] bg-[#190F0B]/55 hover:bg-[#190F0B]/80 backdrop-blur-sm border border-[#C59F50]/65 rounded-sm transition-all duration-200 inline-flex items-center justify-center text-center gap-2 whitespace-normal sm:whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#E9CD88] shrink-0" />
                  <span>Brochure</span>
                </button>
              </div>
            </div>

            {/* Right U.P. RERA Verification Plate (Matching Brochure Cover) */}
            <div className="lg:col-span-4 lg:justify-self-end w-full max-w-[310px]">
              <div className="w-full min-h-[95px] text-[12px] bg-[#FAF6EE] border-2 border-[#D4AF5A] rounded-sm p-[6px] flex items-center gap-2.5 shadow-[0_16px_42px_rgba(0,0,0,0.68)]">
                <div className="w-[76px] h-[76px] bg-white border border-[#C59F50]/80 p-1 shrink-0 flex items-center justify-center shadow-sm">
                  <img
                    src={RERA_DETAILS.qrImagePath}
                    width={326}
                    height={326}
                    decoding="async"
                    alt={`Official U.P. RERA QR Code ${RERA_DETAILS.regNumber}`}
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 uppercase tracking-[0.1em] font-bold text-[#140B07]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#7A5612] shrink-0" />
                    <span className="text-[10px] whitespace-nowrap">UP-RERA Reg. No.</span>
                  </div>
                  <div className="mt-0.5 font-mono text-[10.5px] sm:text-[11px] font-bold text-[#140B07] tabular-nums whitespace-nowrap leading-snug">
                    {RERA_DETAILS.regNumber}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <a
                      href={RERA_DETAILS.authorityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-[#2C201A] hover:text-[#140B07] font-semibold underline underline-offset-4"
                    >
                      {RERA_DETAILS.authorityDisplayUrl}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Signature Brochure Cover Ivory Trust Ribbon */}
          <div className="mt-10 lg:mt-12 bg-[#FAF5EA] border border-[#C59F50] rounded-[2px] px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.55)]">
            <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-4 gap-y-2 text-[10px] leading-[18px] uppercase tracking-[0.16em] font-bold text-[#140B07]">
              {trustRibbonItems.map((item, idx) => (
                <React.Fragment key={item}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="hidden md:inline-block text-[#B69148]">
                      |
                    </span>
                  )}
                  <span className="whitespace-nowrap">{item}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
          <p className="mt-3 text-center text-[11px] uppercase tracking-[0.24em] text-[#FAF5EA] font-semibold drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
            A Project by {RERA_DETAILS.promoterName}
          </p>
        </div>
      </div>

      {/* Warm Parchment Architectural Key Metrics Ribbon */}
      <div className="w-full tg-surface-cream border-b border-[#D9C8A6]">
        <div className="font-sans max-w-7xl mx-auto px-6 py-7 grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8 lg:divide-x lg:divide-[#C59F50]/35">
          {keyMetrics.map((item, idx) => (
            <div key={item.value} className={`flex flex-col ${idx > 0 ? 'lg:pl-8' : ''}`}>
              <span
                className={`font-sans ${
                  idx === 3 ? 'text-[23px]' : 'text-[25px]'
                } leading-[40px] font-medium text-[#1A120E] tabular-nums tracking-[0.02em]`}
              >
                {item.value}
              </span>
              <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] text-[#3B2D25] mt-1 font-medium">
                {item.sub}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Seamless Editorial Trust Marquee Strip */}
      <div
        aria-label="Key township highlights"
        className="w-full tg-surface-espresso border-b border-[#C59F50]/35 py-3 overflow-hidden tg-marquee-wrap"
      >
        <div className="tg-marquee-track items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 ? 'true' : undefined}
              className="flex items-center shrink-0"
            >
              {marqueeItems.map((label) => (
                <span
                  key={`${dup}-${label}`}
                  className="inline-flex items-center gap-6 px-6 text-[10.5px] uppercase tracking-[0.2em] font-medium text-[#EFE7D8] whitespace-nowrap"
                >
                  <span>{label}</span>
                  <span
                    aria-hidden="true"
                    className="w-1 h-1 rotate-45 bg-[#C59F50] shrink-0"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
