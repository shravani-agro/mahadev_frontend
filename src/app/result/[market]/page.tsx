import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, ChevronRight, Clock3, Download, Flame, MessageCircle, PhoneCall } from "lucide-react";

import { formatDate, formatTime, isRedJodi, marketStatus, splitResult, timeRange } from "@/lib/matka";
import type { Market } from "@/lib/matka";
import { getDashboard, regularMarkets } from "@/lib/matka-data";
import { SiteFooter } from "@/components/SiteFooter";
import {
  APP_DOWNLOAD_URL,
  OG_IMAGE,
  OG_IMAGE_ALT,
  SITE_NAME,
  SITE_URL,
  istDayLabel,
  marketDescription,
  marketFaq,
  marketPageSchema,
  marketPageUrl,
  marketSlug,
  marketTitle,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

const STATUS_CLASS: Record<string, string> = {
  open: "bg-emerald-100 text-emerald-800",
  closed: "bg-brand-gold/20 text-brand-brown",
  waiting: "bg-muted text-muted-foreground",
  holiday: "bg-rose-100 text-rose-700",
};

async function loadMarket(slug: string): Promise<Market | null> {
  const data = await getDashboard();
  return data.markets.find((market) => marketSlug(market.name) === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ market: string }>;
}): Promise<Metadata> {
  const { market: slug } = await params;
  const market = await loadMarket(slug);

  if (!market) {
    return { title: "Market not found", robots: { index: false, follow: false } };
  }

  const title = marketTitle(market.name, istDayLabel());
  const description = marketDescription(market.name);
  const url = marketPageUrl(market.name);

  return {
    title,
    description,
    alternates: { canonical: `/result/${marketSlug(market.name)}` },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: "en_IN",
      images: [{ url: OG_IMAGE, alt: OG_IMAGE_ALT, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}

export default async function MarketResultPage({ params }: { params: Promise<{ market: string }> }) {
  const { market: slug } = await params;
  const data = await getDashboard();
  const market = data.markets.find((entry) => marketSlug(entry.name) === slug);

  if (!market) notFound();

  const parts = splitResult(market.result);
  const hasResult = Boolean(market.result && /\d/.test(market.result));
  const status = marketStatus(market);
  const rows = data.results
    .filter((row) => row.market_name.toLowerCase() === market.name.toLowerCase())
    .slice(0, 20);
  const others = regularMarkets(data.markets).filter((entry) => entry.id !== market.id);
  const whatsappNumber = data.settings?.admin_whatsapp_number ?? null;
  const callNumber = data.settings?.admin_call_us_number ?? whatsappNumber;
  const callHref = callNumber ? `tel:${callNumber.replace(/[^0-9+]/g, "")}` : "#download";
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "").replace(/^(\d{10})$/, "91$1")}?text=${encodeURIComponent(
        `Hello MAHADEV777, I need the ${market.name} result.`,
      )}`
    : "#download";
  const updatedAt = new Date(data.fetchedAt).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
    hour12: true,
  });

  const faq = marketFaq(market.name, formatTime(market.open_time), formatTime(market.close_time));
  const jsonLd = marketPageSchema(market.name, { faq, updatedAt: data.fetchedAt });

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="sticky top-0 z-50 border-b border-brand-gold/20 bg-brand-deep text-brand-cream shadow-premium">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex shrink-0 items-center gap-2.5" aria-label="MAHADEV777 home">
            <span className="grid size-10 place-items-center rounded-lg border border-brand-gold/40 bg-brand-gold/10 text-brand-gold">
              <Flame className="size-6" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-base font-bold tracking-[0.04em] text-brand-cream sm:text-lg">
                MAHADEV<span className="text-brand-gold">777</span>
              </span>
              <span className="mt-1 block text-[9px] font-semibold tracking-[0.18em] text-brand-gold/70">
                LIVE MATKA RESULTS
              </span>
            </span>
          </Link>
          <Link
            href="/#markets"
            className="inline-flex items-center gap-1.5 rounded-md border border-brand-gold/40 px-3 py-2 text-xs font-semibold text-brand-gold hover:bg-brand-gold/10"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> All markets
          </Link>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-brand-deep py-12 text-brand-cream">
        <div aria-hidden="true" className="gold-glow absolute inset-0 -z-10" />
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-brand-cream/60">
            <Link href="/" className="hover:text-brand-gold">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-brand-cream/85">{market.name}</span>
          </nav>
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
            {market.name} <span className="gold-text-shine bg-gradient-to-br from-brand-gold via-amber-200 to-brand-gold bg-clip-text text-transparent">Result</span> Today
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-cream/75">
            Live {market.name} matka result with open panna, jodi and close panna. Timings, the
            current status and the last 20 declared results are below.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${STATUS_CLASS[status.tone] ?? STATUS_CLASS.waiting}`}>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current opacity-70" />
              {status.label}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-cream/15 bg-brand-cream/5 px-3 py-1.5 text-brand-cream/80">
              <Clock3 className="size-3.5 text-brand-gold" aria-hidden="true" />
              {timeRange(market.open_time, market.close_time)}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-cream/15 bg-brand-cream/5 px-3 py-1.5 text-brand-cream/80">
              Updated {updatedAt} IST
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="gold-hairline rounded-2xl border border-border/80 bg-card p-5 shadow-premium">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Open panna</p>
            <p className="mt-2 font-display text-3xl font-bold tracking-wider text-brand-brown">
              {parts.openPanna || "—"}
            </p>
          </div>
          <div className="gold-hairline rounded-2xl border border-border/80 bg-card p-5 shadow-premium">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Jodi</p>
            <p
              className={`mt-2 inline-flex rounded px-2 font-display text-3xl font-bold tracking-wider ${
                isRedJodi(parts.jodi) ? "bg-rose-500/15 text-rose-600" : "text-brand-ink"
              }`}
            >
              {parts.jodi || "—"}
            </p>
          </div>
          <div className="gold-hairline rounded-2xl border border-border/80 bg-card p-5 shadow-premium">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Close panna</p>
            <p className="mt-2 font-display text-3xl font-bold tracking-wider text-brand-brown">
              {parts.closePanna || "—"}
            </p>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {hasResult
            ? `Latest declared ${market.name} result: ${market.result}.`
            : `${market.name} result is awaited. This page refreshes with the live feed.`}
        </p>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-premium">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-gradient-to-r from-brand-brown to-brand-deep px-4 py-3 text-brand-cream sm:px-5">
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide">
              <CalendarDays className="size-4 text-brand-gold" aria-hidden="true" />
              Last 20 results
            </span>
            <Link href="/#charts" className="text-[11px] font-bold uppercase tracking-[0.1em] text-brand-gold hover:underline">
              Full chart
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead className="bg-muted/60 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Date</th>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Open</th>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Jodi</th>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Close</th>
                  <th scope="col" className="px-4 py-3 font-semibold sm:px-5">Full result</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => {
                  const rowParts = splitResult(row.result);
                  return (
                    <tr key={`${row.result_date}-${index}`} className="border-t border-border/60">
                      <td className="whitespace-nowrap px-4 py-3 tabular-nums text-muted-foreground sm:px-5">
                        {formatDate(row.result_date)}
                      </td>
                      <td className="px-4 py-3 font-display font-bold tracking-wider text-brand-brown sm:px-5">
                        {rowParts.openPanna || "—"}
                      </td>
                      <td className="px-4 py-3 sm:px-5">
                        <span
                          className={`inline-flex min-w-9 justify-center rounded px-1.5 py-0.5 font-display text-sm font-bold tracking-wider ${
                            isRedJodi(rowParts.jodi) ? "bg-rose-500/15 text-rose-600" : "text-brand-ink"
                          }`}
                        >
                          {rowParts.jodi || "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-display font-bold tracking-wider text-brand-brown sm:px-5">
                        {rowParts.closePanna || "—"}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 tabular-nums text-muted-foreground sm:px-5">
                        {row.result || "—"}
                      </td>
                    </tr>
                  );
                })}
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-sm text-muted-foreground">
                      No records for {market.name} yet. The table fills itself after the next result.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={APP_DOWNLOAD_URL}
            className="btn-shine inline-flex h-11 items-center gap-2 rounded-md bg-gradient-to-r from-brand-gold via-amber-300 to-brand-gold px-5 text-sm font-bold text-brand-deep shadow-gold hover:brightness-105"
          >
            <Download className="size-4" aria-hidden="true" /> Download App
          </a>
          <a
            href={callHref}
            className="inline-flex h-11 items-center gap-2 rounded-md border border-brand-gold/50 px-5 text-sm font-bold text-brand-brown hover:bg-brand-gold/10"
          >
            <PhoneCall className="size-4" aria-hidden="true" /> Call Now
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-brand-gold/50 px-5 text-sm font-bold text-brand-brown hover:bg-brand-gold/10"
          >
            <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </section>

      <section className="border-y border-border/70 bg-background py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-brand-ink">{market.name} result questions</h2>
          <dl className="mt-5 divide-y divide-border/70 border-y border-border/70">
            {faq.map((item) => (
              <div key={item.question} className="py-4">
                <dt className="font-semibold text-brand-ink">
                  <h3 className="text-base font-semibold">{item.question}</h3>
                </dt>
                <dd className="mt-1.5 max-w-3xl text-sm leading-6 text-muted-foreground">{item.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-muted-foreground">
            Read the{" "}
            <Link href="/matka-booking" className="font-semibold text-brand-brown hover:underline">
              matka booking guide
            </Link>
            , the{" "}
            <Link href="/charts" className="font-semibold text-brand-brown hover:underline">
              jodi and pana chart
            </Link>{" "}
            or the{" "}
            <Link href="/rates" className="font-semibold text-brand-brown hover:underline">
              game rates
            </Link>{" "}
            next.
          </p>
        </div>
      </section>

      <section className="border-y border-border/70 bg-brand-cream py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-brand-ink">Other market results</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Open the result page of any other market on the board.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {others.map((entry) => (
              <Link
                key={entry.id}
                href={`/result/${marketSlug(entry.name)}`}
                className="lift gold-hairline rounded-lg border border-border/80 bg-card px-3 py-2.5 text-sm font-semibold text-card-foreground hover:text-brand-brown"
              >
                {entry.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-semibold text-brand-ink">About the {market.name} result</h2>
        <div className="mt-4 max-w-3xl space-y-3 text-sm leading-6 text-muted-foreground">
          <p>
            The {market.name} market opens at {formatTime(market.open_time)} and closes at{" "}
            {formatTime(market.close_time)}. The board shows the three digit open panna, the two digit
            jodi and the three digit close panna after every declared result.
          </p>
          <p>
            MAHADEV777 is an information page. It shows results, charts and rates from the live feed
            and takes no stakes, deposits or payouts.
          </p>
        </div>
        <dl className="mt-5 grid max-w-xl grid-cols-2 gap-3">
          <div className="rounded-xl border border-border/80 bg-card px-4 py-3">
            <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Open time</dt>
            <dd className="mt-1 font-display text-lg font-bold text-brand-brown">{formatTime(market.open_time)}</dd>
          </div>
          <div className="rounded-xl border border-border/80 bg-card px-4 py-3">
            <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Close time</dt>
            <dd className="mt-1 font-display text-lg font-bold text-brand-brown">{formatTime(market.close_time)}</dd>
          </div>
        </dl>
        <p className="mt-6 text-xs text-muted-foreground">
          <Link href="/" className="font-semibold text-brand-brown hover:underline">
            Back to the live MAHADEV777 dashboard
          </Link>{" "}
          — {SITE_URL.replace(/^https?:\/\//, "")}
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
