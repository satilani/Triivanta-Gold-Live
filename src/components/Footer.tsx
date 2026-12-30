import React from 'react';
import {
  Mail,
  Phone,
  Globe,
  Building2,
  MapPin,
  ShieldCheck,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { RERA_DETAILS } from '../data/rera';
import { TriivantaMonogram } from './TriivantaMonogram';

interface FooterProps {
  onOpenVipModal: () => void;
  onOpenDisclaimer: () => void;
  onOpenBrochureModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenVipModal,
  onOpenDisclaimer,
  onOpenBrochureModal,
}) => {
  return (
    <footer className="relative overflow-hidden tg-surface-espresso text-[#DED0B6] text-xs pb-24 lg:pb-0">
      {/* Subtle Oversized Watermark Monogram (Brochure Back Cover Feel) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-12 -top-10 opacity-[0.07]"
      >
        <TriivantaMonogram variant="watermark" className="w-[360px] h-[332px] sm:w-[460px] sm:h-[424px]" />
      </div>

      {/* Main Footer Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Col (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <a
            href="#overview"
            className="inline-flex items-center gap-3 group"
          >
            <TriivantaMonogram variant="gold" className="w-10 h-10 shrink-0" />
            <div>
              <span className="font-display font-medium tracking-[0.2em] text-[22px] text-[#FAF5EA] block leading-none">
                TRIIVANTA <span className="text-[#E6C67E]">GOLD</span>
              </span>
              <span className="font-editorial italic text-[15px] tracking-[0.04em] text-[#E6C67E] mt-1 block">
                Where Luxury Meets Land
              </span>
            </div>
          </a>
          <p className="text-xs leading-relaxed text-[#DED0B6]">
            A 45-acre gated township vision launching Phase 1 with 38 U.P. RERA registered plots
            across 19,689 Sq.Mt. (4.87 Acres) on Sultanpur Road, Gosainganj, Lucknow.
          </p>
          <p className="text-[11px] font-mono text-[#E6C67E] tracking-wide">
            CIN: {RERA_DETAILS.cin}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={onOpenVipModal}
              className="min-h-[44px] py-2 -my-2 inline-flex items-center text-[11px] uppercase tracking-[0.18em] font-semibold text-[#E6C67E] hover:text-[#F2D99B] underline underline-offset-4 cursor-pointer"
            >
              Schedule Site Visit →
            </button>
          </div>
        </div>

        {/* Navigation Col (2 cols) */}
        <div className="lg:col-span-2">
          <h3 className="text-[#E6C67E] font-semibold uppercase tracking-[0.2em] text-[10px] mb-4">
            Explore
          </h3>
          <ul className="space-y-2.5 text-[#EFE7D8]">
            <li>
              <a href="#philosophy" className="hover:text-[#E6C67E] transition-colors">
                Project Vision
              </a>
            </li>
            <li>
              <a href="#masterplan" className="hover:text-[#E6C67E] transition-colors">
                Master Plan &amp; Area
              </a>
            </li>
            <li>
              <a href="#collections" className="hover:text-[#E6C67E] transition-colors">
                38-Plot Phase 1 Ledger
              </a>
            </li>
            <li>
              <a href="#amenities" className="hover:text-[#E6C67E] transition-colors">
                Parks &amp; Infrastructure
              </a>
            </li>
            <li>
              <a href="#connectivity" className="hover:text-[#E6C67E] transition-colors">
                Sultanpur Road Location
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-[#E6C67E] transition-colors">
                Investor Due-Diligence FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Promoter & Site Address Col (3 cols) */}
        <div className="lg:col-span-3">
          <h3 className="text-[#E6C67E] font-semibold uppercase tracking-[0.2em] text-[10px] mb-4">
            Promoter &amp; Investor Desk
          </h3>
          <ul className="space-y-3 text-[#EFE7D8]">
            <li className="flex items-start gap-2.5">
              <Building2 className="w-4 h-4 text-[#E6C67E] shrink-0 mt-0.5" />
              <div>
                <div className="text-[#FAF5EA] font-semibold">{RERA_DETAILS.promoterName}</div>
                <div className="mt-0.5 text-[#DED0B6]">HQ: {RERA_DETAILS.promoterOffice}</div>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#E6C67E] shrink-0 mt-0.5" />
              <span className="text-[#DED0B6]">Site: {RERA_DETAILS.fullProjectAddress}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#E6C67E] shrink-0" />
              <a
                href={RERA_DETAILS.helplineHref}
                className="font-mono text-[#FAF5EA] hover:text-[#E6C67E] transition-colors tabular-nums"
              >
                {RERA_DETAILS.helplineDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#E6C67E] shrink-0" />
              <a
                href={`mailto:${RERA_DETAILS.email}`}
                className="font-mono text-[#FAF5EA] hover:text-[#E6C67E] transition-colors"
              >
                {RERA_DETAILS.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-[#E6C67E] shrink-0" />
              <a
                href={RERA_DETAILS.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[#FAF5EA] hover:text-[#E6C67E] transition-colors"
              >
                {RERA_DETAILS.websiteDisplay}
              </a>
            </li>
          </ul>
        </div>

        {/* Statutory RERA Compliance Col (4 cols) */}
        <div className="lg:col-span-4">
          <h3 className="text-[#E6C67E] font-semibold uppercase tracking-[0.2em] text-[10px] mb-4 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#E6C67E]" />
            <span>U.P. RERA Disclosures</span>
          </h3>
          <div className="p-4 bg-[#120A07]/75 border border-[#C59F50]/40 flex items-start gap-4">
            <div className="w-20 h-20 bg-white border border-[#C59F50]/60 p-1 shrink-0">
              <img
                src={RERA_DETAILS.qrImagePath}
                width={326}
                height={326}
                loading="lazy"
                decoding="async"
                alt={`Official U.P. RERA QR Code ${RERA_DETAILS.regNumber}`}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-1.5 min-w-0 text-[11px] leading-relaxed">
              <div className="font-mono text-xs font-semibold text-[#F2D99B] tabular-nums break-all">
                {RERA_DETAILS.regNumber}
              </div>
              <div>
                Registered:{' '}
                <span className="text-[#FAF5EA] font-mono font-medium">
                  {RERA_DETAILS.registrationDate}
                </span>
              </div>
              <div>
                Approved From:{' '}
                <span className="text-[#FAF5EA] font-medium">Zila Panchayat Lucknow &amp; UPRERA</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-[10.5px]">
                <a
                  href={RERA_DETAILS.authorityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] py-2 -my-2 text-[#E6C67E] hover:text-[#F2D99B] inline-flex items-center gap-1 font-semibold"
                >
                  <span>{RERA_DETAILS.authorityDisplayUrl}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenBrochureModal}
            className="mt-3 w-full min-h-[44px] py-2.5 px-4 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#190F0B] bg-gradient-to-r from-[#E6C67E] via-[#F2D99B] to-[#D4AF5A] hover:brightness-105 inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#190F0B]" />
            <span>Download Brochure</span>
          </button>

          <p className="mt-3 text-[11px] text-[#C8B99D] leading-relaxed">
            Architectural visuals are artistic impressions. Development, plot dimensions, and civic
            works strictly adhere to U.P. RERA Form C and official project specifications.
          </p>
        </div>
      </div>

      {/* Form C Condition 3 Collection Account Strip (Brochure Back Cover) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-6">
        <div className="border border-[#C59F50]/45 bg-[#120A07]/70 px-5 py-3.5 text-[11px] leading-relaxed text-[#EFE7D8] space-y-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <span>
              <strong className="text-[#E6C67E] uppercase tracking-[0.1em] text-[10px]">
                Account Details:
              </strong>{' '}
              Name of the Account:{' '}
              <strong className="text-[#FAF5EA]">
                {RERA_DETAILS.collectionAccount.accountName}
              </strong>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#C59F50]/60">
              |
            </span>
            <span className="font-mono tabular-nums">
              Account No.:{' '}
              <strong className="text-[#FAF5EA]">
                {RERA_DETAILS.collectionAccount.accountNumber}
              </strong>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#C59F50]/60">
              |
            </span>
            <span className="font-mono tabular-nums">
              IFSC Code:{' '}
              <strong className="text-[#FAF5EA]">{RERA_DETAILS.collectionAccount.ifscCode}</strong>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <span>
              Bank &amp; Branch:{' '}
              <strong className="text-[#FAF5EA]">
                {RERA_DETAILS.collectionAccount.bankAndBranch}
              </strong>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#C59F50]/60">
              |
            </span>
            <span>Branch Address: {RERA_DETAILS.collectionAccount.branchAddress}</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#C59F50]/60">
              |
            </span>
            <span className="font-mono tabular-nums">
              Launch: <strong className="text-[#E6C67E]">{RERA_DETAILS.launchDate}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Brochure Back-Cover Ivory / Gold Statutory Bar */}
      <div className="relative z-10 bg-[#FAF6EE] border-t border-[#C59F50]/60 text-[#3B2D25] py-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()}{' '}
            <strong className="text-[#1A120E]">{RERA_DETAILS.promoterName}</strong> · TRIIVANTA
            GOLD. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
            <button
              type="button"
              onClick={onOpenBrochureModal}
              className="min-h-[44px] py-2 -my-1 inline-flex items-center hover:text-[#7A5612] font-medium transition-colors cursor-pointer"
            >
              Brochure
            </button>
            <a
              href={RERA_DETAILS.authorityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] py-2 -my-1 inline-flex items-center hover:text-[#7A5612] font-medium transition-colors"
            >
              U.P. RERA Portal
            </a>
            <button
              type="button"
              onClick={onOpenDisclaimer}
              className="min-h-[44px] py-2 -my-1 inline-flex items-center hover:text-[#7A5612] font-medium transition-colors cursor-pointer"
            >
              Privacy &amp; Disclaimer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
