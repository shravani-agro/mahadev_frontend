import type { MetadataRoute } from "next";

import { getSitemapMarkets } from "@/lib/sitemap-data";
import { SITE_URL, marketSlug } from "@/lib/seo";
import { GUIDE_PAGES, POLICY_PAGES } from "@/lib/seo-pages";

// The board changes through the day, so rebuild the sitemap every hour.
export const revalidate = 3600;

// Section pages. Each one is linked from the header and the footer.
const SECTION_PAGES = [
  "/markets",
  "/charts",
  "/starline",
  "/jackpot",
  "/rates",
  "/winners",
  "/faq",
  "/about",
  "/site-map",
];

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
    ...SECTION_PAGES.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.6,
    })),
    ...GUIDE_PAGES.map((page) => ({
      url: `${SITE_URL}${page.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...POLICY_PAGES.map((page) => ({
      url: `${SITE_URL}${page.href}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...markets.map((name) => ({
      url: `${SITE_URL}/result/${marketSlug(name)}`,
      lastModified: now,
      changeFrequency: "hourly" as const,
      priority: 0.8,
    })),
  ];
}
