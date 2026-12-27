import React, { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { PROJECT_RENDERS } from '../data/rera';
import { RenderLightbox, LightboxRenderItem } from './RenderLightbox';

interface GrandEntranceSpotlightProps {
  onOpenVipModal: () => void;
}

const ENTRANCE_PILLARS = [
  {
    index: '01',
    title: '100 Ft. Monumental Span',
    detail:
      'An unusually wide, dignified gateway off the proposed 24-meter Road designed for effortless arrival and an unmistakable estate presence.',
  },
  {
    index: '02',
    title: 'Sculpted Pillars & Signature Totem',
    detail:
      'Fluted stone-clad columns, an illuminated TRIIVANTA GOLD arrival monolith, paved roundabout court, and gated guardhouse for 24×7 access control.',
  },
  {
    index: '03',
    title: 'Exquisite Palm Backdrop',
    detail:
      'Mature swaying palms frame the sunset gateway and draw every homecoming straight onto the divided 60-foot main boulevard.',
  },
];

const GALLERY_ITEMS: LightboxRenderItem[] = [
  {
    src: PROJECT_RENDERS.mainEntranceSunset,
    title: '100-Foot Grand Entrance — Sunset View',
    subtitle: 'Actual project render featuring sculpted columns, central TRIIVANTA GOLD totem, paved arrival roundabout, guardhouse, and royal palm backdrop.',
    alt: 'TRIIVANTA GOLD actual sunset render of the 100-foot grand entrance with sculpted classical pillars, TRIIVANTA GOLD monolith totem, security guardhouse, roundabout, and palm trees',
  },
  {
    src: PROJECT_RENDERS.mainRoadDay,
    title: '60 Ft. Main Boulevard — Day View',
    subtitle: 'Divided palm-lined main avenue with central floral median, twin-arm LED street lighting, paver footpaths, and demarcated residential plots.',
    alt: 'TRIIVANTA GOLD actual day render of the wide divided main road with royal palm trees, floral central median, LED streetlights, paver walkways, and green demarcated plots',
  },
  {
    src: PROJECT_RENDERS.kidsPlayZone,
    title: 'Kids Play Zone & Central Park Lawn',
    subtitle: 'Dedicated fenced play arena with soft rubberized flooring, swings, slides, climbing frame, sandpit, and open central lawn views.',
    alt: 'TRIIVANTA GOLD actual render of the fenced Kids Play Zone with swings, slides, sandpit, colorful soft flooring, palm trees, and manicured central lawn',
  },
  {
    src: PROJECT_RENDERS.seniorCitizenSitouts,
    title: 'Senior Citizen Sit-outs & Wellness Court',
    subtitle: 'Shaded cobblestone seating plaza lined with ornate benches, flowering planters, pergolas, and calm palm-shaded lawns.',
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
      className="py-20 lg:py-28 bg-[#15271F] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Editorial Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.2em] text-[#F2D99B] font-semibold block mb-4">
              Signature Architectural USP · Actual Project Render
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white font-medium tracking-tight leading-[1.1] text-balance">
              The 100-Foot <span className="italic text-[#F2D99B]">Grand Entrance</span>.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-white/95 text-sm sm:text-base leading-relaxed font-normal">
              A rare first impression on Sultanpur Road—where sculpted pillars, the signature
              TRIIVANTA GOLD monolith, and a paved roundabout rise against a backdrop of swaying
              palm trees at sunset.
            </p>
          </div>
        </div>

        {/* Full-Width Panoramic Actual Project Render */}
        <div className="relative overflow-hidden rounded-sm border border-white/15 bg-[#0E1B15]">
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="group relative block w-full text-left cursor-pointer"
            aria-label="Inspect full-size 100-foot grand entrance render"
          >
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src={PROJECT_RENDERS.mainEntranceSunset}
                alt="TRIIVANTA GOLD actual sunset render of the 100-foot grand entrance with sculpted classical pillars, TRIIVANTA GOLD monolith totem, security guardhouse, roundabout, and royal palm trees"
                className="w-full h-full object-cover object-center group-hover:scale-[1.015] transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="absolute top-4 right-4 px-3 py-2 bg-[#0D1A14]/75 hover:bg-[#15271F] border border-white/25 rounded-sm text-[11px] uppercase tracking-[0.14em] text-white font-medium inline-flex items-center gap-1.5 backdrop-blur-sm transition-colors">
              <Maximize2 className="w-3.5 h-3.5 text-[#F2D99B]" />
              <span className="hidden sm:inline">View Full Render</span>
            </span>
          </button>
          <div className="px-5 py-3.5 bg-[#101F18] border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-white/95">
            <span className="tracking-wide">
              100 Ft. Grand Entrance · Sculpted Pillars, Roundabout &amp; Palm Avenue
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2D99B]">
              Actual Project Render · Sunset View
            </span>
          </div>
        </div>

        {/* 3-Column Architectural Specification Highlights + Quiet CTA */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/15">
          {ENTRANCE_PILLARS.map((item) => (
            <div key={item.index} className="flex flex-col">
              <span className="font-mono text-xs tracking-[0.18em] text-[#F2D99B] mb-3">
                {item.index}
              </span>
              <h3 className="font-display text-2xl text-white font-medium tracking-tight mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm text-white/95 leading-relaxed font-normal">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 text-xs uppercase tracking-[0.16em] text-white/95">
            <span>
              Gateway Span: <strong className="text-white font-mono">100 FT</strong>
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>
              Main Avenue: <strong className="text-white font-mono">60 FT (18M)</strong>
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>
              Security: <strong className="text-white font-mono">24×7 Gated</strong>
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenVipModal}
            className="self-start sm:self-auto px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold text-[#15271F] bg-white hover:bg-[#F5F4EF] active:scale-[0.98] rounded-sm transition-all duration-200 inline-flex items-center gap-2.5 whitespace-nowrap cursor-pointer"
          >
            <span>Experience It In Person</span>
            <ArrowRight className="w-4 h-4 text-[#7A5612]" />
          </button>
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
