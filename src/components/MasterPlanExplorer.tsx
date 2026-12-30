import React, { useState } from 'react';
import { AREA_STATEMENT, PROJECT_RENDERS } from '../data/rera';

export const MasterPlanExplorer: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<'layout' | 'greens' | 'utilities'>('layout');

  const planLayers = [
    {
      id: 'layout' as const,
      index: '01',
      title: 'Layout & Road Spine',
      image: PROJECT_RENDERS.mainRoadDay,
      badge: 'Artistic Architectural Render',
      alt: 'Actual day render of TRIIVANTA GOLD divided 18-meter main avenue lined with royal palms, central floral median, LED street lamps, and demarcated plots',
      summary:
        'Structured placement of all 38 freehold plots (36 residential plots 01–36 + 2 semi-commercial plots A-1 & A-2) along a divided, palm-lined 18m main entrance spine directly off Sultanpur Road, 9m internal sector roads, and a 934.86 Sq.Mt. amenities pocket (CP).',
    },
    {
      id: 'greens' as const,
      index: '02',
      title: 'Parks & Open Greens',
      image: PROJECT_RENDERS.kidsPlayZone,
      badge: 'Artistic Architectural Render',
      alt: 'Actual render of TRIIVANTA GOLD fenced Kids Play Zone and landscaped central park lawn',
      summary:
        '15.00% of the net layout (2,807.59 Sq.Mt.) dedicated to two landscaped parks—a 2,716.19 Sq.Mt. central park with kids play zone and senior citizen sit-outs plus a 91.40 Sq.Mt. pocket park—framed by evergreen avenue trees.',
    },
    {
      id: 'utilities' as const,
      index: '03',
      title: 'Underground Utilities',
      image: PROJECT_RENDERS.utilityCorridorSchematic,
      badge: 'Engineering Schematic',
      alt: 'Architectural cross-section schematic of TRIIVANTA GOLD 18.0m wide dual carriageway boulevard and underground utility corridor showing water supply pipe, concealed power cabling ducts, underground Hume pipe sewer, stormwater drain, utility trench, and green service verges',
      summary:
        '15 KL Underground Tank (U.G.T.) with 100 mm water mains, 250 mm & 450 mm RCC Hume Pipe sewerage into a 25 KLD STP, 150 mm DWC storm drains, 2 × 400 KVA transformers, and 3.00m dia rainwater harvesting pits.',
    },
  ];

  const areaRows = [
    {
      label: 'Plotted Residential Area (38 Plots)',
      area: `${AREA_STATEMENT.plottedAreaSqm.toLocaleString()} Sq.Mt.`,
      percent: AREA_STATEMENT.plottedPercent,
      width: '47.25%',
      barClass: 'bg-[#190F0B]',
    },
    {
      label: 'Road Network (18m Main & 9m Internal)',
      area: `${AREA_STATEMENT.roadAreaSqm.toLocaleString()} Sq.Mt.`,
      percent: AREA_STATEMENT.roadPercent,
      width: '32.75%',
      barClass: 'bg-[#A67F32]',
    },
    {
      label: 'Landscaped Parks (2,716.19 + 91.40 Sq.Mt.)',
      area: `${AREA_STATEMENT.greenAreaSqm.toLocaleString()} Sq.Mt.`,
      percent: AREA_STATEMENT.greenPercent,
      width: '15.00%',
      barClass: 'bg-[#5C4426]',
    },
    {
      label: 'Amenities / Commercial Pocket (CP)',
      area: `${AREA_STATEMENT.amenitiesAreaSqm.toLocaleString()} Sq.Mt.`,
      percent: AREA_STATEMENT.amenitiesPercent,
      width: '4.99%',
      barClass: 'bg-[#9E8B74]',
    },
  ];

  const currentLayer = planLayers.find((l) => l.id === activeLayer) || planLayers[0];

  return (
    <section
      id="masterplan"
      className="relative py-24 tg-surface-cream border-b border-[#C59F50]/35 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Folio Line */}
        <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.26em] text-[#7A5612] font-medium pb-5 mb-12 border-b border-[#C59F50]/30">
          <span>03 — Master Plan</span>
          <span className="font-mono text-[#3B2D25] font-normal tracking-[0.16em]">
            {AREA_STATEMENT.totalLandHectares} Ha · 4.87 Acres
          </span>
        </div>

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl border-l border-[#C59F50] pl-5 sm:pl-6">
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] font-medium text-[#7A5612] mb-2.5">
              Master Planning &amp; Proportions
            </p>
            <h2 className="font-display font-medium text-[28px] sm:text-[34px] lg:text-[38px] text-[#1A120E] leading-[1.16] tracking-[0.05em] uppercase text-balance">
              Balanced Land Use Built for Openness
            </h2>
          </div>
          <p className="text-[13.5px] sm:text-[14px] text-[#3B2D25] max-w-md leading-[1.82]">
            Across 19,689 Sq.Mt. (4.87 Acres) directly off Sultanpur Road, over half the net
            enclave is reserved for wide roads, parks, and shared civic amenities.
          </p>
        </div>

        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Perspective Gallery (7 cols) */}
          <div className="lg:col-span-7 flex flex-col bg-[#FFFDF8] border border-[#C59F50]/35 overflow-hidden">
            <div className="relative flex-1 min-h-[320px] sm:min-h-[410px] bg-[#160D09] overflow-hidden flex items-center justify-center">
              <img
                src={currentLayer.image}
                width={activeLayer === 'utilities' ? 1346 : 1440}
                height={activeLayer === 'utilities' ? 745 : 810}
                loading="lazy"
                decoding="async"
                alt={currentLayer.alt}
                className={`w-full h-full transition-opacity duration-300 ${
                  activeLayer === 'utilities'
                    ? 'object-contain object-center p-2 sm:p-4 pb-12 sm:pb-14'
                    : 'object-cover object-center'
                }`}
                referrerPolicy="no-referrer"
              />
              {activeLayer !== 'utilities' && (
                <div className="absolute inset-0 bg-gradient-to-t from-[#140B08]/80 via-transparent to-transparent" />
              )}
              <div
                className={`absolute left-0 right-0 px-5 py-3.5 flex items-center justify-between text-xs text-[#FAF5EA] ${
                  activeLayer === 'utilities'
                    ? 'bottom-0 bg-[#140B08]/92 border-t border-[#C59F50]/30'
                    : 'bottom-2 bg-transparent'
                }`}
              >
                <span className="font-display font-medium text-[15px] sm:text-[17px] tracking-[0.07em] uppercase">
                  {currentLayer.index}. {currentLayer.title}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F2D99B] border border-[#C59F50]/60 bg-[#140B08]/60 px-2.5 py-1 backdrop-blur-sm">
                  {currentLayer.badge}
                </span>
              </div>
            </div>

            {/* Clean Perspective Switcher Tabs */}
            <div className="p-6 sm:p-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-b border-[#C59F50]/25 pb-5">
                {planLayers.map((layer) => {
                  const active = activeLayer === layer.id;
                  return (
                    <button
                      type="button"
                      key={layer.id}
                      onClick={() => setActiveLayer(layer.id)}
                      className={`text-left px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                        active
                          ? 'bg-[#190F0B] text-[#FAF5EA] border-[#190F0B]'
                          : 'bg-[#FAF6EE] text-[#3B2D25] border-[#C59F50]/30 hover:border-[#7A5612] hover:text-[#1A120E]'
                      }`}
                    >
                      <span
                        className={`font-mono mr-2 ${
                          active ? 'text-[#E6C67E]' : 'text-[#7A5612]'
                        }`}
                      >
                        {layer.index}
                      </span>
                      <span>{layer.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                {planLayers.map((layer) => {
                  const active = activeLayer === layer.id;
                  return (
                    <div
                      key={layer.id}
                      className={
                        active
                          ? 'text-sm text-[#1A120E] leading-relaxed'
                          : 'text-xs text-[#3B2D25] leading-relaxed pt-2.5 border-t border-[#E6DAC3]'
                      }
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#7A5612] mr-2">
                        {layer.index}. {layer.title}:
                      </span>
                      <span>{layer.summary}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Official Area Statement Ledger (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FFFDF8] border border-[#C59F50]/35 p-7 sm:p-8">
            <div>
              <div className="flex items-baseline justify-between pb-5 border-b border-[#C59F50]/35 mb-6">
                <div>
                  <span className="text-[10.5px] uppercase tracking-[0.26em] text-[#7A5612] font-medium block">
                    Area Statement
                  </span>
                  <h3 className="font-editorial text-[23px] sm:text-[26px] font-medium text-[#1A120E] tracking-[0.01em] mt-1">
                    Land Allocation Breakdown
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#5C3F0B] tabular-nums">
                  {AREA_STATEMENT.totalLandHectares} Ha
                </span>
              </div>

              {/* Clean Key Totals Grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-5 pb-6 mb-6 border-b border-[#E6DAC3]">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C3F0B] block">
                    Total Project Land
                  </span>
                  <span className="font-mono text-base font-semibold text-[#1A120E] tabular-nums mt-1 block">
                    {AREA_STATEMENT.totalLandSqm.toLocaleString()} Sq.Mt.
                  </span>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C3F0B] block">
                    Net Layout Area
                  </span>
                  <span className="font-mono text-base font-semibold text-[#1A120E] tabular-nums mt-1 block">
                    {AREA_STATEMENT.netLandAreaSqm.toLocaleString()} Sq.Mt.
                  </span>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C3F0B] block">
                    Road Widening Reserve
                  </span>
                  <span className="font-mono text-sm font-medium text-[#1A120E] tabular-nums mt-1 block">
                    {AREA_STATEMENT.roadWideningSqm} Sq.Mt.
                  </span>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#5C3F0B] block">
                    Boundary Wall (2.1m H)
                  </span>
                  <span className="font-mono text-sm font-medium text-[#1A120E] tabular-nums mt-1 block">
                    {AREA_STATEMENT.boundaryWallLengthM} RMT
                  </span>
                </div>
              </div>

              {/* Proportional Bars */}
              <div className="space-y-5">
                {areaRows.map((row) => (
                  <div key={row.label}>
                    <div className="flex items-baseline justify-between text-xs mb-2 gap-3">
                      <span className="font-medium text-[#1A120E]">{row.label}</span>
                      <span className="font-mono text-[#5C3F0B] font-semibold tabular-nums shrink-0">
                        {row.area} ({row.percent})
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#EDE4D3] overflow-hidden">
                      <div className={`h-full ${row.barClass}`} style={{ width: row.width }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E6DAC3]">
              <p className="text-[10.5px] text-[#3B2D25] text-center">
                52.75% of net area reserved for wide roads, parks &amp; shared amenities
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
