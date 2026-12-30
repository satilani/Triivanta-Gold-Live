import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TriivantaMonogram } from './TriivantaMonogram';

interface NavbarProps {
  onOpenVipModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenVipModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#philosophy', label: 'Philosophy' },
    { href: '#masterplan', label: 'Master Plan' },
    { href: '#collections', label: '38 Plots' },
    { href: '#amenities', label: 'Amenities' },
    { href: '#connectivity', label: 'Connectivity' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#160D09]/95 border-b border-[#C59F50]/30">
      <div className="w-full max-w-[1400px] mx-auto px-[20px] h-[75px] flex items-center justify-between gap-6">
        {/* Zone 1: Gold Monogram Crest + Brand Wordmark */}
        <a
          href="#overview"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group"
        >
          <TriivantaMonogram className="w-8 h-8 shrink-0" variant="gold" />
          <span className="font-display font-medium tracking-[0.2em] text-[19px] sm:text-[22px] text-[#FAF5EA]">
            TRIIVANTA <span className="text-[#E6C67E]">GOLD</span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-[10.5px] uppercase tracking-[0.18em] font-medium text-[#E9DFC9]/90">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#F3DCA2] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Refined Primary CTA */}
        <div className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenVipModal}
            className="px-5 py-2.5 text-[10px] tracking-[0.18em] uppercase font-semibold text-[#160D09] bg-gradient-to-r from-[#E9CD88] via-[#D8B464] to-[#E9CD88] hover:brightness-105 active:scale-[0.98] rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Guided Site Visit
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#E6C67E] hover:bg-white/10 rounded-sm border border-[#C59F50]/40 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#C59F50]/35 bg-[#190F0B] px-6 py-6 space-y-5">
          <nav className="flex flex-col gap-3.5 text-[11px] uppercase tracking-[0.2em] font-medium text-[#FAF5EA]">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] flex items-center border-b border-[#C59F50]/15 hover:text-[#E6C67E] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenVipModal();
              }}
              className="w-full min-h-[44px] py-3 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#160D09] bg-gradient-to-r from-[#E9CD88] to-[#D4AE5C] rounded-sm text-center cursor-pointer"
            >
              Book a Guided Site Visit
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
