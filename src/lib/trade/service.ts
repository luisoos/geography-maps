import { unstable_cache } from 'next/cache';
import { fetchComtradeData } from './comtrade-client';
import { normalizeRecords } from './transform';
import { generateDemoFlows } from './sample-data';
import type { FlowMode, TradeFlow, AggregatedFlow, CountryTradeSummary, FlowmapLocation, FlowmapFlow } from './types';
import { COUNTRIES, COUNTRIES_BY_CODE, getCountry } from './countries';
import { CONTINENTS, CONTINENT_LIST } from './continents';

// Major reporting countries (subset for performance)
const MAJOR_REPORTERS = [
  840, 156, 276, 392, 826, 250, 380, 124, 484, 724,
  528, 356, 410, 702, 360, 376, 682, 784, 76, 32,
  56, 756, 40, 616, 752, 208, 246, 578, 620, 372,
  300, 203, 642, 348, 100, 703, 191, 440, 428, 233,
  705, 442, 688, 804, 792, 398, 364, 368, 458, 764,
  608, 32, 604, 170, 152, 858, 566, 818, 710, 404,
  504, 12, 36, 554, 242, 344, 490, 6, 8, 196, 470,
  352, 70, 498, 807, 499, 268, 51, 31, 112, 860,
  795, 417, 762, 524, 418, 116, 104, 496, 96,
  458, 512, 414, 48, 634, 400, 422, 887, 275,
  231, 384, 120, 508, 180, 24, 894, 800, 288, 566,
  818, 710, 434, 729, 480, 694, 478, 324, 466, 854,
  148, 270, 226, 678, 174, 262,
];

const fetchReporterData = unstable_cache(
  async (year: number, reporterCode: number, flowMode: FlowMode) => {
    try {
      const response = await fetchComtradeData({
        reporterCode,
        flowCode: flowMode,
        year,
        maxRecords: 500,
      });
      
      if (response.error) {
        console.error(`Comtrade error for reporter ${reporterCode}:`, response.error);
        return [];
      }
      
      return normalizeRecords(response.data, flowMode);
    } catch (error) {
      console.error(`Failed to fetch data for reporter ${reporterCode}:`, error);
      return [];
    }
  },
  ['comtrade-reporter-data'],
  {
    revalidate: 86400 * 7,
    tags: ['trade-data'],
  }
);

export async function fetchAllTradeData(
  year: number,
  flowMode: FlowMode
): Promise<TradeFlow[]> {
  const CONCURRENCY = 5;
  const allFlows: TradeFlow[] = [];
  
  for (let i = 0; i < MAJOR_REPORTERS.length; i += CONCURRENCY) {
    const batch = MAJOR_REPORTERS.slice(i, i + CONCURRENCY);
    const results = await Promise.all(
      batch.map((code) => fetchReporterData(year, code, flowMode))
    );
    for (const records of results) {
      allFlows.push(...records);
    }
  }

  if (allFlows.length === 0) {
    return generateDemoFlows(MAJOR_REPORTERS, year, flowMode);
  }

  return allFlows;
}

export async function fetchCountryTradeData(
  year: number,
  countryCode: number,
  flowMode: FlowMode
): Promise<TradeFlow[]> {
  const flows = await fetchReporterData(year, countryCode, flowMode);
  if (flows.length === 0) {
    return generateDemoFlows([countryCode], year, flowMode);
  }
  return flows;
}

export function aggregateToContinents(
  flows: TradeFlow[],
  flowMode: FlowMode
): AggregatedFlow[] {
  const aggregated = new Map<string, number>();
  
  for (const flow of flows) {
    const origin = flowMode === 'export' ? flow.reporterContinent : flow.partnerContinent;
    const destination = flowMode === 'export' ? flow.partnerContinent : flow.reporterContinent;
    const value = flowMode === 'export' ? flow.exports : flow.imports;
    
    if (origin === 'Other' || destination === 'Other' || origin === destination) continue;
    
    const key = `${origin}|${destination}`;
    aggregated.set(key, (aggregated.get(key) ?? 0) + value);
  }
  
  return Array.from(aggregated.entries())
    .map(([key, value]) => {
      const [origin, destination] = key.split('|');
      return { origin, destination, value };
    })
    .sort((a, b) => b.value - a.value);
}

export function getTopFlows(
  flows: TradeFlow[],
  flowMode: FlowMode,
  limit: number = 200
): AggregatedFlow[] {
  const aggregated = new Map<string, number>();
  
  for (const flow of flows) {
    const origin = flowMode === 'export' ? flow.reporterCode : flow.partnerCode;
    const destination = flowMode === 'export' ? flow.partnerCode : flow.reporterCode;
    const value = flowMode === 'export' ? flow.exports : flow.imports;
    
    const key = `${origin}|${destination}`;
    aggregated.set(key, (aggregated.get(key) ?? 0) + value);
  }
  
  return Array.from(aggregated.entries())
    .map(([key, value]) => {
      const [o, d] = key.split('|').map(Number);
      return { origin: String(o), destination: String(d), value };
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, limit);
}

export function buildFlowmapData(
  flows: AggregatedFlow[],
  flowMode: FlowMode,
  selectedCountryCode?: number | null
): { locations: FlowmapLocation[]; flows: FlowmapFlow[] } {
  const locationSet = new Set<string>();
  
  for (const flow of flows) {
    locationSet.add(flow.origin);
    locationSet.add(flow.destination);
  }
  
  const locations: FlowmapLocation[] = [];
  
  for (const id of locationSet) {
    const numId = Number(id);
    if (!isNaN(numId)) {
      const country = COUNTRIES_BY_CODE.get(numId);
      if (country) {
        const isSelected = selectedCountryCode !== undefined && selectedCountryCode !== null && numId === selectedCountryCode;
        locations.push({
          id: String(numId),
          name: country.name,
          lat: country.lat,
          lon: country.lon,
        });
      }
    } else {
      const continent = CONTINENTS[id];
      if (continent) {
        locations.push({
          id: id,
          name: continent.name,
          lat: continent.lat,
          lon: continent.lon,
        });
      }
    }
  }
  
  const flowmapFlows: FlowmapFlow[] = flows.map((f) => ({
    origin: f.origin,
    dest: f.destination,
    count: f.value,
  }));
  
  return { locations, flows: flowmapFlows };
}

export function buildCountrySummary(
  code: number,
  exportFlows: TradeFlow[],
  importFlows: TradeFlow[]
): CountryTradeSummary | null {
  const country = getCountry(code);
  if (!country) return null;
  
  const totalExports = exportFlows.reduce((sum, f) => sum + f.exports, 0);
  const totalImports = importFlows.reduce((sum, f) => sum + f.imports, 0);
  
  const topPartners: AggregatedFlow[] = exportFlows
    .sort((a, b) => b.exports - a.exports)
    .slice(0, 10)
    .map((f) => ({
      origin: String(f.reporterCode),
      destination: String(f.partnerCode),
      value: f.exports,
    }));
  
  const topOrigins: AggregatedFlow[] = importFlows
    .sort((a, b) => b.imports - a.imports)
    .slice(0, 10)
    .map((f) => ({
      origin: String(f.partnerCode),
      destination: String(f.reporterCode),
      value: f.imports,
    }));
  
  return {
    code,
    name: country.name,
    iso2: country.iso2,
    iso3: country.iso3,
    continent: country.continent,
    lat: country.lat,
    lon: country.lon,
    totalExports,
    totalImports,
    topPartners,
    topOrigins,
  };
}
