'use client';

import dynamic from 'next/dynamic';
import type { TradeStrings } from '@/lib/trade/types';

const TradeMap = dynamic(() => import('@/components/trade/TradeMap'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#e8eef2]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
    </div>
  ),
});

export default function TradeMapClient({
  lang,
  strings,
}: {
  lang: 'de' | 'en';
  strings: TradeStrings;
}) {
  return <TradeMap lang={lang} strings={strings} />;
}