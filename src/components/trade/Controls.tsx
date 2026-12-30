'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronDown, CalendarDays } from 'lucide-react';
import type { FlowMode, AvailableYear, TradeStrings } from '@/lib/trade/types';
import {
  SegmentedControlRoot,
  SegmentedControlList,
  SegmentedControlIndicator,
  SegmentedControlTab,
} from '@/components/ui/segmented-control';

type ControlsProps = {
  year: number;
  flowMode: FlowMode;
  selectedCountry: number | null;
  onYearChange: (year: number) => void;
  onFlowModeChange: (mode: FlowMode) => void;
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
  year,
  flowMode,
  selectedCountry,
  onYearChange,
  onFlowModeChange,
  onBack,
  strings,
}: ControlsProps) {
  const [yearOpen, setYearOpen] = useState(false);

  const currentYear = AVAILABLE_YEARS.find((y) => y.year === year);

  return (
    <>
      {/* Top-left: Back button (when a country is selected) */}
      {selectedCountry !== null && (
        <button
          onClick={onBack}
          className="trade-glass trade-stagger-enter fixed left-6 top-6 z-[150] flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium text-[#2b3138] transition-colors hover:bg-white/90"
          aria-label={strings.backToWorld}
          data-stagger="0"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          {strings.world}
        </button>
      )}

      {/* Top-center: Flow mode segmented control */}
      <div
        className="trade-fade-enter fixed left-1/2 top-6 z-[150] -translate-x-1/2"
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

      {/* Top-right: Year selector */}
      <div className="trade-stagger-enter fixed right-6 top-6 z-[150]" data-stagger="2">
        <button
          onClick={() => setYearOpen((v) => !v)}
          className="trade-glass flex h-9 items-center gap-2 rounded-full px-4 text-[13px] font-medium text-[#2b3138] transition-colors hover:bg-white/90"
          aria-haspopup="listbox"
          aria-expanded={yearOpen}
          aria-label={`${strings.yearLabel} ${year}`}
        >
          <CalendarDays className="size-4" aria-hidden="true" />
          {currentYear?.label ?? String(year)}
          <ChevronDown className="size-3.5" aria-hidden="true" />
        </button>

        {yearOpen && (
          <>
            <button
              className="fixed inset-0 z-40 cursor-default"
              aria-hidden="true"
              onClick={() => setYearOpen(false)}
            />
            <ul
              className="trade-glass trade-dropdown absolute right-0 top-full mt-2 z-50 min-w-[150px] overflow-hidden rounded-xl p-1.5"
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
                    className={`block w-full rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
                      y.year === year
                        ? 'bg-black/[0.05] font-semibold text-[#111519]'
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
    </>
  );
}