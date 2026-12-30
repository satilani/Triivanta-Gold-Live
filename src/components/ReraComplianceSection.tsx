import React from 'react';
import { ShieldCheck, ExternalLink, BookOpen } from 'lucide-react';
import { RERA_DETAILS, AREA_STATEMENT } from '../data/rera';

interface ReraComplianceSectionProps {
  onOpenBrochureModal: () => void;
}

export const ReraComplianceSection: React.FC<ReraComplianceSectionProps> = ({
  onOpenBrochureModal,
}) => {
  const credentials = [
    { label: 'Project Name', value: RERA_DETAILS.projectName },
    { label: 'U.P. RERA Registration No.', value: RERA_DETAILS.regNumber, mono: true },
    { label: 'Promoter Name', value: RERA_DETAILS.promoterName },
    { label: 'Promoter Registered Office', value: RERA_DETAILS.promoterOffice },
    {
      label: 'Total Project Land Area',
      value: `${AREA_STATEMENT.totalLandSqm.toLocaleString()} Sq.Mt. (${AREA_STATEMENT.totalLandHectares} Ha · ${AREA_STATEMENT.totalAcres} Acres)`,
      mono: true,
    },
    {
      label: 'Project Location',
      value: RERA_DETAILS.fullProjectAddress,
    },
    { label: 'Registration Date', value: RERA_DETAILS.registrationDate, mono: true },
    { label: 'Approved From', value: 'Zila Panchayat Lucknow & UPRERA' },
  ];

  const comparisonRows = [
    {
      parameter: 'Title & Layout Verification',
      rera: 'Sanctioned layout & land title audited by Zila Panchayat Lucknow & UP-RERA',
      nonRera: 'Self-certified or unverified local layout without statutory audit',
    },
    {
      parameter: '70% Escrow Fund Safeguard',
      rera: '70% of buyer collections locked in a dedicated project escrow account',
      nonRera: 'No statutory escrow ring-fencing; funds may be diverted elsewhere',
    },
    {
      parameter: 'Standardized Sale Terms',
      rera: 'Registered carpet/plot area schedule under uniform UP-RERA Form C rules',
      nonRera: 'Informal allotment letters with ambiguous plot measurements',
    },
    {
      parameter: 'Infrastructure Accountability',
      rera: 'Binding commitment to deliver 18m/9m roads, STP, U.G.T. & parks on layout',
      nonRera: 'No legally enforceable timeline or civic infrastructure guarantee',
    },
  ];

  return (
    <section
      id="rera-credentials"
      className="py-24 tg-surface-cream text-[#1A120E] border-b border-[#C59F50]/35"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Folio Line */}
        <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.26em] text-[#7A5612] font-medium pb-5 mb-12 border-b border-[#C59F50]/30">
          <span>07 — Statutory Edge</span>
          <span className="font-mono text-[#3B2D25] font-normal tracking-[0.14em]">
            CIN: {RERA_DETAILS.cin}
          </span>
        </div>

        {/* Section Heading */}
        <div className="max-w-3xl mb-14 border-l border-[#C59F50] pl-5 sm:pl-6">
          <p className="text-[10.5px] sm:text-[11px] tracking-[0.26em] uppercase font-medium text-[#7A5612] mb-2.5">
            Regulatory Transparency · U.P. RERA Form C
          </p>
          <h2 className="font-display font-medium text-[28px] sm:text-[34px] lg:text-[38px] text-[#1A120E] leading-[1.16] tracking-[0.05em] uppercase text-balance">
            Built on Clear Title &amp; Statutory Assurance
          </h2>
          <p className="mt-4 text-[#3B2D25] text-[13.5px] sm:text-[14px] leading-[1.82]">
            TRIIVANTA GOLD is officially registered under Section 5 of the Real Estate (Regulation
            and Development) Act with the Uttar Pradesh Real Estate Regulatory Authority. Promoter
            CIN: <span className="font-mono font-semibold text-[#1A120E]">{RERA_DETAILS.cin}</span>.
          </p>
        </div>

        {/* Main Statutory Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Official QR Code Plate (4 cols) */}
          <div className="lg:col-span-4 tg-surface-espresso text-[#FAF5EA] border border-[#C59F50]/50 p-7 pb-[43px] flex flex-col items-center text-center">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#E6C67E] mb-5">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Official U.P. RERA QR</span>
            </div>

            <div className="w-44 h-44 bg-white border border-[#C59F50]/60 p-2 flex items-center justify-center">
              <img
                src={RERA_DETAILS.qrImagePath}
                width={326}
                height={326}
                loading="lazy"
                decoding="async"
                alt={`Official U.P. RERA QR Code for ${RERA_DETAILS.projectName} (${RERA_DETAILS.regNumber})`}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="mt-5 font-mono text-sm font-semibold text-[#F2D99B] tabular-nums tracking-wide">
              {RERA_DETAILS.regNumber}
            </div>

            <p className="mt-2 text-xs text-[#DED0B6] leading-relaxed max-w-[230px]">
              Scan with your camera to verify registration details directly on the U.P. RERA
              portal.
            </p>

            <a
              href={RERA_DETAILS.authorityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6C67E] hover:text-[#F2D99B] transition-colors"
            >
              <span>{RERA_DETAILS.authorityDisplayUrl}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Right: Registration Ledger (8 cols) */}
          <div className="lg:col-span-8 lg:min-h-[363px] flex flex-col justify-between space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
              {credentials.map((item) => (
                <div key={item.label} className="pb-4 border-b border-[#C59F50]/30">
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#5C3F0B] font-semibold mb-1.5">
                    {item.label}
                  </div>
                  <div
                    className={`text-sm font-medium leading-snug ${
                      item.mono ? 'font-mono tabular-nums text-[#1A120E]' : 'text-[#1A120E]'
                    }`}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Brochure Action */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onOpenBrochureModal}
                className="px-5 py-[10px] text-[10.5px] uppercase tracking-[0.16em] font-semibold text-[#190F0B] bg-gradient-to-r from-[#E6C67E] via-[#F2D99B] to-[#D4AF5A] hover:brightness-105 inline-flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#190F0B]" />
                <span>Brochure</span>
              </button>
            </div>
          </div>
        </div>

        {/* Official U.P. RERA Collection Account (Form C Condition 3 / Brochure Page 15) */}
        <div className="mt-10 p-5 sm:p-6 bg-[#FFFDF8] border border-[#C59F50]/55">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#C59F50]/30">
            <span className="text-[10.5px] uppercase tracking-[0.22em] text-[#7A5612] font-semibold">
              Official U.P. RERA Collection Account (Section 4(2)(l)(D))
            </span>
            <span className="text-[10.5px] font-mono font-semibold text-[#1A120E] tabular-nums">
              Project Launch: {RERA_DETAILS.launchDate}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 text-[12.5px] sm:text-[13px] leading-relaxed">
            <div className="space-y-1">
              <div>
                <span className="font-semibold text-[#1A120E]">Account Name:</span>{' '}
                <span className="text-[#3B2D25]">{RERA_DETAILS.collectionAccount.accountName}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>
                  <span className="font-semibold text-[#1A120E]">Account No.:</span>{' '}
                  <span className="font-mono font-semibold text-[#1A120E] tabular-nums">
                    {RERA_DETAILS.collectionAccount.accountNumber}
                  </span>
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-[#C59F50]">
                  |
                </span>
                <span>
                  <span className="font-semibold text-[#1A120E]">IFSC Code:</span>{' '}
                  <span className="font-mono font-semibold text-[#1A120E] tabular-nums">
                    {RERA_DETAILS.collectionAccount.ifscCode}
                  </span>
                </span>
              </div>
            </div>
            <div className="space-y-1 md:pl-8 md:border-l md:border-[#C59F50]/35">
              <div>
                <span className="font-semibold text-[#1A120E]">Bank &amp; Branch:</span>{' '}
                <span className="text-[#3B2D25]">
                  {RERA_DETAILS.collectionAccount.bankAndBranch}
                </span>
              </div>
              <div>
                <span className="font-semibold text-[#1A120E]">Branch Address:</span>{' '}
                <span className="text-[#3B2D25]">
                  {RERA_DETAILS.collectionAccount.branchAddress}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Direct-Promoter Payment Safety Advisory */}
        <div className="mt-6 p-5 sm:p-6 bg-[#190F0B] text-[#FAF5EA] border border-[#C59F50]/55 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 max-w-3xl">
            <ShieldCheck className="w-5 h-5 text-[#E6C67E] shrink-0 mt-0.5" />
            <div>
              <div className="text-[10.5px] uppercase tracking-[0.22em] text-[#E6C67E] font-semibold mb-1">
                Buyer Safety &amp; Direct Payment Advisory
              </div>
              <p className="text-[12.5px] sm:text-[13px] text-[#EFE7D8] leading-relaxed">
                {RERA_DETAILS.promoterName} never requests booking amounts in cash, personal UPI,
                or individual bank accounts. Always verify official allotment terms and RERA
                registration (<span className="font-mono text-[#F2D99B]">{RERA_DETAILS.regNumber}</span>)
                directly with our desk before transferring any funds.
              </p>
            </div>
          </div>
          <a
            href={RERA_DETAILS.helplineHref}
            className="px-5 py-2.5 text-[10.5px] uppercase tracking-[0.16em] font-semibold text-[#190F0B] bg-gradient-to-r from-[#E6C67E] via-[#F2D99B] to-[#D4AF5A] hover:brightness-105 whitespace-nowrap shrink-0 text-center"
          >
            Verify: {RERA_DETAILS.helplineDisplay}
          </a>
        </div>

        {/* Brochure Page 3: Why UP-RERA Matters Comparison Ledger */}
        <div className="mt-16 pt-12 border-t border-[#C59F50]/35">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.26em] font-medium text-[#7A5612] mb-2">
                Why UP-RERA Matters
              </p>
              <h3 className="font-editorial text-[24px] sm:text-[28px] font-medium text-[#1A120E] tracking-[0.01em]">
                Statutory Form C Accountability vs. Non-RERA Plots
              </h3>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#5C3F0B]">
              Section 5 Compliance Standard
            </span>
          </div>

          <div className="border border-[#C59F50]/40 bg-[#FFFDF8] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#190F0B] text-[10px] uppercase tracking-[0.18em] text-[#E6C67E]">
                    <th className="py-3 px-5 font-semibold w-[26%]">Compliance Parameter</th>
                    <th className="py-3 px-5 font-semibold w-[40%]">
                      TRIIVANTA GOLD (UP-RERA Registered)
                    </th>
                    <th className="py-3 px-5 font-semibold w-[34%] text-[#DED0B6]">
                      Unregulated / Non-RERA Plots
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6DAC3] text-[12px] sm:text-[12.5px]">
                  {comparisonRows.map((row) => (
                    <tr key={row.parameter}>
                      <td className="py-4 px-5 font-editorial text-[18px] font-medium text-[#1A120E] align-top">
                        {row.parameter}
                      </td>
                      <td className="py-4 px-5 text-[#1A120E] font-medium leading-relaxed align-top bg-[#FAF6EE]/60">
                        {row.rera}
                      </td>
                      <td className="py-4 px-5 text-[#5C493F] leading-relaxed align-top">
                        {row.nonRera}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
