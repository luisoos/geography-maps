import type { ComtradeApiResponse, FlowMode } from './types';

const COMTRADE_BASE_URL = 'https://comtradeapi.un.org/data/v1/get';

function getApiKey(): string {
  const key = process.env.COMTRADE_API_KEY;
  if (!key) {
    throw new Error('COMTRADE_API_KEY environment variable is not set');
  }
  return key;
}

export class ComtradeRateLimitError extends Error {
  readonly status = 429;
  readonly retryAfterSeconds: number;

  constructor(message: string, retryAfterSeconds = 300) {
    super(message);
    this.name = 'ComtradeRateLimitError';
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

function parseRetryAfter(header: string | null): number {
  if (!header) return 300;
  const numeric = Number(header);
  if (Number.isFinite(numeric) && numeric > 0) return Math.ceil(numeric);
  const dateMs = Date.parse(header);
  if (!Number.isNaN(dateMs)) {
    return Math.max(60, Math.ceil((dateMs - Date.now()) / 1000));
  }
  return 300;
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
      Accept: 'application/json',
    },
    cache: 'no-store',
  });

  if (response.status === 429) {
    const retryAfter = parseRetryAfter(response.headers.get('retry-after'));
    throw new ComtradeRateLimitError(
      `Comtrade API error: 429 Too Many Requests`,
      retryAfter,
    );
  }

  if (!response.ok) {
    throw new Error(`Comtrade API error: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<ComtradeApiResponse>;
}
