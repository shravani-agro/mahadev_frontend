import type { Metadata } from "next";

import Dashboard from "@/components/Dashboard";
import { getDashboard } from "@/lib/matka-data";
import { APP_DOWNLOAD_URL, faqItems, structuredData } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getDashboard();
  const markets = data.markets
    .filter((market) => !market.is_starline && !market.is_jackpot)
    .sort((a, b) => (a.sequence_number ?? 0) - (b.sequence_number ?? 0))
    .map((market) => market.name);

  const jsonLd = structuredData({
    markets,
    faq: faqItems(Boolean(APP_DOWNLOAD_URL)),
    updatedAt: data.fetchedAt,
  });

  return (
    <>
      <script
        type="application/ld+json"
        // Search engines read this block for the site, the market list and the FAQ.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Dashboard initialData={data} />
    </>
  );
}
