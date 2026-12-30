import React, { useState, useMemo } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Search, Compass } from 'lucide-react';
import {
  SANCTIONED_PLOTS,
  AREA_STATEMENT,
  TOWNSHIP_VISION,
  SanctionedPlot,
} from '../data/rera';

interface LivingCollectionsProps {
  onSelectOption: (option: string) => void;
}

type CategoryFilter = 'all' | 'compact' | 'standard' | 'grand' | 'signature';

export const LivingCollections: React.FC<LivingCollectionsProps> = ({ onSelectOption }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [unit, setUnit] = useState<'sqft' | 'sqm'>('sqft');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPlotNo, setSelectedPlotNo] = useState<string>('32');

  const selectedPlot = useMemo(
    () => SANCTIONED_PLOTS.find((p) => p.plotNo === selectedPlotNo) || SANCTIONED_PLOTS[0],
    [selectedPlotNo]
  );

  const filteredPlots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SANCTIONED_PLOTS.filter((plot) => {
      const matchesCat = filter === 'all' || plot.category === filter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        `plot ${plot.plotNo}`.toLowerCase().includes(q) ||
        plot.plotNo.toLowerCase().includes(q) ||
        plot.plotType.toLowerCase().includes(q) ||
        plot.facing.toLowerCase().includes(q) ||
        plot.dimensionsFeet.toLowerCase().includes(q) ||
        plot.frontageRoad.toLowerCase().includes(q) ||
        String(plot.areaSqft).includes(q)
      );
    });
  }, [filter, searchQuery]);

  const countByCategory = (cat: SanctionedPlot['category']) =>
    SANCTIONED_PLOTS.filter((p) => p.category === cat).length;

  const summaryBands: Array<{
    id: SanctionedPlot['category'];
    index: string;
    title: string;
    subTypes: string;
    rangeSqft: string;
    rangeSqm: string;
    positioningNote: string;
    count: number;
  }> = [
    {
      id: 'compact',
      index: '01',
      title: 'Classic & Executive',
      subTypes: 'Compact Residential Plots',
      rangeSqft: '1,181 – 1,980 Sq.Ft.',
      rangeSqm: '137.40 – 207.35 Sq.Mt.',
      positioningNote: 'Allotment shared on site visit',
      count: countByCategory('compact'),
    },
    {
      id: 'standard',
      index: '02',
      title: 'Premium & Grand',
      subTypes: 'Mid-to-Large Family Plots',
      rangeSqft: '2,012 – 2,600 Sq.Ft.',
      rangeSqm: '183.24 – 241.48 Sq.Mt.',
      positioningNote: 'Park & avenue options · On visit',
      count: countByCategory('standard'),
    },
    {
      id: 'grand',
      index: '03',
      title: 'Elite Boulevard Plots',
      subTypes: "40' × 80' Park & Avenue Plots",
      rangeSqft: '3,200 – 3,264 Sq.Ft.',
      rangeSqm: '297.19 – 298.38 Sq.Mt.',
      positioningNote: '60 Ft. main avenue · On visit',
      count: countByCategory('grand'),
    },
    {
      id: 'signature',
      index: '04',
      title: 'Signature Estates',
      subTypes: 'Plots 01–03, A-1 & A-2',
      rangeSqft: '3,861 – 4,589 Sq.Ft.',
      rangeSqm: '358.71 – 420.02 Sq.Mt.',
      positioningNote: 'Flagship boulevard frontage · On visit',
      count: countByCategory('signature'),
    },
  ];

  const filterOptions: Array<{ id: CategoryFilter; label: string }> = [
    { id: 'all', label: 'All 38 Plots' },
    { id: 'compact', label: 'Classic & Executive' },
    { id: 'standard', label: 'Premium & Grand' },
    { id: 'grand', label: 'Elite' },
    { id: 'signature', label: 'Signature Estates' },
  ];

  const handleBandCardClick = (bandId: SanctionedPlot['category']) => {
    setFilter(bandId);
    setSearchQuery('');
    setIsExpanded(true);
  };

  const handleEnquirePlot = (plot: SanctionedPlot) => {
    onSelectOption(
      `Plot ${plot.plotNo} · ${plot.plotType} (${plot.areaSqft.toLocaleString('en-IN')} Sq.Ft. · ${plot.facing} Facing · ${plot.frontageRoad})`
    );
  };

  return (
    <section
      id="collections"
      className="py-24 tg-surface-linen border-b border-[#C59F50]/35"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Folio Line */}
        <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.26em] text-[#7A5612] font-medium pb-5 mb-12 border-b border-[#C59F50]/30">
          <span>04 — Plot Schedule</span>
          <span className="font-mono text-[#3B2D25] font-normal tracking-[0.16em]">
            36 Res. + 2 Semi-Comm. (A1/A2)
          </span>
        </div>

        {/* Section Header + Expand/Collapse Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl border-l border-[#C59F50] pl-5 sm:pl-6">
            <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] font-medium text-[#7A5612] mb-2.5">
              Sanctioned Plot Inventory · {AREA_STATEMENT.totalPlots} Exclusive Plots
            </p>
            <h2 className="font-display font-medium text-[26px] sm:text-[32px] lg:text-[35px] text-[#1A120E] leading-[1.18] tracking-[0.05em] uppercase text-balance">
              Phase 1 Plot Ledger &amp; Site Visit Selector
            </h2>
            <p className="mt-4 text-[#3B2D25] text-[13.5px] sm:text-[14px] leading-[1.82]">
              Totaling{' '}
              <span className="font-mono font-semibold text-[#1A120E] tabular-nums">
                {AREA_STATEMENT.plottedAreaSqm.toLocaleString()} Sq.Mt.
              </span>{' '}
              across Plots 01–36, A-1 &amp; A-2. Shortlist your preferred plot dimensions, facing,
              and boulevard frontage below, then book a private guided site visit for direct
              promoter terms and live on-ground inspection.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-controls="plot-schedule-panel"
            className="px-6 py-3 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#FAF5EA] bg-[#190F0B] hover:bg-[#2B1B14] border border-[#C59F50]/50 active:scale-[0.98] inline-flex items-center justify-center gap-2.5 transition-all whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            <span>{isExpanded ? 'Hide Plot Schedule' : 'Expand All 38 Plots'}</span>
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#E6C67E]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#E6C67E]" />
            )}
          </button>
        </div>

        {/* Always-Visible 4 Architectural Size-Band Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {summaryBands.map((band) => {
            const isSelected = isExpanded && filter === band.id;
            return (
              <button
                type="button"
                key={band.id}
                onClick={() => handleBandCardClick(band.id)}
                className={`text-left p-6 border transition-all cursor-pointer flex flex-col justify-between min-h-[204px] ${
                  isSelected
                    ? 'bg-[#190F0B] text-[#FAF5EA] border-[#C59F50]'
                    : 'bg-[#FFFDF8] text-[#1A120E] border-[#C59F50]/35 hover:border-[#7A5612]'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      isSelected ? 'text-[#E6C67E]' : 'text-[#7A5612]'
                    }`}
                  >
                    {band.index}
                  </span>
                  <span
                    className={`font-mono tabular-nums ${
                      isSelected ? 'text-[#E9DEC7]' : 'text-[#3B2D25]'
                    }`}
                  >
                    {band.count} Plots
                  </span>
                </div>

                <div className="mt-5">
                  <h3
                    className={`font-editorial text-[23px] font-medium tracking-[0.01em] ${
                      isSelected ? 'text-[#FAF5EA]' : 'text-[#1A120E]'
                    }`}
                  >
                    {band.title}
                  </h3>
                  <div
                    className={`text-xs mt-0.5 ${
                      isSelected ? 'text-[#E2D4BA]' : 'text-[#3B2D25]'
                    }`}
                  >
                    {band.subTypes}
                  </div>
                  <div
                    className={`mt-3 font-mono text-xs font-semibold tabular-nums ${
                      isSelected ? 'text-[#F2D99B]' : 'text-[#1A120E]'
                    }`}
                  >
                    {band.rangeSqft}
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] font-medium ${
                      isSelected ? 'text-[#E6C67E]' : 'text-[#7A5612]'
                    }`}
                  >
                    {band.positioningNote}
                  </div>
                </div>

                <div
                  className={`mt-5 pt-3 border-t flex items-center justify-between text-xs font-medium ${
                    isSelected
                      ? 'border-[#C59F50]/30 text-[#FAF5EA]'
                      : 'border-[#E6DAC3] text-[#1A120E]'
                  }`}
                >
                  <span>Inspect plots</span>
                  <ArrowUpRight
                    className={`w-3.5 h-3.5 ${isSelected ? 'text-[#E6C67E]' : 'text-[#7A5612]'}`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Plot Shortlist & Site Visit Bar (Always Accessible) */}
        <div className="bg-[#FFFDF8] border border-[#C59F50]/40 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Selector & Positioning Tiers (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#7A5612]">
                <Compass className="w-4 h-4 shrink-0" />
                <span>Interactive Plot Shortlist for Your Site Visit</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="plot-estimator-select"
                    className="block text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1A120E] mb-2"
                  >
                    Select Plot Number
                  </label>
                  <select
                    id="plot-estimator-select"
                    value={selectedPlotNo}
                    onChange={(e) => setSelectedPlotNo(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF6EE] border border-[#C59F50]/45 text-[#1A120E] text-sm font-medium focus:border-[#7A5612] focus:outline-none"
                  >
                    {SANCTIONED_PLOTS.map((plot) => (
                      <option key={plot.plotNo} value={plot.plotNo}>
                        Plot {plot.plotNo} — {plot.plotType} ({plot.areaSqft.toLocaleString('en-IN')}{' '}
                        Sq.Ft. · {plot.facing})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-3 bg-[#FAF6EE] border border-[#C59F50]/30 flex flex-col justify-center">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#5C3F0B]">
                    Plot Profile
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#1A120E] mt-0.5">
                    {selectedPlot.plotType} · {selectedPlot.facing} Facing ·{' '}
                    <span className="font-mono">{selectedPlot.dimensionsFeet}</span>
                  </span>
                  <span className="text-[11px] text-[#3B2D25] mt-0.5">
                    {selectedPlot.frontageRoad}
                  </span>
                </div>
              </div>

              {/* Plot Positioning Categories */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {TOWNSHIP_VISION.positioningTiers.map((tier) => (
                  <div
                    key={tier.label}
                    className="px-3.5 py-2.5 bg-[#FAF6EE] border border-[#C59F50]/25"
                  >
                    <div className="text-xs font-semibold text-[#1A120E]">{tier.label}</div>
                    <div className="text-[11px] font-medium text-[#7A5612] mt-0.5">
                      {tier.subtitle}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Selected Plot Site-Visit Card (5 cols) */}
            <div className="lg:col-span-5 tg-surface-espresso text-[#FAF5EA] border border-[#C59F50]/45 p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#E6C67E]">
                  <span>{`Plot ${selectedPlot.plotNo} · ${selectedPlot.plotType}`}</span>
                  <span className="font-mono tabular-nums">{selectedPlot.facing} Facing</span>
                </div>

                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-sans text-[30px] font-medium text-[#FAF5EA] tracking-[0.02em] tabular-nums">
                    {`${selectedPlot.areaSqft.toLocaleString('en-IN')} Sq.Ft.`}
                  </span>
                  <span className="font-mono text-[11px] text-[#E6C67E] tabular-nums">
                    {`(${selectedPlot.areaSqm.toFixed(2)} Sq.Mt.)`}
                  </span>
                </div>

                <div className="mt-2 text-[12px] text-[#E9DEC7] leading-relaxed">
                  {selectedPlot.frontageRoad} · Allotment terms &amp; walkthrough scheduled in
                  person during your guided site visit.
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleEnquirePlot(selectedPlot)}
                  className="w-full py-3 px-5 text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#190F0B] bg-gradient-to-r from-[#E6C67E] via-[#F2D99B] to-[#D4AF5A] hover:brightness-105 inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>{`Book Guided Visit for Plot ${selectedPlot.plotNo}`}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#190F0B]" />
                </button>
                <p className="text-[11px] text-[#DED0B6] leading-relaxed">
                  Walk the actual plot boundaries, inspect road widths, and receive direct promoter
                  allotment terms on ground.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Full 38-Plot Ledger (Always Mounted in Semantic HTML for SEO & AEO Crawlers) */}
        <div
          id="plot-schedule-panel"
          inert={!isExpanded}
          className={
            isExpanded ? 'mt-10 pt-8 border-t border-[#C59F50]/35 space-y-6' : 'sr-only'
          }
        >
          {/* Filter Bar + Search + Unit Switcher */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {filterOptions.map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setFilter(opt.id)}
                  className={`min-h-[44px] px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                    filter === opt.id
                      ? 'bg-[#190F0B] text-[#FAF5EA] border-[#190F0B]'
                      : 'bg-[#FFFDF8] text-[#3B2D25] border-[#C59F50]/30 hover:border-[#7A5612] hover:text-[#1A120E]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Live Search Input */}
              <div className="relative flex-1 sm:flex-initial min-w-[240px]">
                <Search className="w-3.5 h-3.5 text-[#5C3F0B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Plot, Facing, Type, Sq.Ft..."
                  className="w-full min-h-[44px] pl-9 pr-3 py-2 text-xs bg-[#FFFDF8] border border-[#C59F50]/40 text-[#1A120E] placeholder-[#6B5A4E] focus:border-[#7A5612] focus:outline-none"
                />
              </div>

              {/* Unit Switcher */}
              <div className="inline-flex items-center p-1 bg-[#FFFDF8] border border-[#C59F50]/40 shrink-0">
                <button
                  type="button"
                  onClick={() => setUnit('sqft')}
                  className={`min-h-[44px] min-w-[56px] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    unit === 'sqft'
                      ? 'bg-[#190F0B] text-[#FAF5EA]'
                      : 'text-[#3B2D25] hover:text-[#1A120E]'
                  }`}
                >
                  Sq.Ft.
                </button>
                <button
                  type="button"
                  onClick={() => setUnit('sqm')}
                  className={`min-h-[44px] min-w-[56px] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    unit === 'sqm'
                      ? 'bg-[#190F0B] text-[#FAF5EA]'
                      : 'text-[#3B2D25] hover:text-[#1A120E]'
                  }`}
                >
                  Sq.Mt.
                </button>
              </div>
            </div>
          </div>

          {/* Clean Brochure-Styled Data Table */}
          <div className="border border-[#C59F50]/40 bg-[#FFFDF8] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#190F0B] text-[10px] uppercase tracking-[0.18em] text-[#E6C67E]">
                    <th className="py-3 px-4 font-semibold">Plot No.</th>
                    <th className="py-3 px-4 font-semibold">Type</th>
                    <th className="py-3 px-4 font-semibold">
                      Dimensions ({unit === 'sqft' ? 'Feet' : 'Meters'})
                    </th>
                    <th className="py-3 px-4 font-semibold">
                      Area ({unit === 'sqft' ? 'Sq.Ft.' : 'Sq.Mt.'})
                    </th>
                    <th className="py-3 px-4 font-semibold">Facing</th>
                    <th className="py-3 px-4 font-semibold">Road Frontage</th>
                    <th className="py-3 px-4 font-semibold">Allotment Details</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6DAC3] text-[12px]">
                  {filteredPlots.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        className="py-10 px-5 text-center text-xs text-[#3B2D25]"
                      >
                        No plots match “{searchQuery}”. Try searching by plot number (e.g. 32,
                        A-1), facing (East, West, North), or type (Elite, Grand, Classic).
                      </td>
                    </tr>
                  ) : (
                    filteredPlots.map((plot) => {
                      const isShortlistActive = plot.plotNo === selectedPlotNo;
                      return (
                        <tr
                          key={plot.plotNo}
                          onClick={() => setSelectedPlotNo(plot.plotNo)}
                          className={`transition-colors cursor-pointer ${
                            isShortlistActive ? 'bg-[#F3EBDE]' : 'hover:bg-[#FAF6EE]'
                          }`}
                        >
                          <td className="py-3 px-4 font-display text-[14px] font-semibold text-[#1A120E] tracking-[0.04em] tabular-nums whitespace-nowrap">
                            {`Plot ${plot.plotNo}`}
                          </td>
                          <td className="py-3.5 px-4 text-xs font-medium text-[#1A120E] whitespace-nowrap">
                            {plot.plotType}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs text-[#3B2D25] tabular-nums whitespace-nowrap">
                            {unit === 'sqft' ? plot.dimensionsFeet : plot.sizeMeters}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[#1A120E] tabular-nums whitespace-nowrap">
                            {unit === 'sqft'
                              ? `${plot.areaSqft.toLocaleString('en-IN')} Sq.Ft.`
                              : `${plot.areaSqm.toFixed(2)} Sq.Mt.`}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-[#3B2D25] whitespace-nowrap">
                            {plot.facing}
                          </td>
                          <td className="py-3.5 px-4 text-xs text-[#3B2D25] whitespace-nowrap">
                            {plot.frontageRoad}
                          </td>
                          <td className="py-3.5 px-4 text-xs font-medium text-[#7A5612] whitespace-nowrap">
                            On Site Visit
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedPlotNo(plot.plotNo);
                                handleEnquirePlot(plot);
                              }}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A120E] hover:text-[#7A5612] transition-colors cursor-pointer"
                            >
                              <span>Book Visit</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#7A5612]" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-3.5 bg-[#FAF6EE] border-t border-[#C59F50]/35 flex flex-wrap items-center justify-between gap-3 text-xs text-[#3B2D25]">
              <span>
                Showing <strong className="text-[#1A120E]">{filteredPlots.length}</strong> of{' '}
                {AREA_STATEMENT.totalPlots} Phase 1 plots · Click any row to shortlist for your
                guided site visit
              </span>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                className="min-h-[44px] py-2 -my-2 font-semibold text-[#1A120E] hover:text-[#7A5612] inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Collapse Plot Schedule</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
