import type { ComtradeApiResponse, FlowMode } from './types';

const COMTRADE_BASE_URL = 'https://comtradeapi.un.org/data/v1/get';

function getApiKey(): string {
  const key = process.env.COMTRADE_API_KEY;
  if (!key) {
    throw new Error('COMTRADE_API_KEY environment variable is not set');
  }
  return key;
}

export async function fetchComtradeData(params: {
  reporterCode: number;
  flowCode: FlowMode;
  year: number;
  partnerCode?: number;
  maxRecords?: number;
}): Promise<ComtradeApiResponse> {
  const { reporterCode, flowCode, year, partnerCode, maxRecords = 500 } = params;
  
  const flowCodeValue = flowCode === 'export' ? 'X' : 'M';
  
  const url = new URL(`${COMTRADE_BASE_URL}/C/A/HS`);
  url.searchParams.set('flowCode', flowCodeValue);
  url.searchParams.set('reporterCode', String(reporterCode));
  url.searchParams.set('period', String(year));
  url.searchParams.set('cmdCode', 'TOTAL');
  url.searchParams.set('maxrecords', String(maxRecords));
  url.searchParams.set('subscription-key', getApiKey());
  
  if (partnerCode !== undefined) {
    url.searchParams.set('partnerCode', String(partnerCode));
  }
  
  const response = await fetch(url.toString(), {
    headers: {
      'Accept': 'application/json',
    },
    next: {
      revalidate: year < new Date().getFullYear() ? 86400 * 30 : 86400,
      tags: [`comtrade:${year}:${reporterCode}:${flowCodeValue}`],
    },
  });
  
  if (!response.ok) {
    throw new Error(`Comtrade API error: ${response.status} ${response.statusText}`);
  }
  
  return response.json() as Promise<ComtradeApiResponse>;
}
