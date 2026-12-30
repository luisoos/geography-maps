import fs from 'node:fs';
import path from 'node:path';
import type { FlowMode, TradeFlow } from './types';

type CacheEntry<T> = {
  cachedAt: number;
  ttlMs: number;
  data: T;
};

type RateLimitState = {
  blockedUntil: number;
  reason?: string;
};

const CACHE_DIR = path.join(process.cwd(), '.cache', 'comtrade');
const RATE_LIMIT_FILE = path.join(CACHE_DIR, '_rate-limit.json');

const memoryCache = new Map<string, CacheEntry<TradeFlow[]>>();
const inFlightRequests = new Map<string, Promise<TradeFlow[] | null>>();
let rateLimitState: RateLimitState | null = null;
let dirReady = false;

function ensureCacheDir(): void {
  if (dirReady) return;
  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    dirReady = true;
  } catch {
    // Read-only filesystem (e.g. serverless) — fall back to memory cache only
  }
}

export function makeReporterCacheKey(
  year: number,
  reporterCode: number,
  flowMode: FlowMode,
): string {
  return `${year}_${reporterCode}_${flowMode}`;
}

function getCacheFilePath(key: string): string {
  const safe = key.replace(/[^a-zA-Z0-9_-]/g, '_');
  return path.join(CACHE_DIR, `${safe}.json`);
}

export function getReporterTtlMs(year: number): number {
  const currentYear = new Date().getFullYear();
  // Past years are effectively immutable — cache for 30 days
  if (year < currentYear) return 1000 * 60 * 60 * 24 * 30;
  // Current year updates periodically — cache for 24 hours
  return 1000 * 60 * 60 * 24;
}

export function readCachedFlows(
  key: string,
): { data: TradeFlow[]; isFresh: boolean } | null {
  const now = Date.now();

  const mem = memoryCache.get(key);
  if (mem) {
    return {
      data: mem.data,
      isFresh: now - mem.cachedAt < mem.ttlMs,
    };
  }

  ensureCacheDir();
  const filePath = getCacheFilePath(key);
  try {
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw) as CacheEntry<TradeFlow[]>;
    if (!parsed || !Array.isArray(parsed.data) || typeof parsed.cachedAt !== 'number') {
      return null;
    }
    memoryCache.set(key, parsed);
    return {
      data: parsed.data,
      isFresh: now - parsed.cachedAt < parsed.ttlMs,
    };
  } catch {
    return null;
  }
}

export function writeCachedFlows(
  key: string,
  data: TradeFlow[],
  ttlMs: number,
): void {
  const entry: CacheEntry<TradeFlow[]> = {
    cachedAt: Date.now(),
    ttlMs,
    data,
  };
  memoryCache.set(key, entry);

  ensureCacheDir();
  const filePath = getCacheFilePath(key);
  try {
    const tmpPath = `${filePath}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(entry), 'utf8');
    fs.renameSync(tmpPath, filePath);
  } catch {
    // Ignore disk write errors — memory cache still holds the entry
  }
}

export function getInFlight(key: string): Promise<TradeFlow[] | null> | undefined {
  return inFlightRequests.get(key);
}

export function setInFlight(key: string, promise: Promise<TradeFlow[] | null>): void {
  inFlightRequests.set(key, promise);
  promise.finally(() => {
    if (inFlightRequests.get(key) === promise) {
      inFlightRequests.delete(key);
    }
  });
}

function loadRateLimitState(): RateLimitState | null {
  if (rateLimitState) return rateLimitState;
  ensureCacheDir();
  try {
    if (!fs.existsSync(RATE_LIMIT_FILE)) return null;
    const raw = fs.readFileSync(RATE_LIMIT_FILE, 'utf8');
    const parsed = JSON.parse(raw) as RateLimitState;
    if (parsed && typeof parsed.blockedUntil === 'number') {
      rateLimitState = parsed;
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

export function isComtradeRateLimited(): boolean {
  const state = loadRateLimitState();
  if (!state) return false;
  if (Date.now() < state.blockedUntil) return true;
  rateLimitState = null;
  return false;
}

export function markComtradeRateLimited(retryAfterSeconds = 300, reason = '429 Too Many Requests'): void {
  const clampedSeconds = Math.max(60, Math.min(retryAfterSeconds, 60 * 60));
  const next: RateLimitState = {
    blockedUntil: Date.now() + clampedSeconds * 1000,
    reason,
  };
  rateLimitState = next;
  ensureCacheDir();
  try {
    fs.writeFileSync(RATE_LIMIT_FILE, JSON.stringify(next), 'utf8');
  } catch {
    // ignore
  }
}
