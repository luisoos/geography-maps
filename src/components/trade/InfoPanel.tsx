'use client';

import { X } from 'lucide-react';
import type { CountryTradeSummary, TradeStrings } from '@/lib/trade/types';
import { COUNTRIES_BY_CODE } from '@/lib/trade/countries';
import { formatTradeValue } from './MapTooltip';

type InfoPanelProps = {
  summary: CountryTradeSummary | null;
  flowMode: 'export' | 'import';
  onClose: () => void;
  strings: TradeStrings;
};

export function InfoPanel({ summary, flowMode, onClose, strings }: InfoPanelProps) {
  if (!summary) return null;

  const balance = summary.totalExports - summary.totalImports;
  const partners = flowMode === 'export' ? summary.topPartners : summary.topOrigins;
  const partnerLabel =
    flowMode === 'export' ? strings.exportsTo : strings.importsFrom;
  const valueKey = flowMode === 'export' ? 'destination' : 'origin';

  return (
    <div className="trade-glass trade-panel-enter fixed bottom-6 left-6 z-[100] w-[330px] overflow-hidden rounded-[22px]">
      <div className="px-6 pt-6 pb-1">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-[21px] font-semibold tracking-[-0.02em] text-[#111519]">
              {summary.name}
            </h2>
            <p className="mt-0.5 text-[11px] font-medium text-[#9aa3ad]">
              {summary.continent} &middot; {summary.iso3}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.04] transition-colors hover:bg-black/[0.08]"
            aria-label={strings.backToWorld}
          >
            <X className="size-3.5 text-[#5c6670]" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 px-6">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#9aa3ad]">{strings.exports}</div>
          <div className="trade-number mt-1 truncate text-[18px] leading-tight text-[#16191d]">
            {formatTradeValue(summary.totalExports)}
          </div>
        </div>
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#9aa3ad]">{strings.imports}</div>
          <div className="trade-number mt-1 truncate text-[18px] leading-tight text-[#16191d]">
            {formatTradeValue(summary.totalImports)}
          </div>
        </div>
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#9aa3ad]">{strings.balance}</div>
          <div className={`trade-number mt-1 truncate text-[18px] leading-tight ${balance >= 0 ? 'text-[#0f7b3d]' : 'text-[#c0392b]'}`}>
            {balance >= 0 ? '+' : ''}
            {formatTradeValue(Math.abs(balance))}
          </div>
        </div>
      </div>

      <div className="mx-6 mt-4 border-t border-black/[0.06]" />

      <div className="px-6 py-5">
        <h3 className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#9aa3ad]">
          {partnerLabel}
        </h3>
        <ul className="mt-3 space-y-[9px]">
          {partners.slice(0, 7).map((partner, i) => {
            const codeStr = partner[valueKey];
            const partnerId = Number(codeStr);
            const partnerCountry = COUNTRIES_BY_CODE.get(partnerId);
            const partnerName = partnerCountry?.name ?? `${strings.country} ${partnerId}`;
            return (
              <li key={i} className="flex items-center justify-between gap-3">
                <span className="truncate text-[13px] font-medium text-[#2b3138]">{partnerName}</span>
                <span className="trade-number shrink-0 text-[13px] text-[#6b7480]">
                  {formatTradeValue(partner.value)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}