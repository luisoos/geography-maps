export type FlowMode = 'export' | 'import';

export type TradeFlow = {
  year: number;
  reporterCode: number;
  partnerCode: number;
  reporterName: string;
  partnerName: string;
  reporterContinent: string;
  partnerContinent: string;
  imports: number;
  exports: number;
};

export type AggregatedFlow = {
  origin: string;
  destination: string;
  value: number;
};

export type CountryTradeSummary = {
  code: number;
  name: string;
  iso2: string;
  iso3: string;
  continent: string;
  lat: number;
  lon: number;
  totalExports: number;
  totalImports: number;
  topPartners: AggregatedFlow[];
  topOrigins: AggregatedFlow[];
};

export type FlowmapLocation = {
  id: string;
  name: string;
  lat: number;
  lon: number;
};

export type FlowmapFlow = {
  origin: string;
  dest: string;
  count: number;
};

export type ComtradeRawRecord = {
  typeCode: string;
  freqCode: string;
  refPeriodId: number;
  refYear: number;
  refMonth: number;
  period: string;
  reporterCode: number;
  reporterISO: string | null;
  reporterDesc: string | null;
  flowCode: string;
  flowDesc: string | null;
  partnerCode: number;
  partnerISO: string | null;
  partnerDesc: string | null;
  partner2Code: number;
  partner2ISO: string | null;
  partner2Desc: string | null;
  classificationCode: string;
  classificationSearchCode: string;
  isOriginalClassification: boolean;
  cmdCode: string;
  cmdDesc: string | null;
  aggrLevel: number | null;
  isLeaf: boolean | null;
  customsCode: string;
  customsDesc: string | null;
  mosCode: string;
  motCode: number;
  motDesc: string | null;
  qtyUnitCode: number;
  qtyUnitAbbr: string | null;
  qty: number;
  isQtyEstimated: boolean;
  altQtyUnitCode: number;
  altQtyUnitAbbr: string | null;
  altQty: number;
  isAltQtyEstimated: boolean;
  netWgt: number;
  isNetWgtEstimated: boolean;
  grossWgt: number;
  isGrossWgtEstimated: boolean;
  cifvalue: number | null;
  fobvalue: number | null;
  primaryValue: number | null;
  legacyEstimationFlag: number;
  isReported: boolean;
  isAggregate: boolean;
};

export type ComtradeApiResponse = {
  elapsedTime: string;
  count: number;
  data: ComtradeRawRecord[];
  error: string;
};

export type AvailableYear = {
  year: number;
  label: string;
};

export type TradeStrings = {
  title: string;
  searchPlaceholder: string;
  loading: string;
  loadingDetail: string;
  error: string;
  errorHint: string;
  exports: string;
  imports: string;
  world: string;
  tradeFlow: string;
  country: string;
  inbound: string;
  outbound: string;
  exportsTo: string;
  importsFrom: string;
  balance: string;
  backToWorld: string;
  yearLabel: string;
  selectYear: string;
  demoNotice: string;
  backToOverview: string;
};
