import React, { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { PROJECT_RENDERS } from '../data/rera';
import { RenderLightbox, LightboxRenderItem } from './RenderLightbox';

interface GrandEntranceSpotlightProps {
  onOpenVipModal: () => void;
}

const ENTRANCE_METRICS = [
  {
    value: '18.0 M',
    label: 'Wide Grand Arrival Boulevard',
  },
  {
    value: '24×7',
    label: 'Manned Gate & Boom Barriers',
  },
  {
    value: '360°',
    label: 'Perimeter Compound Security',
  },
];

const GALLERY_ITEMS: LightboxRenderItem[] = [
  {
    src: PROJECT_RENDERS.mainEntranceSunset,
    width: 1600,
    height: 1065,
    title: '100-Foot Grand Entrance — Sunset View',
    subtitle:
      'Artistic architectural render featuring classical fluted pillars, central TRIIVANTA GOLD totem, paved arrival roundabout, guardhouse, and royal palm backdrop.',
    alt: 'TRIIVANTA GOLD actual sunset render of the 100-foot grand entrance with sculpted classical pillars, TRIIVANTA GOLD monolith totem, security guardhouse, roundabout, and palm trees',
  },
  {
    src: PROJECT_RENDERS.mainRoadDay,
    width: 1440,
    height: 810,
    title: '60 Ft. Main Boulevard — Day View',
    subtitle:
      'Divided palm-lined main avenue with central floral median, twin-arm LED street lighting, paver footpaths, and demarcated residential plots.',
    alt: 'TRIIVANTA GOLD actual day render of the wide divided main road with royal palm trees, floral central median, LED streetlights, paver walkways, and green demarcated plots',
  },
  {
    src: PROJECT_RENDERS.kidsPlayZone,
    width: 1440,
    height: 810,
    title: 'Kids Play Zone & Central Park Lawn',
    subtitle:
      'Dedicated fenced play arena with soft rubberized flooring, swings, slides, climbing frame, sandpit, and open central lawn views.',
    alt: 'TRIIVANTA GOLD actual render of the fenced Kids Play Zone with swings, slides, sandpit, colorful soft flooring, palm trees, and manicured central lawn',
  },
  {
    src: PROJECT_RENDERS.seniorCitizenSitouts,
    width: 1440,
    height: 810,
    title: 'Senior Citizen Sit-outs & Wellness Court',
    subtitle:
      'Shaded cobblestone seating plaza lined with ornate benches, flowering planters, pergolas, and calm palm-shaded lawns.',
    alt: 'TRIIVANTA GOLD actual render of the Senior Citizen Sit-outs courtyard with wooden and wrought-iron benches, cobblestone paving, flowering shrubs, pergolas, and palm trees',
  },
];

export const GrandEntranceSpotlight: React.FC<GrandEntranceSpotlightProps> = ({
  onOpenVipModal,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      id="grand-entrance"
      className="py-16 sm:py-24 bg-[#140B08] text-[#FAF5EA] border-b border-[#C59F50]/30"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        {/* Brochure Page 5 Inspired Horizontal Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative Column with Gold Vertical Rule (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-7">
            <div className="border-l border-[#C59F50] pl-6 sm:pl-7">
              <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] text-[#E9CD88] font-medium block mb-3">
                Arrival in Stature · 100-Foot Gateway
              </span>
              <h2 className="font-display text-[28px] sm:text-[35px] lg:text-[38px] text-[#FAF5EA] uppercase font-medium tracking-[0.05em] leading-[1.16] text-balance">
                An Entrance That Commands Presence
              </h2>
              <p className="mt-5 text-[#EFE7D8] text-[13.5px] sm:text-[14px] leading-[1.82] font-normal">
                Designed as an unmistakable architectural threshold along the proposed 24-meter link
                corridor, the 100-foot gated arrival plaza welcomes residents through classical
                fluted colonnades, the illuminated TRIIVANTA GOLD totem, a sculpted central
                roundabout, 24×7 manned security cabin with boom barriers, and a lush palm-lined
                18.0 m arrival boulevard.
              </p>
            </div>

            {/* Horizontal Gold-Ruled Metrics matching Brochure Page 5 */}
            <div className="pt-6 border-t border-[#C59F50]/40 grid grid-cols-3 gap-4 sm:gap-6">
              {ENTRANCE_METRICS.map((metric) => (
                <div key={metric.value}>
                  <span className="font-sans text-[27px] font-medium text-[#E9CD88] tracking-[0.03em] tabular-nums block whitespace-nowrap">
                    {metric.value}
                  </span>
                  <span className="mt-1 text-[10px] sm:text-[10.5px] uppercase tracking-[0.12em] text-[#EFE7D8]/90 leading-snug font-medium block">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenVipModal}
                className="px-6 py-3 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#160D09] bg-gradient-to-r from-[#F0D594] via-[#D8B464] to-[#E9CD88] hover:brightness-105 active:scale-[0.98] rounded-sm transition-all duration-200 inline-flex items-center gap-2.5 whitespace-nowrap cursor-pointer"
              >
                <span>Experience It In Person</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#160D09]" />
              </button>
            </div>
          </div>

          {/* Right Unobstructed Actual Sunset Render Frame (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2px] border border-[#C59F50]/45 bg-[#0D0705] shadow-2xl">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="group relative block w-full text-left cursor-pointer"
                aria-label="Inspect full-size 100-foot grand entrance render"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={PROJECT_RENDERS.mainEntranceSunset}
                    srcSet={`${PROJECT_RENDERS.mainEntranceSunsetMobile} 900w, ${PROJECT_RENDERS.mainEntranceSunset} 1600w`}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    width={1600}
                    height={1065}
                    loading="lazy"
                    decoding="async"
                    alt="TRIIVANTA GOLD actual sunset render of the 100-foot grand entrance with sculpted classical pillars, TRIIVANTA GOLD monolith totem, security guardhouse, roundabout, and royal palm trees"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="absolute top-4 right-4 px-3 py-2 bg-[#140B08]/80 hover:bg-[#140B08] border border-[#C59F50]/55 rounded-sm text-[11px] uppercase tracking-[0.14em] text-[#FAF5EA] font-medium inline-flex items-center gap-1.5 backdrop-blur-sm transition-colors">
                  <Maximize2 className="w-3.5 h-3.5 text-[#E9CD88]" />
                  <span className="hidden sm:inline">View Full Render</span>
                </span>
              </button>
              <div className="px-5 py-3 bg-[#1B100C] border-t border-[#C59F50]/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-[#EFE7D8]">
                <span className="tracking-wide">
                  100 Ft. Grand Entrance · Classical Pillars, Roundabout &amp; Palms
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E9CD88]">
                  Artistic Architectural Render · Sunset View
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Brochure Folio Marker */}
        <div className="mt-10 pt-4 border-t border-[#C59F50]/20 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.24em] text-[#E9CD88]/85">
          <span className="hidden sm:inline">Proposed 24m Link Corridor</span>
          <span>Grand Arrival — 02</span>
        </div>
      </div>

      <RenderLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
};
