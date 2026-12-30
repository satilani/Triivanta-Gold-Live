import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Download,
  ShieldCheck,
  BookOpen,
  Lock,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { RERA_DETAILS, AREA_STATEMENT } from '../data/rera';
import { TriivantaMonogram } from './TriivantaMonogram';
import { formatAttributionLine } from '../utils/attribution';
import { formatIndianPhone, normalizeIndianPhone } from '../utils/validation';
import { submitLeadToEndpoint } from '../utils/leadCapture';

export interface BrochureLead {
  fullName: string;
  phone: string;
  plotInterest: string;
  email?: string;
  capturedAt: string;
}

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenVipModal: () => void;
  isBrochureUnlocked: boolean;
  unlockedLead: BrochureLead | null;
  onUnlockBrochure: (lead: BrochureLead) => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({
  isOpen,
  onClose,
  onOpenVipModal,
  isBrochureUnlocked,
  unlockedLead,
  onUnlockBrochure,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [plotInterest, setPlotInterest] = useState('Classic & Executive (1,181 – 1,980 Sq.Ft.)');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<'name' | 'phone' | null>(null);
  const [justUnlocked, setJustUnlocked] = useState(false);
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

  const triggerDownload = () => {
    const a = document.createElement('a');
    a.href = RERA_DETAILS.brochurePdfPath;
    a.download = 'TRIIVANTA_GOLD_Brochure.pdf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setErrorField(null);

    const trimmedName = fullName.trim();
    const normalizedPhone = normalizeIndianPhone(phone);
    if (trimmedName.length < 2) {
      setErrorField('name');
      setErrorMsg('Please enter your full name to unlock the brochure.');
      return;
    }
    if (!normalizedPhone) {
      setErrorField('phone');
      setErrorMsg('Please enter a valid 10-digit Indian mobile or WhatsApp number.');
      return;
    }

    const lead: BrochureLead = {
      fullName: trimmedName,
      phone: formatIndianPhone(normalizedPhone),
      plotInterest,
      email: email.trim() || undefined,
      capturedAt: new Date().toISOString(),
    };

    onUnlockBrochure(lead);
    submitLeadToEndpoint({
      source: 'brochure-modal',
      fullName: lead.fullName,
      phone: lead.phone,
      plotInterest: lead.plotInterest,
      email: lead.email,
    });
    setJustUnlocked(true);
    triggerDownload();
  };

  const activeLead = unlockedLead;
  const whatsappHref = `${RERA_DETAILS.whatsappBaseUrl}?text=${encodeURIComponent(
    `Hello TRIIVANTA GOLD, I unlocked the Brochure.\nName: ${
      activeLead?.fullName || ''
    }\nPhone: ${activeLead?.phone || ''}\nPreferred Plot Size: ${
      activeLead?.plotInterest || plotInterest
    }\nPlease share availability and site-visit slots.${formatAttributionLine()}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#140B08]/78 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#FAF6EE] border border-[#C59F50]/60 overflow-hidden shadow-2xl flex flex-col">
        {/* Obsidian Espresso Modal Header */}
        <div className="p-5 sm:p-6 border-b border-[#C59F50]/45 flex items-center justify-between tg-surface-espresso text-[#FAF5EA]">
          <div className="flex items-center gap-3.5">
            <TriivantaMonogram variant="gold" className="w-10 h-10 shrink-0" />
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#E6C67E] font-semibold block">
                Brochure · {RERA_DETAILS.regNumber}
              </span>
              <h3
                id="brochure-modal-title"
                className="font-display text-[19px] sm:text-[21px] font-medium text-[#FAF5EA] tracking-[0.08em] uppercase"
              >
                TRIIVANTA GOLD — Executive Summary
              </h3>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#DED0B6] hover:text-[#FAF5EA] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-[#3B2D25] text-sm">
          {/* Lead-Gated Official 20-Page Brochure Panel */}
          <div className="p-5 sm:p-6 bg-[#190F0B] text-[#FAF5EA] border border-[#C59F50]/60">
            {isBrochureUnlocked ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#E6C67E] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#E6C67E] font-semibold block">
                      Brochure Unlocked · Ready to Download
                    </span>
                    <p className="text-xs sm:text-sm text-[#EFE7D8] leading-relaxed">
                      {justUnlocked ? 'Thank you, ' : 'Welcome back, '}
                      <strong className="text-[#FAF5EA]">
                        {activeLead?.fullName || 'Guest'}
                      </strong>
                      . Your download {justUnlocked ? 'has started automatically—' : 'is ready—'}you
                      can view or save the Brochure anytime below.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={RERA_DETAILS.brochurePdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#FAF5EA] border border-[#C59F50]/65 hover:border-[#E6C67E] inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#E6C67E]" />
                    <span>View PDF</span>
                  </a>
                  <a
                    href={RERA_DETAILS.brochurePdfPath}
                    download="TRIIVANTA_GOLD_Brochure.pdf"
                    className="min-h-[44px] px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#190F0B] bg-gradient-to-r from-[#E6C67E] via-[#F2D99B] to-[#D4AF5A] hover:brightness-105 inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-[#190F0B]" />
                    <span>Download Brochure</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#FAF5EA] bg-[#241610] hover:bg-[#311F17] border border-[#C59F50]/50 inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#E6C67E]" />
                    <span>Get on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleUnlockSubmit} noValidate className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#E6C67E] font-semibold flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Unlock Brochure</span>
                  </span>
                  <p className="text-xs sm:text-[13px] text-[#EFE7D8] leading-relaxed">
                    Share your contact details for instant access to the complete master layout,
                    location map, lifestyle renders, and statutory disclosures.
                  </p>
                </div>

                {errorMsg && (
                  <div
                    id="brochure-form-error"
                    role="alert"
                    className="px-3.5 py-2.5 bg-red-950/60 border border-red-400/50 text-red-100 text-xs"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="brochure-lead-name"
                      className="block text-[10px] uppercase tracking-[0.16em] text-[#E6C67E] font-semibold mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="brochure-lead-name"
                      type="text"
                      required
                      autoComplete="name"
                      aria-invalid={errorField === 'name'}
                      aria-describedby={errorField === 'name' ? 'brochure-form-error' : undefined}
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errorField === 'name') {
                          setErrorField(null);
                          setErrorMsg(null);
                        }
                      }}
                      placeholder="e.g. Rajesh Verma"
                      className="w-full min-h-[44px] px-3 py-2.5 bg-[#FAF6EE] border border-[#C59F50]/60 text-[#1A120E] placeholder-[#6B5A4E] text-xs sm:text-sm focus:border-[#E6C67E] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="brochure-lead-phone"
                      className="block text-[10px] uppercase tracking-[0.16em] text-[#E6C67E] font-semibold mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="brochure-lead-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      aria-invalid={errorField === 'phone'}
                      aria-describedby={errorField === 'phone' ? 'brochure-form-error' : undefined}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errorField === 'phone') {
                          setErrorField(null);
                          setErrorMsg(null);
                        }
                      }}
                      placeholder="+91 98765 43210"
                      className="w-full min-h-[44px] px-3 py-2.5 bg-[#FAF6EE] border border-[#C59F50]/60 text-[#1A120E] placeholder-[#6B5A4E] text-xs sm:text-sm focus:border-[#E6C67E] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="brochure-lead-plot"
                      className="block text-[10px] uppercase tracking-[0.16em] text-[#E6C67E] font-semibold mb-1.5"
                    >
                      Preferred Plot Size
                    </label>
                    <select
                      id="brochure-lead-plot"
                      value={plotInterest}
                      onChange={(e) => setPlotInterest(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#FAF6EE] border border-[#C59F50]/60 text-[#1A120E] text-xs sm:text-sm focus:border-[#E6C67E] focus:bg-white focus:outline-none"
                    >
                      <option>Classic &amp; Executive (1,181 – 1,980 Sq.Ft.)</option>
                      <option>Premium &amp; Grand (2,012 – 2,600 Sq.Ft.)</option>
                      <option>Elite Boulevard (3,200 – 3,264 Sq.Ft.)</option>
                      <option>Signature Estate (3,861 – 4,589 Sq.Ft.)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="brochure-lead-email"
                      className="block text-[10px] uppercase tracking-[0.16em] text-[#E6C67E] font-semibold mb-1.5"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="brochure-lead-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3 py-2.5 bg-[#FAF6EE] border border-[#C59F50]/60 text-[#1A120E] placeholder-[#6B5A4E] text-xs sm:text-sm focus:border-[#E6C67E] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-3 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#190F0B] bg-gradient-to-r from-[#E6C67E] via-[#F2D99B] to-[#D4AF5A] hover:brightness-105 inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-[#190F0B]" />
                    <span>Unlock &amp; Download Brochure</span>
                  </button>
                  <span className="text-[10.5px] text-[#DED0B6]">
                    Direct promoter desk · Zero brokerage · Instant PDF access
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Executive Summary + RERA QR */}
          <div className="p-5 bg-[#FFFDF8] border border-[#C59F50]/35 flex flex-col sm:flex-row gap-5 items-center">
            <div className="flex-1 space-y-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#7A5612] font-semibold block">
                Township Overview
              </span>
              <p className="text-xs sm:text-sm leading-relaxed text-[#1A120E]">
                Developed by <strong className="text-[#1A120E]">{RERA_DETAILS.promoterName}</strong>{' '}
                (CIN: <span className="font-mono">{RERA_DETAILS.cin}</span>) on Sultanpur Road at{' '}
                {RERA_DETAILS.locality}, Tehsil {RERA_DETAILS.tehsil}, {RERA_DETAILS.districtState}.
                Envisioned across 45 acres with Phase 1 launching{' '}
                <strong className="text-[#1A120E]">38 demarcated residential plots</strong> over
                19,689 Sq.Mt. (4.87 Acres), registered under U.P. RERA{' '}
                <span className="font-mono font-semibold text-[#7A5612]">
                  {RERA_DETAILS.regNumber}
                </span>
                .
              </p>
            </div>
            <div className="w-24 h-24 bg-white border border-[#C59F50]/50 p-1.5 shrink-0 flex items-center justify-center">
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

          {/* Verified Project Benchmarks */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#5C3F0B] font-semibold mb-3">
              Phase 1 Verified Benchmarks
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-[#FFFDF8] border border-[#C59F50]/35">
                <span className="text-[#5C3F0B] block text-[10px] uppercase tracking-wider">
                  Phase 1 Land Area
                </span>
                <span className="text-[#1A120E] font-semibold font-mono text-sm tabular-nums mt-0.5 block">
                  {AREA_STATEMENT.totalLandSqm.toLocaleString()} Sq.Mt.
                </span>
              </div>
              <div className="p-3.5 bg-[#FFFDF8] border border-[#C59F50]/35">
                <span className="text-[#5C3F0B] block text-[10px] uppercase tracking-wider">
                  Phase 1 Inventory
                </span>
                <span className="text-[#1A120E] font-medium font-editorial text-[19px] mt-0.5 block">
                  38 Plots (1,181–4,589 SF)
                </span>
              </div>
              <div className="p-3.5 bg-[#FFFDF8] border border-[#C59F50]/35">
                <span className="text-[#5C3F0B] block text-[10px] uppercase tracking-wider">
                  Allotment Terms
                </span>
                <span className="text-[#7A5612] font-medium font-editorial text-[19px] mt-0.5 block">
                  Shared on Site Visit
                </span>
              </div>
              <div className="p-3.5 bg-[#FFFDF8] border border-[#C59F50]/35">
                <span className="text-[#5C3F0B] block text-[10px] uppercase tracking-wider">
                  Road Network
                </span>
                <span className="text-[#1A120E] font-medium font-editorial text-[19px] mt-0.5 block">
                  60 Ft. Main &amp; 30 Ft. Internal
                </span>
              </div>
              <div className="p-3.5 bg-[#FFFDF8] border border-[#C59F50]/35">
                <span className="text-[#5C3F0B] block text-[10px] uppercase tracking-wider">
                  Central Park Zone
                </span>
                <span className="text-[#1A120E] font-semibold font-mono text-xs tabular-nums mt-0.5 block">
                  30,000 Sq.Ft. (15% Greens)
                </span>
              </div>
              <div className="p-3.5 bg-[#FFFDF8] border border-[#C59F50]/35">
                <span className="text-[#5C3F0B] block text-[10px] uppercase tracking-wider">
                  Investor Helpline
                </span>
                <span className="text-[#1A120E] font-semibold font-mono text-xs tabular-nums mt-0.5 block">
                  {RERA_DETAILS.helplineDisplay}
                </span>
              </div>
            </div>
          </div>

          {/* Statutory Summary */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#5C3F0B] font-semibold mb-3">
              Statutory Registration Details
            </h4>
            <div className="divide-y divide-[#C59F50]/25 border-t border-b border-[#C59F50]/25 text-xs">
              <div className="flex items-center justify-between py-3 gap-4">
                <span className="font-medium text-[#1A120E]">
                  U.P. RERA Form C Registration Granted
                </span>
                <span className="text-[#7A5612] font-mono font-semibold tabular-nums">
                  {RERA_DETAILS.registrationDate}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 gap-4">
                <span className="font-medium text-[#1A120E]">Approved From</span>
                <span className="text-[#1A120E] font-semibold">
                  Zila Panchayat Lucknow &amp; UPRERA
                </span>
              </div>
            </div>
          </div>

          {/* Compliance notice */}
          <div className="flex items-start gap-2.5 text-[11px] text-[#3B2D25] pt-1">
            <ShieldCheck className="w-4 h-4 text-[#7A5612] shrink-0 mt-0.5" />
            <span>
              Registered with {RERA_DETAILS.authorityName} ({RERA_DETAILS.authorityDisplayUrl})
              under Registration No. {RERA_DETAILS.regNumber}. Project Address:{' '}
              {RERA_DETAILS.fullProjectAddress}. Promoter: {RERA_DETAILS.promoterName},{' '}
              {RERA_DETAILS.promoterOffice}.
            </span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-5 border-t border-[#C59F50]/35 bg-[#F3EBDE] flex items-center justify-end">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenVipModal();
            }}
            className="min-h-[44px] px-2 inline-flex items-center text-xs uppercase tracking-[0.16em] font-semibold text-[#7A5612] hover:text-[#5C3F0B] underline underline-offset-4 cursor-pointer"
          >
            Schedule Visit →
          </button>
        </div>
      </div>
    </div>
  );
};
