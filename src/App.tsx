import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectPhilosophy } from './components/ProjectPhilosophy';
import { GrandEntranceSpotlight } from './components/GrandEntranceSpotlight';
import { MasterPlanExplorer } from './components/MasterPlanExplorer';
import { LivingCollections } from './components/LivingCollections';
import { AmenitiesBento } from './components/AmenitiesBento';
import { ConnectivitySection } from './components/ConnectivitySection';
import { ReraComplianceSection } from './components/ReraComplianceSection';
import { InvestorFaqSection } from './components/InvestorFaqSection';
import { VipRegistration } from './components/VipRegistration';
import { MobileStickyCtaBar } from './components/MobileStickyCtaBar';
import { BrochureModal, BrochureLead } from './components/BrochureModal';
import { DisclaimerModal } from './components/DisclaimerModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { QuickContactFab } from './components/QuickContactFab';
import { Footer } from './components/Footer';
import { captureAttribution } from './utils/attribution';

const BROCHURE_LEAD_STORAGE_KEY = 'tg_brochure_lead_v1';

export default function App() {
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const [selectedPlot, setSelectedPlot] = useState<string>('');
  const [unlockedLead, setUnlockedLead] = useState<BrochureLead | null>(null);

  useEffect(() => {
    captureAttribution();
    try {
      const raw = window.localStorage.getItem(BROCHURE_LEAD_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as BrochureLead;
        if (parsed && parsed.fullName && parsed.phone) {
          setUnlockedLead(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in restricted sandboxes
    }
  }, []);

  const handleUnlockBrochure = (lead: BrochureLead) => {
    setUnlockedLead(lead);
    try {
      window.localStorage.setItem(BROCHURE_LEAD_STORAGE_KEY, JSON.stringify(lead));
    } catch {
      // Ignore storage quota/access errors
    }
  };

  const scrollToVipRegistration = () => {
    const el = document.getElementById('vip-register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPlot = (plotSummary: string) => {
    setSelectedPlot(plotSummary);
    scrollToVipRegistration();
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1A120E] flex flex-col font-sans selection:bg-[#C59F50]/25 selection:text-[#1A120E]">
      {/* Subtle Top Gold Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Minimal 3-Zone Editorial Top Bar */}
      <Navbar onOpenVipModal={scrollToVipRegistration} />

      <main className="flex-1">
        {/* Full-Bleed Architectural Hero + Key Facts Ribbon */}
        <Hero
          onOpenVipModal={scrollToVipRegistration}
          onOpenBrochureModal={() => setIsBrochureOpen(true)}
        />

        {/* Editorial Philosophy & Low-Density Living Narrative */}
        <ProjectPhilosophy onOpenVipModal={scrollToVipRegistration} />

        {/* Signature USP: 100-Foot Grand Entrance with Gothic Pillars & Palm Avenue */}
        <GrandEntranceSpotlight onOpenVipModal={scrollToVipRegistration} />

        {/* Master Planning Perspectives & Land Allocation Statement */}
        <MasterPlanExplorer />

        {/* Expandable (Always-Crawlable) Schedule of All 38 Exclusive Plots */}
        <LivingCollections onSelectOption={handleSelectPlot} />

        {/* Open Greens, Avenues & Underground Civic Infrastructure */}
        <AmenitiesBento />

        {/* Sultanpur Road Location Advantage & Drive-Time Ledger */}
        <ConnectivitySection />

        {/* Deep Botanical Statutory Transparency Band (U.P. RERA Form C) */}
        <ReraComplianceSection onOpenBrochureModal={() => setIsBrochureOpen(true)} />

        {/* AEO-Optimized Investor & Buyer Due-Diligence FAQ */}
        <InvestorFaqSection
          onOpenVipModal={scrollToVipRegistration}
          onOpenBrochureModal={() => setIsBrochureOpen(true)}
        />

        {/* Lightweight 3-Field Site Visit & Plot Enquiry Section */}
        <VipRegistration
          preselectedPlot={selectedPlot}
          onOpenBrochureModal={() => setIsBrochureOpen(true)}
          onLeadCaptured={handleUnlockBrochure}
        />
      </main>

      {/* Quiet Architectural Footer */}
      <Footer
        onOpenVipModal={scrollToVipRegistration}
        onOpenDisclaimer={() => setIsDisclaimerOpen(true)}
        onOpenBrochureModal={() => setIsBrochureOpen(true)}
      />

      {/* Desktop Floating WhatsApp & Direct Call Quick-Contact Widget */}
      <QuickContactFab />

      {/* Sticky Mobile Conversion Bottom Bar */}
      <MobileStickyCtaBar
        onOpenVipModal={scrollToVipRegistration}
        onOpenBrochureModal={() => setIsBrochureOpen(true)}
      />

      {/* Lead-Gated Brochure Modal */}
      <BrochureModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
        onOpenVipModal={scrollToVipRegistration}
        isBrochureUnlocked={Boolean(unlockedLead)}
        unlockedLead={unlockedLead}
        onUnlockBrochure={handleUnlockBrochure}
      />

      {/* Privacy Policy & Statutory Disclaimer Modal */}
      <DisclaimerModal isOpen={isDisclaimerOpen} onClose={() => setIsDisclaimerOpen(false)} />
    </div>
  );
}
