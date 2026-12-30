'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronDown, CalendarDays } from 'lucide-react';
import type { FlowMode, AvailableYear, TradeStrings } from '@/lib/trade/types';
import type { BasemapId } from '@/lib/maps/basemaps';
import { BasemapSwitcher } from '@/components/maps/BasemapSwitcher';
import { BackToHome } from '@/components/back-to-home';
import {
  SegmentedControlRoot,
  SegmentedControlList,
  SegmentedControlIndicator,
  SegmentedControlTab,
} from '@/components/ui/segmented-control';

type ControlsProps = {
  lang: 'de' | 'en';
  year: number;
  flowMode: FlowMode;
  basemap: BasemapId;
  selectedCountry: number | null;
  onYearChange: (year: number) => void;
  onFlowModeChange: (mode: FlowMode) => void;
  onBasemapChange: (basemap: BasemapId) => void;
  onBack: () => void;
  strings: TradeStrings;
};

const AVAILABLE_YEARS: AvailableYear[] = [
  { year: 2024, label: '2024' },
  { year: 2023, label: '2023' },
  { year: 2022, label: '2022' },
  { year: 2021, label: '2021' },
  { year: 2020, label: '2020' },
  { year: 2019, label: '2019' },
];

export function Controls({
  lang,
  year,
  flowMode,
  basemap,
  selectedCountry,
  onYearChange,
  onFlowModeChange,
  onBasemapChange,
  onBack,
  strings,
}: ControlsProps) {
  const [yearOpen, setYearOpen] = useState(false);

  const currentYear = AVAILABLE_YEARS.find((y) => y.year === year);

  return (
    <>
      {/* Top-left: Home button + contextual Back to World button */}
      <div
        className="trade-stagger-enter fixed left-4 top-4 z-[150] flex items-center gap-2 sm:left-6 sm:top-6"
        data-stagger="0"
      >
        <BackToHome
          href={`/${lang}`}
          label={strings.backToOverview}
          variant="glass"
        />
        {selectedCountry !== null && (
          <button
            onClick={onBack}
            className="trade-glass flex h-9 cursor-pointer items-center gap-1 rounded-full px-3.5 text-[13px] font-medium text-[#2b3138] transition-[transform,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-white/90 active:scale-[0.97]"
            aria-label={strings.backToWorld}
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            <span>{strings.world}</span>
          </button>
        )}
      </div>

      {/* Top-center: Flow mode segmented control */}
      <div
        className="trade-fade-enter fixed left-1/2 top-16 z-[150] -translate-x-1/2 md:top-6"
        data-stagger="1"
      >
        <SegmentedControlRoot
          value={flowMode}
          onValueChange={(mode) => onFlowModeChange(mode as FlowMode)}
        >
          <SegmentedControlList>
            <SegmentedControlIndicator />
            <SegmentedControlTab value="export">{strings.exports}</SegmentedControlTab>
            <SegmentedControlTab value="import">{strings.imports}</SegmentedControlTab>
          </SegmentedControlList>
        </SegmentedControlRoot>
      </div>

      {/* Top-right: Basemap switcher + Year selector */}
      <div
        className="trade-stagger-enter fixed right-4 top-4 z-[150] flex items-center gap-2 sm:right-6 sm:top-6"
        data-stagger="2"
      >
        <BasemapSwitcher
          value={basemap}
          onChange={onBasemapChange}
          lang={lang}
          variant="glass"
          align="end"
        />

        <div className="relative">
          <button
            onClick={() => setYearOpen((v) => !v)}
            className="trade-glass flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium text-[#2b3138] transition-[transform,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-white/90 active:scale-[0.97]"
            aria-haspopup="listbox"
            aria-expanded={yearOpen}
            aria-label={`${strings.yearLabel} ${year}`}
          >
            <CalendarDays className="size-3.5 text-[#52606d]" aria-hidden="true" />
            <span className="tabular-nums">{currentYear?.label ?? String(year)}</span>
            <ChevronDown className="size-3.5 text-[#6b7480]" aria-hidden="true" />
          </button>

          {yearOpen && (
            <>
              <button
                className="fixed inset-0 z-40 cursor-default"
                aria-hidden="true"
                onClick={() => setYearOpen(false)}
              />
              <ul
                className="trade-glass trade-dropdown absolute right-0 top-full z-50 mt-2 min-w-[130px] overflow-hidden rounded-xl bg-white/90 p-1.5"
                role="listbox"
                aria-label={strings.selectYear}
              >
                {AVAILABLE_YEARS.map((y) => (
                  <li key={y.year} role="option" aria-selected={y.year === year}>
                    <button
                      onClick={() => {
                        onYearChange(y.year);
                        setYearOpen(false);
                      }}
                      className={`block w-full cursor-pointer rounded-lg px-3 py-1.5 text-left text-[13px] tabular-nums transition-colors ${
                        y.year === year
                          ? 'bg-black/[0.06] font-semibold text-[#111519]'
                          : 'font-medium text-[#3a4149] hover:bg-black/[0.03]'
                      }`}
                    >
                      {y.label}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </>
  );
}