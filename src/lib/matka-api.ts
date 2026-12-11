// Server-side data access for the live dashboard. The browser never calls the
// backend directly: these server functions fetch on the server and return JSON.
import { createServerFn } from "@tanstack/react-start";

import type { DashboardData, GameRate, Market, ResultRow, SystemSettings, Winner } from "./matka";

export const API_BASE =
  (typeof process !== "undefined" ? process.env["VITE_API_BASE"] : undefined) ??
  (import.meta.env["VITE_API_BASE"] as string | undefined) ??
  "https://backend.dpsara777.com/api";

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

export const getDashboard = createServerFn({ method: "GET" }).handler(
  async (): Promise<DashboardData> => {
    const [markets, results, winners, settings, rates] = await Promise.all([
      getData<Market[]>("/mobile/homepage"),
      getData<ResultRow[]>("/mobile/results-history?limit=200"),
      getData<Winner[]>("/mobile/starline-winners?limit=20"),
      getData<SystemSettings>("/mobile/settings"),
      getJson<GameRate[] | Envelope<GameRate[]>>("/markets/global/game-rates"),
    ]);

    const resolvedRates = Array.isArray(rates)
      ? rates
      : rates && Array.isArray(rates.data)
        ? rates.data
        : [];

    return {
      markets: Array.isArray(markets) ? markets : [],
      results: Array.isArray(results) ? results : [],
      winners: Array.isArray(winners) ? winners : [],
      settings: settings ?? null,
      rates: resolvedRates,
      fetchedAt: new Date().toISOString(),
    };
  },
);
