import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { AREA_STATEMENT, PROJECT_RENDERS, TOWNSHIP_VISION } from '../data/rera';
import { RenderLightbox, LightboxRenderItem } from './RenderLightbox';

const AMENITY_RENDERS: LightboxRenderItem[] = [
  {
    src: PROJECT_RENDERS.kidsPlayZone,
    title: 'Kids Play Zone & Central Park',
    subtitle:
      'Dedicated fenced play arena with soft rubberized flooring, swings, slides, climbing frame, sandpit, and open central lawn views.',
    alt: 'TRIIVANTA GOLD actual render of the fenced Kids Play Zone with colorful rubberized flooring, swings, slides, sandpit, palm trees, and manicured central lawn',
  },
  {
    src: PROJECT_RENDERS.mainRoadDay,
    title: '60 Ft. Main Boulevard — Day View',
    subtitle:
      'Divided palm-lined main avenue featuring a flowering central median, twin-arm LED street lamps, paver walkways, and demarcated green plots.',
    alt: 'TRIIVANTA GOLD actual day render of the 60-foot divided main boulevard with royal palms, central floral median, LED street lighting, paver footpaths, and green plots',
  },
  {
    src: PROJECT_RENDERS.seniorCitizenSitouts,
    title: 'Senior Citizen Sit-outs & Wellness Court',
    subtitle:
      'Shaded cobblestone seating plaza with ornate wooden and wrought-iron benches, flowering planters, pergolas, and calm palm-lined park views.',
    alt: 'TRIIVANTA GOLD actual render of the Senior Citizen Sit-outs courtyard with wooden and wrought-iron benches, cobblestone paving, flowering planters, pergolas, and palm trees',
  },
  {
    src: PROJECT_RENDERS.mainEntranceSunset,
    title: '100-Foot Grand Entrance — Sunset View',
    subtitle:
      'Monumental sculpted pillars, illuminated TRIIVANTA GOLD monolith totem, paved arrival roundabout, guardhouse, and royal palm backdrop.',
    alt: 'TRIIVANTA GOLD actual sunset render of the 100-foot grand entrance with sculpted classical pillars, TRIIVANTA GOLD totem, guardhouse, roundabout, and palm trees',
  },
];

export const AmenitiesBento: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const utilityPillars = [
    {
      index: '01',
      kicker: '15 KL U.G.T. · 25 KLD STP',
      title: 'Underground Water & Conservation',
      body: '15 KL Underground Tank with 100 mm water mains, 250 mm & 450 mm RCC Hume Pipe sewerage into a 25 KLD STP, 150 mm DWC underground storm drains, and 3.00m diameter rainwater harvesting recharge pits.',
    },
    {
      index: '02',
      kicker: '2 × 400 KVA · LED Streetlights',
      title: 'Clean Power Grid & Lighting',
      body: 'Engineered HT/LT electrical distribution with dual 400 KVA transformers, feeder pillars, underground cabling provisions for clean streetscapes, and energy-efficient LED avenue lighting.',
    },
    {
      index: '03',
      kicker: `${AREA_STATEMENT.boundaryWallLengthM} RMT Wall · 24/7 CCTV`,
      title: 'Gated Security & Convenience Zone',
      body: 'A 2.1m-high perimeter boundary wall spanning 746.13 running meters, grand gated entrance with 24/7 CCTV surveillance, and a dedicated 934.86 Sq.Mt. daily-convenience shopping parcel.',
    },
  ];

  return (
    <section id="amenities" className="py-24 bg-[#F5F4EF] border-b border-[#E6E3DB]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#7A5612] mb-3">
            Botanical Greens &amp; Actual Project Renders
          </p>
          <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#15271F] leading-[1.1] tracking-tight text-balance">
            Designed for Living, Planned for Lasting Value.
          </h2>
          <p className="mt-4 text-[#2D3933] text-sm sm:text-base leading-relaxed">
            Over 50% open area pairing a {TOWNSHIP_VISION.centralParkSqftLabel} central park,
            dedicated Kids Play Zone, Senior Citizen Sit-outs, and{' '}
            {TOWNSHIP_VISION.mainBoulevardLabel} avenues with complete underground civic
            infrastructure.
          </p>
        </div>

        {/* Asymmetric Visual Showcase Row — Preserves exact mobile-view kicker colors */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Primary Landscape Feature: Kids Play Zone (7 cols) */}
          <div className="lg:col-span-7 relative rounded-sm overflow-hidden bg-[#15271F] min-h-[360px] sm:min-h-[430px] flex flex-col justify-end group">
            <img
              src={PROJECT_RENDERS.kidsPlayZone}
              alt="TRIIVANTA GOLD actual render of the fenced Kids Play Zone with swings, slides, sandpit, rubberized flooring, palm trees, and central green lawn"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A14]/92 via-[#0D1A14]/35 to-transparent" />
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label="Inspect full-size Kids Play Zone render"
              className="absolute top-4 right-4 z-20 p-2 bg-[#0D1A14]/70 hover:bg-[#15271F] border border-white/25 rounded-sm text-white backdrop-blur-sm transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4 text-[#F2D99B]" />
            </button>
            <div className="relative z-10 p-7 sm:p-9">
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#fbd66f] sm:text-[#F2D99B] font-semibold mb-2">
                <span>{TOWNSHIP_VISION.centralParkSqftLabel} Park Zone</span>
                <span aria-hidden="true">·</span>
                <span>{AREA_STATEMENT.greenAreaSqm.toLocaleString()} Sq.Mt. (15%)</span>
                <span aria-hidden="true">·</span>
                <span>Actual Render</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                Kids Play Zone &amp; Central Green Park
              </h3>
              <p className="mt-2 text-white/95 text-sm max-w-xl leading-relaxed">
                Safely fenced children’s play arena with soft rubberized flooring, swings, slides,
                sandpit, and climbing frame overlooking the manicured central lawn and{' '}
                {AREA_STATEMENT.amenitiesAreaSqm} Sq.Mt. daily-convenience precinct.
              </p>
            </div>
          </div>

          {/* Secondary Avenue Feature: Main Road Day View (5 cols) */}
          <div className="lg:col-span-5 relative rounded-sm overflow-hidden bg-[#15271F] min-h-[360px] sm:min-h-[430px] flex flex-col justify-end group">
            <img
              src={PROJECT_RENDERS.mainRoadDay}
              alt="TRIIVANTA GOLD actual day render of the 60-foot divided main boulevard with royal palms, floral median, twin-arm LED street lights, and paver footpaths"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A14]/92 via-[#0D1A14]/35 to-transparent" />
            <button
              type="button"
              onClick={() => setLightboxIndex(1)}
              aria-label="Inspect full-size Main Road Day View render"
              className="absolute top-4 right-4 z-20 p-2 bg-[#0D1A14]/70 hover:bg-[#15271F] border border-white/25 rounded-sm text-white backdrop-blur-sm transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4 text-[#F2D99B]" />
            </button>
            <div className="relative z-10 p-7 sm:p-9">
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#ffdb6b] sm:text-[#F2D99B] font-semibold mb-2">
                <span>{AREA_STATEMENT.roadAreaSqm.toLocaleString()} Sq.Mt.</span>
                <span aria-hidden="true">·</span>
                <span>32.75% Layout Share</span>
                <span aria-hidden="true">·</span>
                <span>Day View Render</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                60 Ft. Main Boulevard &amp; Internal Roads
              </h3>
              <p className="mt-2 text-white/95 text-sm leading-relaxed">
                Divided palm-lined carriageway with floral median, twin-arm LED street lamps,
                interlocking paver footpaths, kerb stones, and demarcated plot frontages.
              </p>
            </div>
          </div>
        </div>

        {/* Dedicated Editorial Feature Card: Senior Citizen Sit-outs (Unobstructed 16:10 Render) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E2DFD7] rounded-sm overflow-hidden mb-12">
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#15271F] group">
            <img
              src={PROJECT_RENDERS.seniorCitizenSitouts}
              alt="TRIIVANTA GOLD actual render of the Senior Citizen Sit-outs cobblestone plaza with ornate benches, flowering planters, pergolas, and palm trees"
              className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <button
              type="button"
              onClick={() => setLightboxIndex(2)}
              aria-label="Inspect full-size Senior Citizen Sit-outs render"
              className="absolute top-4 right-4 z-10 px-3 py-2 bg-[#0D1A14]/75 hover:bg-[#15271F] border border-white/25 rounded-sm text-[11px] uppercase tracking-[0.14em] text-white font-medium inline-flex items-center gap-1.5 backdrop-blur-sm transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#F2D99B]" />
              <span className="hidden sm:inline">View Full Render</span>
            </button>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between bg-white">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#7A5612] font-semibold mb-3">
                <span>Multigenerational Living</span>
                <span aria-hidden="true">·</span>
                <span>Actual Project Render</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#15271F] leading-tight">
                Senior Citizen Sit-outs &amp; Wellness Court
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#2D3933] leading-relaxed">
                A serene cobblestone courtyard designed for unhurried mornings and evening
                conversations—shaded by frangipani and royal palm canopies, lined with ornate
                timber and wrought-iron benches, flowering beds, vintage lamp posts, and covered
                pergola walkways.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E6E3DB] flex flex-wrap items-center justify-between gap-3 text-xs text-[#2D3933]">
              <span className="font-medium text-[#15271F]">
                Step-free paved plaza · Shaded seating · Park-side serenity
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(2)}
                className="font-semibold text-[#7A5612] hover:text-[#5C3F0B] underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Inspect full render
              </button>
            </div>
          </div>
        </div>

        {/* Clean 3-Column Editorial Infrastructure Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[#DCD8CE]">
          {utilityPillars.map((item) => (
            <div key={item.index} className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-[#7A5612] tabular-nums">
                  {item.index}
                </span>
                <span className="font-mono text-[11px] text-[#2D3933] tabular-nums">
                  {item.kicker}
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#15271F]">{item.title}</h3>
              <p className="text-sm text-[#2D3933] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      <RenderLightbox
        items={AMENITY_RENDERS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
};
