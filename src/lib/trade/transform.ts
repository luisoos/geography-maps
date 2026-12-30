import type { ComtradeRawRecord, TradeFlow, FlowMode } from './types';
import { getCountry } from './countries';
import { getContinentForCountry } from './continents';

export function transformComtradeRecord(
  record: ComtradeRawRecord
): Omit<TradeFlow, 'imports' | 'exports'> & { value: number } {
  const reporter = getCountry(record.reporterCode);
  const partner = getCountry(record.partnerCode);
  
  const reporterName = reporter?.name ?? `Country ${record.reporterCode}`;
  const partnerName = partner?.name ?? `Country ${record.partnerCode}`;
  
  const reporterContinent = reporter?.continent ?? getContinentForCountry(record.reporterCode);
  const partnerContinent = partner?.continent ?? getContinentForCountry(record.partnerCode);
  
  const value = record.primaryValue ?? record.fobvalue ?? record.cifvalue ?? 0;
  
  return {
    year: record.refYear,
    reporterCode: record.reporterCode,
    partnerCode: record.partnerCode,
    reporterName,
    partnerName,
    reporterContinent,
    partnerContinent,
    value,
  };
}

export function normalizeRecords(
  records: ComtradeRawRecord[],
  flowMode: FlowMode
): TradeFlow[] {
  return records
    .filter((r) => r.partnerCode !== 0)
    .filter((r) => r.reporterCode !== r.partnerCode)
    .map((record) => {
      const transformed = transformComtradeRecord(record);
      return {
        ...transformed,
        imports: flowMode === 'import' ? transformed.value : 0,
        exports: flowMode === 'export' ? transformed.value : 0,
      };
    });
}
