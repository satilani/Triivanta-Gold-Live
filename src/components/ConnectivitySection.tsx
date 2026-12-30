import React, { useState } from 'react';
import { Compass, MapPin, ArrowUpRight } from 'lucide-react';
import { RERA_DETAILS } from '../data/rera';

type LandmarkCategory = 'all' | 'transit' | 'business' | 'lifestyle' | 'healthcare';

interface Landmark {
  category: Exclude<LandmarkCategory, 'all'>;
  name: string;
  distance: string;
  time: string;
  minutes: number;
  detail: string;
  column: 'left' | 'right';
}

const LANDMARKS: Landmark[] = [
  // Left Column (exact verified Nearby Landmarks board)
  {
    category: 'transit',
    name: 'NH-731 Sultanpur Rd. (3 km)',
    distance: '3 KM',
    time: '05 MINS',
    minutes: 5,
    detail: '100 Ft. Grand Entrance directly on proposed 24-meter Road',
    column: 'left',
  },
  {
    category: 'lifestyle',
    name: 'Gosainganj Market',
    distance: '3 KM',
    time: '05 MINS',
    minutes: 5,
    detail: 'Everyday essentials, banking, and local town market',
    column: 'left',
  },
  {
    category: 'transit',
    name: 'Purvanchal Expwy.',
    distance: '6 KM',
    time: '10 MINS',
    minutes: 10,
    detail: 'High-speed regional expressway access across eastern U.P.',
    column: 'left',
  },
  {
    category: 'transit',
    name: 'Kisan Path (ORR)',
    distance: '10 KM',
    time: '15 MINS',
    minutes: 15,
    detail: 'Signal-free Outer Ring Road encircling Lucknow',
    column: 'left',
  },
  {
    category: 'business',
    name: 'HCL IT City',
    distance: '13 KM',
    time: '18 MINS',
    minutes: 18,
    detail: 'Premier IT campus and CG City employment corridor',
    column: 'left',
  },
  {
    category: 'transit',
    name: 'Shaheed Path Jn.',
    distance: '15 KM',
    time: '22 MINS',
    minutes: 22,
    detail: 'Direct link onto Amar Shaheed Path arterial corridor',
    column: 'left',
  },

  // Right Column (exact verified Nearby Landmarks board)
  {
    category: 'lifestyle',
    name: 'Phoenix Palassio & Ekana',
    distance: '16 KM',
    time: '20 MINS',
    minutes: 20,
    detail: 'Luxury mall, hospitality, and Ekana International Stadium',
    column: 'right',
  },
  {
    category: 'healthcare',
    name: 'Medanta & Lulu Mall',
    distance: '18 KM',
    time: '20 MINS',
    minutes: 20,
    detail: 'Super-speciality tertiary hospital and flagship retail destination',
    column: 'right',
  },
  {
    category: 'business',
    name: 'Hazratganj',
    distance: '23 KM',
    time: '30 MINS',
    minutes: 30,
    detail: 'Lucknow’s historic central business and cultural district',
    column: 'right',
  },
  {
    category: 'transit',
    name: "CCS Int'l Airport",
    distance: '30 KM',
    time: '30 MINS',
    minutes: 30,
    detail: 'Chaudhary Charan Singh International Airport via Shaheed Path',
    column: 'right',
  },
  {
    category: 'transit',
    name: 'Charbagh Rly. Stn.',
    distance: '25 KM',
    time: '40 MINS',
    minutes: 40,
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
    <section
      id="connectivity"
      className="py-24 tg-surface-espresso text-[#FAF5EA] border-b border-[#C59F50]/35"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Folio Line */}
        <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.26em] text-[#E6C67E] font-medium pb-5 mb-12 border-b border-[#C59F50]/30">
          <span>06 — Connectivity</span>
          <span className="font-mono text-[#DED0B6] font-normal tracking-[0.16em]">
            Sultanpur Road Growth Corridor
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Location Narrative, Address & Filter Controls (4 cols) */}
          <div className="lg:col-span-4 space-y-7">
            <div className="border-l border-[#C59F50] pl-5 sm:pl-6">
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] font-medium text-[#E6C67E] mb-2.5">
                Location Advantage · {RERA_DETAILS.shortLocation}
              </p>
              <h2 className="font-display font-medium text-[26px] sm:text-[32px] text-[#FAF5EA] leading-[1.18] tracking-[0.05em] uppercase text-balance">
                Positioned on Sultanpur Road
              </h2>
              <p className="mt-5 text-[13.5px] text-[#EFE7D8] leading-[1.85]">
                Quietly insulated inside a gated enclave at Vill. - Nizampur, Gosainganj, yet
                directly connected to the Sultanpur Road Growth Corridor and the proposed 24-meter
                Road—placing markets, IT campuses, hospitals, and retail within minutes.
              </p>
            </div>

            {/* Clean Site Address & Coordinates Block */}
            <div className="p-6 bg-[#1F140F]/80 border border-[#C59F50]/35 space-y-4">
              <div className="flex items-start gap-3">
                <Compass className="w-4 h-4 text-[#E6C67E] shrink-0 mt-1" />
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#E6C67E] font-semibold block">
                    Project Site Address
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-[#FAF5EA] leading-relaxed">
                    {RERA_DETAILS.fullProjectAddress}
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-[#C59F50]/25 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-[#DED0B6] inline-flex items-center gap-1.5 font-mono tabular-nums">
                  <MapPin className="w-3.5 h-3.5 text-[#E6C67E]" />
                  <span>{RERA_DETAILS.coordinates}</span>
                </span>
                <a
                  href={RERA_DETAILS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] py-2 -my-2 font-semibold text-[#E6C67E] hover:text-[#F2D99B] inline-flex items-center gap-1 underline underline-offset-4"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Category Filter Controls */}
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#E6C67E] font-semibold block mb-3">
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
                    className={`min-h-[44px] px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer border ${
                      activeTab === tab.id
                        ? 'bg-[#E6C67E] text-[#190F0B] border-[#E6C67E]'
                        : 'bg-[#1F140F] border-[#C59F50]/35 text-[#EFE7D8] hover:border-[#E6C67E] hover:text-[#FAF5EA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Brochure Page 6 Dark Espresso Landmarks Board (8 cols) */}
          <div className="lg:col-span-8 bg-[#120A07]/70 border border-[#C59F50]/45 p-6 sm:p-10 lg:p-12">
            <div className="text-center mb-9 sm:mb-10">
              <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#E6C67E] font-medium mb-2">
                Strategic Distance Matrix
              </p>
              <h3 className="font-display font-medium text-[20px] sm:text-[25px] text-[#FAF5EA] tracking-[0.14em] uppercase">
                Nearby Landmarks
              </h3>
              <p className="mt-2 text-[10.5px] uppercase tracking-[0.18em] text-[#DED0B6]">
                Approximate Distances &amp; Drive Times from TRIIVANTA GOLD
              </p>
            </div>

            {isAllView ? (
              /* Balanced Architectural 2-Column Symmetry with Center Gold Hairline */
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1px_1fr] gap-y-4 md:gap-x-8 items-start">
                {/* Left Column */}
                <div className="space-y-4 sm:space-y-5">
                  {leftColumnItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between md:justify-end gap-4 pb-3 border-b border-dotted border-[#C59F50]/30 md:border-b-0 md:pb-0"
                    >
                      <div className="md:text-right min-w-0">
                        <span className="text-[11.5px] sm:text-[12px] font-medium uppercase tracking-[0.06em] text-[#FAF5EA] block leading-snug">
                          {item.name}
                        </span>
                        <span className="sr-only">{item.detail}</span>
                      </div>
                      <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold text-[#E6C67E] tabular-nums whitespace-nowrap shrink-0">
                        {`${item.distance} · ${item.time}`}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Vertical Gold Hairline Divider on Desktop */}
                <div
                  aria-hidden="true"
                  className="hidden md:block w-px h-full min-h-[240px] bg-[#C59F50]/65"
                />

                {/* Right Column */}
                <div className="space-y-4 sm:space-y-5">
                  {rightColumnItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-row-reverse md:flex-row items-baseline justify-between md:justify-start gap-4 pb-3 border-b border-dotted border-[#C59F50]/30 md:border-b-0 md:pb-0"
                    >
                      <span className="font-mono text-[10.5px] sm:text-[11px] font-semibold text-[#E6C67E] tabular-nums whitespace-nowrap shrink-0">
                        {`${item.distance} · ${item.time}`}
                      </span>
                      <div className="min-w-0">
                        <span className="text-[11.5px] sm:text-[12px] font-medium uppercase tracking-[0.06em] text-[#FAF5EA] block leading-snug">
                          {item.name}
                        </span>
                        <span className="sr-only">{item.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Filtered Detail List View with Proportional Drive-Time Bars */
              <div className="divide-y divide-[#C59F50]/25">
                {filtered.map((item) => (
                  <div
                    key={item.name}
                    className="py-4 flex flex-col gap-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="font-editorial text-[20px] font-medium text-[#FAF5EA] tracking-[0.01em]">
                          {item.name}
                        </h4>
                        <p className="mt-0.5 text-[12px] sm:text-[12.5px] text-[#DED0B6] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] sm:text-[12px] font-semibold text-[#E6C67E] tabular-nums whitespace-nowrap shrink-0">
                        {`${item.distance} · ${item.time}`}
                      </span>
                    </div>
                    <div className="w-full h-1 bg-[#2B1B13] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#C59F50] to-[#F2D99B]"
                        style={{ width: `${Math.max(12, Math.round((item.minutes / 40) * 100))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-10 pt-5 border-t border-[#C59F50]/30 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#DED0B6]">
              <span>100 Ft. Grand Entrance directly on proposed 24-meter Road</span>
              <span className="font-mono uppercase tracking-[0.14em] text-[#E6C67E] font-semibold">
                Sultanpur Rd · Gosainganj
              </span>
            </div>
          </div>
        </div>

        {/* Schematic Route Map + Distinct HQ vs. Project Site Clarity Bar */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-[#F6EFE2] border border-[#C59F50]/45 overflow-hidden flex items-center justify-center">
            <img
              src={RERA_DETAILS.routeMapImagePath}
              width={1600}
              height={952}
              loading="lazy"
              decoding="async"
              alt="TRIIVANTA GOLD Lucknow Transit Corridor and Site Route Map showing connectivity from Sultanpur Road, Purvanchal Expressway, Kisan Path, Shaheed Path, Gomti Nagar, Hazratganj, Charbagh Railway Station, and CCS International Airport"
              className="w-full h-full object-contain block"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="lg:col-span-4 bg-[#1F140F]/90 border border-[#C59F50]/40 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="text-[10.5px] uppercase tracking-[0.22em] text-[#E6C67E] font-semibold">
                Plan Your Visit
              </div>
              <div className="pb-4 border-b border-[#C59F50]/25">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#DED0B6] block mb-1">
                  Project Site (Plot Walkthrough)
                </span>
                <p className="text-[13px] text-[#FAF5EA] font-medium leading-relaxed">
                  {RERA_DETAILS.fullProjectAddress}
                </p>
              </div>
              <div className="pb-4 border-b border-[#C59F50]/25">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#DED0B6] block mb-1">
                  Promoter Registered Office (Meetings)
                </span>
                <p className="text-[13px] text-[#FAF5EA] font-medium leading-relaxed">
                  {RERA_DETAILS.promoterName}, {RERA_DETAILS.promoterOffice}
                </p>
              </div>
              <p className="text-[12px] text-[#E9DEC7] leading-relaxed">
                Our promoter office and the project site are at different locations. Call or
                WhatsApp <strong className="text-[#F2D99B]">{RERA_DETAILS.helplineDisplay}</strong>{' '}
                before setting out so our team can host your guided tour.
              </p>
            </div>

            <a
              href={RERA_DETAILS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] py-3 px-5 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#190F0B] bg-gradient-to-r from-[#E6C67E] via-[#F2D99B] to-[#D4AF5A] hover:brightness-105 inline-flex items-center justify-center gap-2 transition-all"
            >
              <MapPin className="w-3.5 h-3.5 text-[#190F0B]" />
              <span>Open in Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#190F0B]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
