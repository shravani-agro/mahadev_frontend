import type { Metadata } from "next";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PageSchema } from "@/components/PageSchema";
import { displayRates, jackpotRate } from "@/lib/matka";
import { getDashboard } from "@/lib/matka-data";
import { OG_IMAGE, SITE_NAME } from "@/lib/seo";

export const dynamic = "force-dynamic";

const TITLE = "Matka Game Rates Today – Full Payout Table";
const DESCRIPTION =
  "The full MAHADEV777 game rate table today: single digit, jodi, single pana, double pana, triple pana, red brackets and sangam rates, plus the minimum and maximum bet.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/rates" },
  openGraph: {
    type: "website",
    url: "/rates",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 game rate table" }],
  },
};

export default async function RatesPage() {
  const data = await getDashboard();
  const rates = displayRates(data.rates);
  const jackpot = jackpotRate(data.rates);
  const minBet = data.settings?.min_bet ?? 10;
  const maxBet = data.settings?.max_bet ?? 10000;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Table",
    name: "MAHADEV777 game rates",
    about: "Payout rates for every matka bet type",
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader active="/rates" />
      <PageSchema name="Game rates" path="/rates" />

      <section className="gold-glow bg-brand-deep py-12 text-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Official table</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">Game rates today</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-cream/75">
            Current payout for every bet type, read live from the official rate feed. Minimum bet ₹
            {minBet} and maximum bet ₹{maxBet}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <dl className="grid max-w-sm grid-cols-2 gap-3">
          <div className="rounded-xl border border-border/80 bg-card px-4 py-3 shadow-premium">
            <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Minimum</dt>
            <dd className="mt-1 font-display text-lg font-bold text-brand-brown">₹{minBet as number}</dd>
          </div>
          <div className="rounded-xl border border-border/80 bg-card px-4 py-3 shadow-premium">
            <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Maximum</dt>
            <dd className="mt-1 font-display text-lg font-bold text-brand-brown">₹{maxBet as number}</dd>
          </div>
        </dl>

        <div className="mt-6 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-premium">
          <div className="flex items-center justify-between border-b border-border bg-gradient-to-r from-brand-brown to-brand-deep px-4 py-3 text-brand-cream sm:px-5">
            <span className="text-sm font-semibold tracking-wide">Category rates</span>
            <span className="rounded-full bg-brand-gold/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-brand-gold">
              ₹1 ka
            </span>
          </div>
          <div className="grid grid-cols-1 gap-x-6 px-3 py-2 sm:grid-cols-2 sm:px-4">
            {rates.map((row) => (
              <div key={row.key} className="flex items-center justify-between gap-3 border-b border-border/60 px-2 py-2.5 last:border-b-0">
                <span className="text-sm font-semibold">{row.name}</span>
                <span className="shrink-0 rounded-md bg-accent/60 px-2 py-0.5 text-sm font-bold tabular-nums text-brand-brown">
                  ₹{row.value}
                </span>
              </div>
            ))}
            {rates.length === 0 ? (
              <p className="col-span-full px-2 py-10 text-center text-sm text-muted-foreground">
                Rates are loading. This table refreshes automatically.
              </p>
            ) : null}
          </div>
          <p className="border-t border-border px-4 py-3 text-xs leading-5 text-muted-foreground sm:px-5">
            Jackpot rate: {jackpot ? `₹${jackpot} per ₹1 unit` : "not published"}. Rates are set by the
            operator and can change without notice.
          </p>
        </div>

        <div className="mt-10 max-w-3xl space-y-3 text-sm leading-6 text-muted-foreground">
          <h2 className="font-display text-2xl font-semibold text-brand-ink">What each rate means</h2>
          <p>
            A rate shows the money paid for each ₹1 staked, so a single digit rate of ₹10 pays ₹10 for a
            ₹1 stake. Jodi covers the two digit number. Pana covers the three digit panel.
          </p>
          <p>
            This page shows the rate table only. MAHADEV777 does not take bets, deposits or payments
            here.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
