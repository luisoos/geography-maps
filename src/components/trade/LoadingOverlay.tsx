'use client';

import type { TradeStrings } from '@/lib/trade/types';

type LoadingOverlayProps = {
  loading: boolean;
  error: boolean;
  demo: boolean;
  strings: TradeStrings;
  attributionHtml?: string;
};

export function LoadingOverlay({
  loading,
  error,
  demo,
  strings,
  attributionHtml,
}: LoadingOverlayProps) {
  const showDemoNotice = demo && !loading && !error;

  return (
    <div className="trade-loading-enter fixed bottom-4 right-4 z-[150] flex flex-col items-end gap-1.5 sm:bottom-6 sm:right-6">
      {loading && (
        <div className="trade-glass flex items-center gap-3 rounded-full px-4 py-2">
          <div className="h-3.5 w-3.5 animate-spin rounded-full border-[1.5px] border-black/10 border-t-black/60" />
          <span className="text-[12px] font-medium text-[#4a525a]">
            {strings.loading}
          </span>
        </div>
      )}

      {loading && !error && (
        <div className="trade-glass rounded-2xl px-4 py-2 text-[11px] font-medium text-[#7b8590]">
          {strings.loadingDetail}
        </div>
      )}

      {error && !loading && (
        <div className="trade-glass max-w-[300px] rounded-2xl px-5 py-3.5">
          <p className="text-[13px] font-medium text-[#c0392b]">{strings.error}</p>
          <p className="mt-1 text-[11px] text-[#7b8590]">
            {strings.errorHint}
          </p>
        </div>
      )}

      {showDemoNotice && (
        <div className="trade-glass max-w-[380px] rounded-full px-3.5 py-1.5 text-right text-[11px] font-medium text-[#5f6b76]">
          {strings.demoNotice}
        </div>
      )}

      {attributionHtml && (
        <div
          className="rounded-full bg-white/75 px-2.5 py-0.5 text-[10px] text-[#5f6b76] shadow-sm backdrop-blur-md [&_a]:underline [&_a]:underline-offset-2"
          dangerouslySetInnerHTML={{ __html: attributionHtml }}
        />
      )}
    </div>
  );
}