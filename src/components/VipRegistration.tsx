import React, { useState, useEffect } from 'react';
import { Shield, Download, ArrowRight, UserCheck, FileText, MessageCircle } from 'lucide-react';
import { VipPassDetails, VipRegistrationData } from '../types';
import { RERA_DETAILS } from '../data/rera';

import { BrochureLead } from './BrochureModal';
import { formatAttributionLine } from '../utils/attribution';
import { formatIndianPhone, normalizeIndianPhone } from '../utils/validation';
import { submitLeadToEndpoint } from '../utils/leadCapture';

interface VipRegistrationProps {
  preselectedPlot?: string;
  onOpenBrochureModal: () => void;
  onLeadCaptured?: (lead: BrochureLead) => void;
}

export const VipRegistration: React.FC<VipRegistrationProps> = ({
  preselectedPlot,
  onOpenBrochureModal,
  onLeadCaptured,
}) => {
  const [formData, setFormData] = useState<VipRegistrationData>({
    fullName: '',
    phone: '',
    preferredConfiguration: 'villa-plots',
    notes: preselectedPlot || '',
  });
  const [visitDate, setVisitDate] = useState<string>('');

  useEffect(() => {
    if (preselectedPlot) {
      setFormData((prev) => ({
        ...prev,
        notes: preselectedPlot,
      }));
    }
  }, [preselectedPlot]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passDetails, setPassDetails] = useState<VipPassDetails | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<'name' | 'phone' | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setErrorField(null);

    const trimmedName = formData.fullName.trim();
    const normalizedPhone = normalizeIndianPhone(formData.phone);

    if (trimmedName.length < 2) {
      setErrorField('name');
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!normalizedPhone) {
      setErrorField('phone');
      setErrorMsg('Please enter a valid 10-digit Indian mobile or WhatsApp number.');
      return;
    }

    const formattedPhone = formatIndianPhone(normalizedPhone);
    setIsSubmitting(true);

    setTimeout(() => {
      const generatedId = `TG-VIP-${Math.floor(1000 + Math.random() * 9000)}`;
      const configLabels: Record<VipRegistrationData['preferredConfiguration'], string> = {
        'villa-plots': 'Classic & Executive (1,181 – 1,980 Sq.Ft.)',
        'bespoke-villas': 'Premium & Grand (2,012 – 2,600 Sq.Ft.)',
        'sky-residences': 'Elite Boulevard (3,200 – 3,264 Sq.Ft.)',
        commercial: 'Signature Estate (3,861 – 4,589 Sq.Ft.)',
      };

      const newPass: VipPassDetails = {
        tokenId: generatedId,
        fullName: trimmedName,
        phone: formattedPhone,
        configuration: formData.notes?.trim()
          ? formData.notes.trim()
          : configLabels[formData.preferredConfiguration],
        timestamp: new Date().toLocaleDateString('en-IN', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        priorityTier: 'Founding Member - Tier 1',
      };

      setPassDetails(newPass);
      onLeadCaptured?.({
        fullName: newPass.fullName,
        phone: newPass.phone,
        plotInterest: newPass.configuration,
        capturedAt: new Date().toISOString(),
      });
      submitLeadToEndpoint({
        source: 'vip-registration',
        tokenId: newPass.tokenId,
        fullName: newPass.fullName,
        phone: newPass.phone,
        plotInterest: newPass.configuration,
        preferredVisitDate: visitDate || undefined,
        notes: formData.notes?.trim() || undefined,
      });
      setIsSubmitting(false);
    }, 300);
  };

  return (
    <section
      id="vip-register"
      className="py-24 tg-surface-cream border-b border-[#C59F50]/35"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Folio Line */}
        <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.26em] text-[#7A5612] font-medium pb-5 mb-12 border-b border-[#C59F50]/30">
          <span>09 — Private Site Experience</span>
          <span className="font-mono text-[#3B2D25] font-normal tracking-[0.16em]">
            38 Exclusive Plots
          </span>
        </div>

        {/* Brochure Page 19 Editorial Quote */}
        <blockquote className="mb-14 pb-10 border-b border-[#C59F50]/30 max-w-3xl">
          <p className="font-editorial italic text-[24px] sm:text-[31px] text-[#1A120E] leading-[1.35]">
            “True luxury is measured not only in stone and boulevard, but in clarity of title and
            permanence of address.”
          </p>
        </blockquote>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 gap-x-12 lg:gap-x-16 items-start">
          {/* Left Column: Editorial Invitation Context (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="border-l border-[#C59F50] pl-5 sm:pl-6">
                <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] font-medium text-[#7A5612] mb-2.5">
                  Private Consultation · 38 Exclusive Plots
                </p>
                <h2 className="font-display font-medium text-[26px] sm:text-[32px] text-[#1A120E] leading-[1.18] tracking-[0.05em] uppercase text-balance">
                  Book a Guided Site Visit
                </h2>
              </div>
              <p className="mt-5 text-[#3B2D25] text-[13.5px] leading-[1.82]">
                With just 38 residential plots registered under U.P. RERA (
                <span className="font-mono font-semibold text-[#1A120E]">
                  {RERA_DETAILS.regNumber}
                </span>
                ), registering directly with the promoter desk unlocks first preference on 60 Ft.
                boulevard and central-park-facing plots.
              </p>

              {/* Editorial Steps */}
              <div className="mt-8 divide-y divide-[#C59F50]/30 border-t border-b border-[#C59F50]/30">
                {[
                  {
                    index: '01',
                    title: 'Choice Across All 38 Phase 1 Plots',
                    desc: 'Classic, Executive, Premium, Grand, Elite & Signature plots from 1,181 to 4,589 Sq.Ft.',
                  },
                  {
                    index: '02',
                    title: '60 Ft. Boulevard & Central Park Frontage',
                    desc: 'Prioritize East, West, or North-facing plots along the 60 Ft. avenue or 30,000 Sq.Ft. park.',
                  },
                  {
                    index: '03',
                    title: 'Guided On-Site Walkthrough',
                    desc: 'Private visit along Sultanpur Road at Vill. - Nizampur, Gosainganj, Lucknow.',
                  },
                ].map((item) => (
                  <div key={item.index} className="py-4 flex items-start gap-4">
                    <span className="font-mono text-[11px] font-semibold text-[#7A5612] pt-1 tabular-nums">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="font-editorial text-[20px] font-medium text-[#1A120E] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[12.5px] sm:text-[13px] text-[#3B2D25] mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Frictionless 3-Field Enquiry Form or Confirmation Pass (7 cols) */}
          <div className="lg:col-span-7">
            {passDetails ? (
              <div className="border border-[#C59F50] bg-[#FFFDF8] p-7 sm:p-9 text-left">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C59F50]/35 pb-5 mb-6">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#7A5612] font-semibold block">
                      Priority Visit Confirmation
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#1A120E] tracking-[0.06em] mt-1">
                      TRIIVANTA GOLD
                    </h3>
                    <span className="text-[11px] font-mono text-[#3B2D25] block mt-1">
                      U.P. RERA: {RERA_DETAILS.regNumber} · {RERA_DETAILS.authorityDisplayUrl}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-[10px] text-[#5C3F0B] uppercase tracking-widest block">
                        Reference ID
                      </span>
                      <span className="font-mono text-base font-semibold text-[#1A120E] tabular-nums">
                        {passDetails.tokenId}
                      </span>
                    </div>
                    <div className="w-16 h-16 bg-white border border-[#C59F50]/50 p-1 shrink-0">
                      <img
                        src={RERA_DETAILS.qrImagePath}
                        width={326}
                        height={326}
                        loading="lazy"
                        decoding="async"
                        alt={`U.P. RERA QR Code ${RERA_DETAILS.regNumber}`}
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-6 p-4 bg-[#FAF6EE] border border-[#C59F50]/30 space-y-1.5">
                  <div className="flex items-center gap-2 text-[#1A120E] text-xs font-semibold">
                    <UserCheck className="w-4 h-4 text-[#7A5612]" />
                    <span>Site Visit Request Confirmed</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#3B2D25]">
                    Thank you, <strong className="text-[#1A120E]">{passDetails.fullName}</strong>.
                    Our allotment desk at {RERA_DETAILS.promoterName} will reach out on{' '}
                    <span className="font-mono text-[#1A120E]">{passDetails.phone}</span> to confirm
                    your private guided site visit and walk you through available plots in person.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs mb-6">
                  <div className="p-3.5 bg-[#FAF6EE] border border-[#C59F50]/30">
                    <span className="text-[#5C3F0B] block text-[10px] uppercase tracking-wider">
                      Priority Status
                    </span>
                    <span className="text-[#7A5612] font-semibold text-sm mt-0.5 block">
                      {passDetails.priorityTier}
                    </span>
                  </div>
                  <div className="p-3.5 bg-[#FAF6EE] border border-[#C59F50]/30">
                    <span className="text-[#5C3F0B] block text-[10px] uppercase tracking-wider">
                      Preferred Plot Size
                    </span>
                    <span className="text-[#1A120E] font-semibold text-sm mt-0.5 block">
                      {passDetails.configuration}
                    </span>
                  </div>
                  <div className="p-3.5 bg-[#FAF6EE] border border-[#C59F50]/30">
                    <span className="text-[#5C3F0B] block text-[10px] uppercase tracking-wider">
                      Phone / WhatsApp
                    </span>
                    <span className="text-[#1A120E] font-mono text-xs tabular-nums mt-0.5 block">
                      {passDetails.phone}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#C59F50]/30 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`${RERA_DETAILS.whatsappBaseUrl}?text=${encodeURIComponent(
                        `Hello TRIIVANTA GOLD, I just booked a site visit.\nRef: ${passDetails.tokenId}\nName: ${passDetails.fullName}\nPhone: ${passDetails.phone}\nPlot Preference: ${passDetails.configuration}${
                          visitDate ? `\nPreferred Date: ${visitDate}` : ''
                        }${formatAttributionLine()}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-4 py-2.5 text-xs font-semibold text-[#190F0B] bg-gradient-to-r from-[#E6C67E] via-[#F2D99B] to-[#D4AF5A] hover:brightness-105 inline-flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#190F0B]" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={onOpenBrochureModal}
                      className="min-h-[44px] px-4 py-2.5 text-xs font-semibold text-[#FAF5EA] bg-[#190F0B] hover:bg-[#2B1B14] border border-[#C59F50]/50 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-[#E6C67E]" />
                      <span>Download Brochure</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPassDetails(null)}
                    className="text-xs text-[#3B2D25] hover:text-[#1A120E] underline cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <div className="border border-[#C59F50]/45 bg-[#FFFDF8] p-7 sm:p-9">
                <div className="mb-7 pb-5 border-b border-[#C59F50]/30 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-[25px] sm:text-[27px] font-medium text-[#1A120E] tracking-[0.01em]">
                      Book A Guided Site Visit
                    </h3>
                    <p className="text-[12px] sm:text-[13px] text-[#3B2D25] mt-1">
                      3 quick details to schedule your private guided site visit and receive direct
                      promoter allotment details on ground.
                    </p>
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-[#7A5612] tabular-nums">
                    {RERA_DETAILS.regNumber}
                  </span>
                </div>

                {errorMsg && (
                  <div
                    id="vip-form-error"
                    role="alert"
                    className="mb-5 p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs"
                  >
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="lead-full-name"
                        className="block text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1A120E] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="lead-full-name"
                        type="text"
                        required
                        autoComplete="name"
                        aria-invalid={errorField === 'name'}
                        aria-describedby={errorField === 'name' ? 'vip-form-error' : undefined}
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errorField === 'name') {
                            setErrorField(null);
                            setErrorMsg(null);
                          }
                        }}
                        placeholder="e.g. Rajesh Verma"
                        className="w-full min-h-[44px] px-3.5 py-3 bg-[#FAF6EE] border border-[#C59F50]/45 text-[#1A120E] placeholder-[#6B5A4E] text-sm focus:border-[#7A5612] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1A120E] mb-2"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        aria-invalid={errorField === 'phone'}
                        aria-describedby={errorField === 'phone' ? 'vip-form-error' : undefined}
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errorField === 'phone') {
                            setErrorField(null);
                            setErrorMsg(null);
                          }
                        }}
                        placeholder="+91 98765 43210"
                        className="w-full min-h-[44px] px-3.5 py-3 bg-[#FAF6EE] border border-[#C59F50]/45 text-[#1A120E] placeholder-[#6B5A4E] text-sm focus:border-[#7A5612] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="lead-plot-size"
                        className="block text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1A120E] mb-2"
                      >
                        Preferred Plot Size *
                      </label>
                      <select
                        id="lead-plot-size"
                        value={formData.preferredConfiguration}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            preferredConfiguration: e.target.value as VipRegistrationData['preferredConfiguration'],
                          })
                        }
                        className="w-full px-3.5 py-3 bg-[#FAF6EE] border border-[#C59F50]/45 text-[#1A120E] text-sm focus:border-[#7A5612] focus:bg-white focus:outline-none transition-colors"
                      >
                        <option value="villa-plots">
                          Classic &amp; Executive (1,181 – 1,980 Sq.Ft.)
                        </option>
                        <option value="bespoke-villas">
                          Premium &amp; Grand (2,012 – 2,600 Sq.Ft.)
                        </option>
                        <option value="sky-residences">
                          Elite Boulevard (3,200 – 3,264 Sq.Ft.)
                        </option>
                        <option value="commercial">
                          Signature Estate (3,861 – 4,589 Sq.Ft.)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-visit-date"
                        className="block text-[11px] uppercase tracking-[0.16em] font-semibold text-[#1A120E] mb-2"
                      >
                        Preferred Visit Date (Optional)
                      </label>
                      <input
                        id="lead-visit-date"
                        type="date"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full px-3.5 py-3 bg-[#FAF6EE] border border-[#C59F50]/45 text-[#1A120E] text-sm focus:border-[#7A5612] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  {formData.notes && (
                    <p className="text-xs text-[#1A120E] bg-[#FAF6EE] border border-[#C59F50]/35 px-3 py-2 flex items-center justify-between gap-2">
                      <span>
                        Selected Plot: <strong className="font-mono">{formData.notes}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, notes: '' })}
                        className="text-[11px] text-[#5C3F0B] hover:text-[#1A120E] underline cursor-pointer"
                      >
                        Clear
                      </button>
                    </p>
                  )}

                  <div className="pt-2 space-y-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-6 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#190F0B] bg-gradient-to-r from-[#E6C67E] via-[#F2D99B] to-[#D4AF5A] hover:brightness-105 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Confirming Request...</span>
                      ) : (
                        <>
                          <span>Book a Guided Site Visit</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#190F0B]" />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={onOpenBrochureModal}
                      className="w-full py-3 px-6 text-[10.5px] uppercase tracking-[0.16em] font-semibold text-[#FAF5EA] bg-[#190F0B] hover:bg-[#2B1B14] border border-[#C59F50]/50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#E6C67E]" />
                      <span>Download Brochure</span>
                    </button>

                    <p className="text-[11px] text-[#3B2D25] text-center pt-1">
                      Direct promoter desk · Zero brokerage · U.P. RERA {RERA_DETAILS.regNumber} ·{' '}
                      <a
                        href={RERA_DETAILS.authorityUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1A120E] hover:text-[#7A5612] underline underline-offset-2 font-medium"
                      >
                        {RERA_DETAILS.authorityDisplayUrl}
                      </a>
                    </p>
                  </div>
                </form>
              </div>
            )}
          </div>

          {/* Full-Width Direct Investor Desk & Promoter Trust Bar */}
          <div className="lg:col-span-12 w-full p-5 sm:p-6 bg-[#F3EBDE] border border-[#C59F50]/40 text-xs text-[#3B2D25] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <Shield className="w-4 h-4 text-[#7A5612] shrink-0 mt-0.5 sm:mt-0" />
              <span className="leading-relaxed">
                <strong className="uppercase tracking-[0.16em] font-semibold text-[#7A5612] text-[11px] mr-2">
                  Direct Investor Desk
                </strong>
                Managed directly by{' '}
                <strong className="text-[#1A120E]">{RERA_DETAILS.promoterName}</strong>,{' '}
                {RERA_DETAILS.promoterOffice} ·{' '}
                <a
                  href={`mailto:${RERA_DETAILS.email}`}
                  className="font-mono text-[#1A120E] hover:text-[#7A5612]"
                >
                  {RERA_DETAILS.email}
                </a>
              </span>
            </div>
            <div className="flex items-center gap-3 md:pl-6 md:border-l md:border-[#C59F50]/40 shrink-0">
              <span className="uppercase tracking-[0.16em] font-semibold text-[#5C3F0B] text-[11px]">
                Helpline
              </span>
              <a
                href={RERA_DETAILS.helplineHref}
                className="font-mono text-sm sm:text-base font-semibold text-[#1A120E] hover:text-[#7A5612] tabular-nums whitespace-nowrap"
              >
                {RERA_DETAILS.helplineDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
