import type { Metadata } from "next";
import Link from "next/link";
import { Clock3, Moon, Sun } from "lucide-react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PageSchema } from "@/components/PageSchema";
import { formatDate, isRedJodi, marketStatus, splitResult, timeRange } from "@/lib/matka";
import type { Market } from "@/lib/matka";
import { getDashboard, regularMarkets } from "@/lib/matka-data";
import { OG_IMAGE, SITE_NAME, marketPageUrl, marketSlug } from "@/lib/seo";

export const dynamic = "force-dynamic";

const TITLE = "All Matka Markets Result Today – Day & Night Board";
const DESCRIPTION =
  "Every MAHADEV777 market on one page: Kalyan, Milan Day, Milan Night, Rajdhani Day, Madhur, Time Bazar, Sridevi, Main Bazar and Bangalore. Check open and close time, status and today's result.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/markets" },
  openGraph: {
    type: "website",
    url: "/markets",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 market board" }],
  },
};

function ResultLine({ market }: { market: Market }) {
  const parts = splitResult(market.result);
  if (!market.result || !/\d/.test(market.result)) {
    return <span className="text-xs font-medium text-muted-foreground">Result awaited</span>;
  }
  return (
    <span className="flex items-center gap-1.5 font-display text-sm font-bold tracking-wider">
      {parts.openPanna ? <span className="text-brand-brown">{parts.openPanna}</span> : null}
      {parts.jodi ? (
        <>
          <span className="text-muted-foreground/60">-</span>
          <span className={isRedJodi(parts.jodi) ? "rounded bg-rose-500/15 px-1 text-rose-600" : "text-brand-ink"}>
            {parts.jodi}
          </span>
        </>
      ) : null}
      {parts.closePanna ? (
        <>
          <span className="text-muted-foreground/60">-</span>
          <span className="text-brand-brown">{parts.closePanna}</span>
        </>
      ) : null}
    </span>
  );
}

export default async function MarketsPage() {
  const data = await getDashboard();
  const markets = regularMarkets(data.markets);
  const today = data.results[0]?.result_date ?? "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: TITLE,
    description: DESCRIPTION,
    hasPart: markets.map((market) => ({
      "@type": "WebPage",
      name: `${market.name} result`,
      url: marketPageUrl(market.name),
    })),
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader active="/markets" />
      <PageSchema name="All markets" path="/markets" />

      <section className="gold-glow bg-brand-deep py-12 text-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Market board</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">All markets</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-cream/75">
            Live open and close times with the latest result for all {markets.length} day and night
            markets. Tap a market to see its full result page, timing and the last 20 results.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {markets.map((market) => {
            const status = marketStatus(market);
            const Icon = /night/i.test(market.name) ? Moon : Sun;
            return (
              <article key={market.id} className="gold-hairline lift flex flex-col rounded-xl border border-border/80 bg-card p-4 shadow-premium">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-brand-gold/25 to-brand-gold/5 text-brand-brown ring-1 ring-brand-gold/20">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-muted px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                    {status.label}
                  </span>
                </div>
                <h2 className="mt-4 text-base font-bold tracking-tight">
                  <Link href={`/result/${marketSlug(market.name)}`} className="hover:text-brand-brown hover:underline">
                    {market.name}
                  </Link>
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock3 className="size-3.5" aria-hidden="true" />
                  {timeRange(market.open_time, market.close_time)}
                </p>
                <div className="mt-auto flex items-center justify-between gap-2 rounded-lg bg-muted/60 px-2.5 py-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {today ? formatDate(today) : "Today"}
                  </span>
                  <ResultLine market={market} />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 max-w-3xl space-y-3 text-sm leading-6 text-muted-foreground">
          <h2 className="font-display text-2xl font-semibold text-brand-ink">How the market board works</h2>
          <p>
            A regular market declares one result a day. The open panna is the three digit number, the
            jodi is the two digit close number, and the close panna is the second three digit number.
            The board shows all three parts: for example 467-74-239.
          </p>
          <p>
            Day markets close in the afternoon. Night markets close after 8 PM. The status tag shows
            Open while betting hours run, Result declared after the result, and Holiday on a rest day.
          </p>
          <p>
            Results refresh from the same feed as the home dashboard, so this page and the market pages
            always show the same numbers.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
