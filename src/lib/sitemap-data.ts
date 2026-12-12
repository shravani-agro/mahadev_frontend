import type { Market } from "./matka";

import { API_BASE } from "./matka-data";

// Used when the live feed is unreachable, so the sitemap is never empty.
const FALLBACK_MARKETS = [
  "Kalyan",
  "Milan Day",
  "Milan Night",
  "Rajdhani Day",
  "Rajdhani Night",
  "Madhur Day",
  "Madhur Night",
  "Time Bazar",
  "Sridevi",
  "Sridevi Night",
  "Main Bazar",
  "Kalyan Night",
  "Bangalore Day",
  "Bangalore Night",
];

/** Regular market names for the sitemap, cached for an hour. */
export async function getSitemapMarkets(): Promise<string[]> {
  try {
    const response = await fetch(`${API_BASE}/mobile/homepage`, {
      headers: { accept: "application/json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok) return FALLBACK_MARKETS;
    const payload = (await response.json()) as { data?: Market[] };
    const markets = (payload.data ?? [])
      .filter((market) => !market.is_starline && !market.is_jackpot && market.name)
      .sort((a, b) => (a.sequence_number ?? 0) - (b.sequence_number ?? 0))
      .map((market) => market.name);
    return markets.length > 0 ? markets : FALLBACK_MARKETS;
  } catch {
    return FALLBACK_MARKETS;
  }
}
