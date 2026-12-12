import type { MetadataRoute } from "next";

import { getSitemapMarkets } from "@/lib/sitemap-data";
import { SITE_URL, marketSlug } from "@/lib/seo";

// The board changes through the day, so rebuild the sitemap every hour.
export const revalidate = 3600;

// Section pages. Each one is linked from the header and the footer.
const STATIC_PAGES = ["/markets", "/charts", "/starline", "/jackpot", "/rates", "/winners", "/faq", "/about"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const markets = await getSitemapMarkets();

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 1,
    },
    ...STATIC_PAGES.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.6,
    })),
    ...markets.map((name) => ({
      url: `${SITE_URL}/result/${marketSlug(name)}`,
      lastModified: now,
      changeFrequency: "hourly" as const,
      priority: 0.8,
    })),
  ];
}
