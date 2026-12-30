'use client';

import { ArrowRight } from 'lucide-react';
import type { TradeStrings } from '@/lib/trade/types';

type MapTooltipProps = {
  x: number;
  y: number;
  type: 'flow' | 'location';
  originName?: string;
  destName?: string;
  count?: number;
  locationName?: string;
  incoming?: number;
  outgoing?: number;
  strings: TradeStrings;
};

export function formatTradeValue(value: number | undefined | null): string {
  if (value === undefined || value === null) return '—';
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  if (abs >= 1e12) return `${sign}$${(abs / 1e12).toFixed(1)}T`;
  if (abs >= 1e9) return `${sign}$${(abs / 1e9).toFixed(1)}B`;
  if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(1)}M`;
  if (abs >= 1e3) return `${sign}$${(abs / 1e3).toFixed(1)}K`;
  return `${sign}$${abs.toFixed(0)}`;
}

export function MapTooltip({
  x,
  y,
  type,
  originName,
  destName,
  count,
  locationName,
  incoming,
  outgoing,
  strings,
}: MapTooltipProps) {
  if (type === 'flow' && originName && destName) {
    return (
      <div className="trade-tooltip" style={{ left: Math.min(x + 16, window.innerWidth - 280), top: Math.max(y - 20, 8) }}>
        <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8a94a0]">
          <span>{strings.tradeFlow}</span>
        </div>
        <div className="mt-0.5 flex items-baseline gap-1.5 text-[13px] font-semibold text-[#1c2126]">
          <span className="max-w-[110px] truncate">{originName}</span>
          <ArrowRight className="size-3.5 shrink-0 text-[#c0c7cf]" aria-hidden="true" />
          <span className="max-w-[110px] truncate">{destName}</span>
        </div>
        {count !== undefined && (
          <div className="trade-number mt-1 text-[17px] leading-none text-[#111519]">
            {formatTradeValue(count)}
          </div>
        )}
      </div>
    );
  }

  if (type === 'location' && locationName) {
    return (
      <div className="trade-tooltip" style={{ left: Math.min(x + 16, window.innerWidth - 240), top: Math.max(y - 12, 8) }}>
        <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8a94a0]">{strings.country}</div>
        <div className="mt-0.5 text-[14px] font-semibold text-[#1c2126]">{locationName}</div>
        {(incoming !== undefined || outgoing !== undefined) && (
          <div className="mt-1.5 flex items-center gap-3 text-[12px] text-[#5c6670]">
            <span>
              <span className="text-[10px] uppercase tracking-wide text-[#a0a8b0]">{strings.inbound}&nbsp;</span>
              {formatTradeValue(incoming)}
            </span>
            <span>
              <span className="text-[10px] uppercase tracking-wide text-[#a0a8b0]">{strings.outbound}&nbsp;</span>
              {formatTradeValue(outgoing)}
            </span>
          </div>
        )}
      </div>
    );
  }

  return null;
}