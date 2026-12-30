import type { FlowMode, TradeFlow } from './types';
import { getCountry, COUNTRIES_BY_CODE } from './countries';
import { CONTINENTS } from './continents';

// Deterministic pseudo-random generator so demo data is stable per call
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A hand-picked set of major trading partners (M49 codes) present in the
// country table, used as counterparties for every demo reporter.
const DEMO_PARTNERS = [
  840, // US
  156, // China
  392, // Japan
  276, // Germany
  826, // UK
  724, // Spain
  250, // France
  380, // Italy
  528, // Netherlands
  356, // India
  410, // South Korea
  484, // Mexico
  76, // Brazil
  124, // Canada
  702, // Singapore
  764, // Thailand
  566, // Nigeria
  818, // Egypt
];

function hash2(a: number, b: number): number {
  let h = ((a * 73856093) ^ (b * 19349663)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 2246822519);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^ (h >>> 16)) >>> 0;
}

function makeFlow(
  reporterCode: number,
  partnerCode: number,
  year: number,
  exportValue: number
): TradeFlow | null {
  const reporter = getCountry(reporterCode);
  const partner = getCountry(partnerCode);
  if (!reporter || !partner) return null;
  if (reporter.continent === 'Other' || partner.continent === 'Other') return null;

  // Partner's symmetric export value (larger, smaller or missing depending on trade size)
  const partnerExportValue = exportValue * (0.35 + 0.55 * mulberry32(hash2(partnerCode, reporterCode))());

  return {
    year,
    reporterCode,
    partnerCode,
    reporterName: reporter.name,
    partnerName: partner.name,
    reporterContinent: reporter.continent,
    partnerContinent: partner.continent,
    exports: Math.round(exportValue),
    imports: Math.round(partnerExportValue),
  };
}

/**
 * Generates a deterministic demo dataset of bilateral merchandise flows so the
 * trade map is fully functional without a COMTRADE_API_KEY. Values are
 * plausible annual totals (USD) for major economies. Returns flows in the
 * requested direction: an array of TradeFlow rows with the reporter / partner
 * orientation like the live Comtrade response.
 */
export function generateDemoFlows(
  reporterCodes: number[],
  year: number,
  flowMode: FlowMode
): TradeFlow[] {
  const flows: TradeFlow[] = [];

  for (const reporterCode of reporterCodes) {
    const reporter = COUNTRIES_BY_CODE.get(reporterCode);
    if (!reporter) continue;

    const rand = mulberry32(hash2(reporterCode, year));

    for (const partnerCode of DEMO_PARTNERS) {
      if (partnerCode === reporterCode) continue;
      const partner = COUNTRIES_BY_CODE.get(partnerCode);
      if (!partner) continue;

      // Base value 40B .. 260B by hash, decayed slightly for distant/odd pairs
      const basis = 40e9 + rand() * 220e9;
      const sameContinent = partner.continent === reporter.continent;
      const value = basis * (sameContinent ? 0.8 : 1);

      const flow = makeFlow(reporterCode, partnerCode, year, value);
      if (flow) flows.push(flow);
    }
  }

  if (flowMode === 'export') {
    return flows;
  }

  // For import mode, swap orientation so the reporter is the importer
  return flows.map((f) => ({
    ...f,
    reporterCode: f.partnerCode,
    partnerCode: f.reporterCode,
    reporterName: f.partnerName,
    partnerName: f.reporterName,
    reporterContinent: f.partnerContinent,
    partnerContinent: f.reporterContinent,
    exports: f.imports,
    imports: f.exports,
  }));
}

export function hasComtradeApiKey(): boolean {
  return Boolean(process.env.COMTRADE_API_KEY);
}

export function continentDisplayName(id: string): string | undefined {
  return CONTINENTS[id]?.name;
}