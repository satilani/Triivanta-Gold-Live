import React, { useState } from 'react';
import { Compass, MapPin, ArrowUpRight } from 'lucide-react';
import { RERA_DETAILS } from '../data/rera';

type LandmarkCategory = 'all' | 'transit' | 'business' | 'lifestyle' | 'healthcare';

interface Landmark {
  category: Exclude<LandmarkCategory, 'all'>;
  name: string;
  time: string;
  detail: string;
  column: 'left' | 'right';
}

const LANDMARKS: Landmark[] = [
  // Left Column (as per verified Nearby Landmarks board)
  {
    category: 'transit',
    name: 'NH-731 Sultanpur Rd. (3 km)',
    time: '05 MINS',
    detail: '100 Ft. Grand Entrance directly on proposed 24-meter Road',
    column: 'left',
  },
  {
    category: 'lifestyle',
    name: 'Gosainganj Market',
    time: '05 MINS',
    detail: 'Everyday essentials, banking, and local town market',
    column: 'left',
  },
  {
    category: 'transit',
    name: 'Purvanchal Expwy.',
    time: '10 MINS',
    detail: 'High-speed regional expressway access across eastern U.P.',
    column: 'left',
  },
  {
    category: 'transit',
    name: 'Kisan Path (ORR)',
    time: '15 MINS',
    detail: 'Signal-free Outer Ring Road encircling Lucknow',
    column: 'left',
  },
  {
    category: 'business',
    name: 'HCL IT City',
    time: '18 MINS',
    detail: 'Premier IT campus and CG City employment corridor',
    column: 'left',
  },
  {
    category: 'transit',
    name: 'Shaheed Path Jn.',
    time: '22 MINS',
    detail: 'Direct link onto Amar Shaheed Path arterial corridor',
    column: 'left',
  },

  // Right Column (as per verified Nearby Landmarks board)
  {
    category: 'lifestyle',
    name: 'Phoenix Palassio & Ekana',
    time: '20 MINS',
    detail: 'Luxury mall, hospitality, and Ekana International Stadium',
    column: 'right',
  },
  {
    category: 'healthcare',
    name: 'Medanta & Lulu Mall',
    time: '20 MINS',
    detail: 'Super-speciality tertiary hospital and flagship retail destination',
    column: 'right',
  },
  {
    category: 'business',
    name: 'Hazratganj',
    time: '30 MINS',
    detail: 'Lucknow’s historic central business and cultural district',
    column: 'right',
  },
  {
    category: 'transit',
    name: "CCS Int'l Airport",
    time: '30 MINS',
    detail: 'Chaudhary Charan Singh International Airport via Shaheed Path',
    column: 'right',
  },
  {
    category: 'transit',
    name: 'Charbagh Rly. Stn.',
    time: '40 MINS',
    detail: 'Lucknow’s central railway junction and metro interchange',
    column: 'right',
  },
];

export const ConnectivitySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LandmarkCategory>('all');

  const filtered =
    activeTab === 'all' ? LANDMARKS : LANDMARKS.filter((item) => item.category === activeTab);

  const isAllView = activeTab === 'all';
  const leftColumnItems = LANDMARKS.filter((item) => item.column === 'left');
  const rightColumnItems = LANDMARKS.filter((item) => item.column === 'right');

  return (
    <section id="connectivity" className="py-24 bg-[#F5F4EF] border-b border-[#E6E3DB]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left Column: Location Narrative, Address & Filter Controls (4 cols) */}
          <div className="lg:col-span-4 space-y-7">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#7A5612] mb-3">
                Location Advantage · {RERA_DETAILS.shortLocation}
              </p>
              <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#15271F] leading-[1.1] tracking-tight text-balance">
                Directly Positioned on Sultanpur Road.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#2D3933] leading-relaxed">
                Quietly insulated inside a gated enclave at Vill. - Nizampur, Gosainganj, yet
                directly connected to the Sultanpur Road Growth Corridor and the proposed 24-meter
                Road—placing markets, IT campuses, hospitals, and retail within minutes.
              </p>
            </div>

            {/* Clean Site Address & Coordinates Block */}
            <div className="p-6 bg-white border border-[#E2DFD7] rounded-sm space-y-4">
              <div className="flex items-start gap-3">
                <Compass className="w-4 h-4 text-[#7A5612] shrink-0 mt-1" />
                <div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#2D3933] font-semibold block">
                    Project Site Address
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#0E1713] leading-relaxed">
                    {RERA_DETAILS.fullProjectAddress}
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-[#ECEAE2] flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-[#2D3933] inline-flex items-center gap-1.5 font-mono tabular-nums">
                  <MapPin className="w-3.5 h-3.5 text-[#7A5612]" />
                  <span>{RERA_DETAILS.coordinates}</span>
                </span>
                <a
                  href={RERA_DETAILS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#15271F] hover:text-[#7A5612] inline-flex items-center gap-1 underline underline-offset-4"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7A5612]" />
                </a>
              </div>
            </div>

            {/* Category Filter Controls */}
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#2D3933] font-semibold block mb-3">
                Filter Nearby Landmarks
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'All Landmarks' },
                  { id: 'transit', label: 'Transit & Roads' },
                  { id: 'business', label: 'IT & City' },
                  { id: 'lifestyle', label: 'Retail & Lifestyle' },
                  { id: 'healthcare', label: 'Healthcare' },
                ].map((tab) => (
                  <button
                    type="button"
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as LandmarkCategory)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#15271F] text-white'
                        : 'bg-white border border-[#E2DFD7] text-[#2D3933] hover:text-[#15271F]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Verified Two-Column Nearby Landmarks Showcase (8 cols) */}
          <div className="lg:col-span-8 bg-[#FAF8F2] border border-[#E2DFD7] rounded-sm p-6 sm:p-10 lg:p-12">
            <div className="text-center mb-8 sm:mb-10">
              <h3 className="font-display font-medium text-2xl sm:text-4xl text-[#15271F] tracking-[0.22em] uppercase">
                Nearby Landmarks
              </h3>
              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-[#2D3933]">
                Approximate Drive Times from TRIIVANTA GOLD
              </p>
            </div>

            {isAllView ? (
              /* Balanced Architectural 2-Column Symmetry with Center Gold Hairline */
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1px_1fr] gap-y-4 md:gap-x-8 items-start">
                {/* Left Column: Right-aligned on desktop */}
                <div className="space-y-4 sm:space-y-5">
                  {leftColumnItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between md:justify-end gap-4 pb-3 border-b border-[#E6E3DB]/80 md:border-b-0 md:pb-0"
                    >
                      <div className="md:text-right min-w-0">
                        <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#0E1713] block leading-snug">
                          {item.name}
                        </span>
                        <span className="sr-only">{item.detail}</span>
                      </div>
                      <span className="font-mono text-xs sm:text-sm font-bold text-[#7A5612] tabular-nums whitespace-nowrap shrink-0">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Vertical Divider on Desktop */}
                <div
                  aria-hidden="true"
                  className="hidden md:block w-px h-full min-h-[220px] bg-[#B69A58]/75"
                />

                {/* Right Column: Left-aligned time first on desktop */}
                <div className="space-y-4 sm:space-y-5">
                  {rightColumnItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-row-reverse md:flex-row items-baseline justify-between md:justify-start gap-4 pb-3 border-b border-[#E6E3DB]/80 md:border-b-0 md:pb-0"
                    >
                      <span className="font-mono text-xs sm:text-sm font-bold text-[#7A5612] tabular-nums whitespace-nowrap shrink-0">
                        {item.time}
                      </span>
                      <div className="min-w-0">
                        <span className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#0E1713] block leading-snug">
                          {item.name}
                        </span>
                        <span className="sr-only">{item.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Filtered Detail List View */
              <div className="divide-y divide-[#E6E3DB]">
                {filtered.map((item) => (
                  <div
                    key={item.name}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <h4 className="font-display text-xl font-semibold text-[#15271F]">
                        {item.name}
                      </h4>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#2D3933] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#7A5612] tabular-nums whitespace-nowrap shrink-0">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-9 pt-5 border-t border-[#E6E3DB] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#2D3933]">
              <span>100 Ft. Grand Entrance directly on proposed 24-meter Road</span>
              <span className="font-mono uppercase tracking-[0.12em] text-[#7A5612] font-semibold">
                Sultanpur Rd · Gosainganj
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
