import type { Metadata } from "next";
import { CalendarDays, ChartLine } from "lucide-react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PageSchema } from "@/components/PageSchema";
import { formatDate, isRedJodi, splitResult } from "@/lib/matka";
import { getDashboard } from "@/lib/matka-data";
import { OG_IMAGE, SITE_NAME } from "@/lib/seo";

export const dynamic = "force-dynamic";

const TITLE = "Matka Jodi Chart & Pana Chart – Daily Record";
const DESCRIPTION =
  "Read the jodi chart and the pana chart for every MAHADEV777 market. The latest daily record with open panna, jodi and close panna, and red jodi for double and cut numbers.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/charts" },
  openGraph: {
    type: "website",
    url: "/charts",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 jodi and pana chart" }],
  },
};

export default async function ChartsPage() {
  const data = await getDashboard();
  const rows = data.results
    .filter((row) => Boolean(row.result && /\d/.test(row.result)))
    .slice(0, 60)
    .map((row) => ({ ...row, ...splitResult(row.result) }));

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader active="/charts" />
      <PageSchema name="Jodi and pana chart" path="/charts" />

      <section className="gold-glow bg-brand-deep py-12 text-brand-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Chart room</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">Jodi and pana chart</h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-brand-cream/75">
            The latest {rows.length} records from the live result feed. Use the home dashboard chart room
            to filter by date and market.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-premium">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-gradient-to-r from-brand-brown to-brand-deep px-4 py-3 text-brand-cream sm:px-5">
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide">
              <CalendarDays className="size-4 text-brand-gold" aria-hidden="true" />
              Daily record
            </span>
            <span className="rounded-full bg-brand-gold/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-brand-gold">
              Jodi &amp; pana
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="sticky top-0 bg-muted/60 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">Date</th>
                  <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">Market</th>
                  <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">Open panna</th>
                  <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">Jodi</th>
                  <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">Close panna</th>
                  <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">Full result</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={`${row.result_date}-${row.market_name}-${index}`} className="border-t border-border/60">
                    <td className="whitespace-nowrap px-4 py-3 tabular-nums text-muted-foreground sm:px-5">
                      {formatDate(row.result_date)}
                    </td>
                    <th scope="row" className="px-4 py-3 font-semibold sm:px-5">
                      {row.market_name}
                    </th>
                    <td className="px-4 py-3 font-display font-bold tracking-wider text-brand-brown sm:px-5">
                      {row.openPanna || "—"}
                    </td>
                    <td className="px-4 py-3 sm:px-5">
                      <span
                        className={`inline-flex min-w-9 justify-center rounded px-1.5 py-0.5 font-display text-sm font-bold tracking-wider ${
                          isRedJodi(row.jodi) ? "bg-rose-500/15 text-rose-600" : "text-brand-ink"
                        }`}
                      >
                        {row.jodi || "—"}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-display font-bold tracking-wider text-brand-brown sm:px-5">
                      {row.closePanna || "—"}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 tabular-nums text-muted-foreground sm:px-5">
                      {row.result || "—"}
                    </td>
                  </tr>
                ))}
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-sm text-muted-foreground">
                      No records yet. The table fills itself after the next result.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 max-w-3xl space-y-3 text-sm leading-6 text-muted-foreground">
          <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-brand-ink">
            <ChartLine className="size-5 text-brand-gold" aria-hidden="true" />
            How to read the chart
          </h2>
          <p>
            The open panna is the first three digit number. The close panna is the second three digit
            number. The jodi is the two digit number that joins them, and the full result writes all
            three parts.
          </p>
          <p>
            A red jodi marks a double number or a cut number. For example 11, 22, 05 and 50 are red.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
