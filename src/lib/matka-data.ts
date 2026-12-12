// Server-side data access for the live dashboard.
// The browser never calls the result backend directly: the server fetches here
// and the page (or the /api/dashboard route) returns the JSON.
import { cache } from "react";

import type { DashboardData, GameRate, Market, ResultRow, SystemSettings, Winner } from "./matka";

export const API_BASE =
  process.env.VITE_API_BASE ?? process.env.NEXT_PUBLIC_API_BASE ?? "https://backend.dpsara777.com/api";

interface Envelope<T> {
  status?: string;
  data?: T;
}

const TIMEOUT_MS = 12_000;

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch (error) {
    console.error(`[matka-api] ${path} failed`, error);
    return null;
  }
}

async function getData<T>(path: string): Promise<T | null> {
  const payload = await getJson<Envelope<T>>(path);
  if (payload == null) return null;
  return payload.data ?? null;
}

/**
 * Reads every section of the live dashboard in one round of parallel calls.
 * `cache` keeps one request to the feed per server request, so a page and its
 * metadata share the same data.
 */
export const getDashboard = cache(async (): Promise<DashboardData> => {
  const [markets, results, winners, settings, rates] = await Promise.all([
    getData<Market[]>("/mobile/homepage"),
    getData<ResultRow[]>("/mobile/results-history?limit=200"),
    getData<Winner[]>("/mobile/starline-winners?limit=20"),
    getData<SystemSettings>("/mobile/settings"),
    getJson<GameRate[] | Envelope<GameRate[]>>("/markets/global/game-rates"),
  ]);

  const resolvedRates = Array.isArray(rates) ? rates : rates && Array.isArray(rates.data) ? rates.data : [];

  return {
    markets: Array.isArray(markets) ? markets : [],
    results: Array.isArray(results) ? results : [],
    winners: Array.isArray(winners) ? winners : [],
    settings: settings ?? null,
    rates: resolvedRates,
    fetchedAt: new Date().toISOString(),
  };
});

/** Regular (day and night) markets only, in board order. */
export function regularMarkets(markets: Market[]): Market[] {
  return markets
    .filter((market) => !market.is_starline && !market.is_jackpot)
    .sort((a, b) => (a.sequence_number ?? 0) - (b.sequence_number ?? 0));
}
