import { notFound } from 'next/navigation';
import { getDictionary, hasLocale } from '../dictionaries';
import TradeMapClient from '@/components/trade/TradeMapClient';
import type { TradeStrings } from '@/lib/trade/types';

export default async function TradePage({ params }: PageProps<"/[lang]/trade">) {
  const { lang } = await params;

  if (!hasLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  const strings: TradeStrings = {
    title: dictionary.trade.title,
    searchPlaceholder: dictionary.trade.searchPlaceholder,
    loading: dictionary.trade.loading,
    loadingDetail: dictionary.trade.loadingDetail,
    error: dictionary.trade.error,
    errorHint: dictionary.trade.errorHint,
    exports: dictionary.trade.exports,
    imports: dictionary.trade.imports,
    world: dictionary.trade.world,
    tradeFlow: dictionary.trade.tradeFlow,
    country: dictionary.trade.country,
    inbound: dictionary.trade.inbound,
    outbound: dictionary.trade.outbound,
    exportsTo: dictionary.trade.exportsTo,
    importsFrom: dictionary.trade.importsFrom,
    balance: dictionary.trade.balance,
    backToWorld: dictionary.trade.backToWorld,
    yearLabel: dictionary.trade.yearLabel,
    selectYear: dictionary.trade.selectYear,
    demoNotice: dictionary.trade.demoNotice,
    backToOverview: dictionary.home.backToOverview,
  };

  return <TradeMapClient lang={lang} strings={strings} />;
}