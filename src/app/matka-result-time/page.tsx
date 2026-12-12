import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { getDashboard, regularMarkets } from "@/lib/matka-data";
import { formatTime } from "@/lib/matka";
import { marketPageUrl, marketSlug } from "@/lib/seo";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/matka-result-time";
const TITLE = "Matka Result Time Table – Open and Close";
const DESCRIPTION =
  "See the open and close time for every active matka market, plus when the result is declared after the close. The table reads the live feed, so the time is never out of date.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "matka result time",
    "matka time table",
    "kalyan result time",
    "satta matka result time",
    "matka market time",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Matka result time table on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "When is the result declared?",
    answer:
      "A market declares its result a few minutes after it closes. The close time is the last time for an entry, not the time of the number. The market page shows the live status, so you can see when the number is out.",
  },
  {
    question: "Do the times change?",
    answer:
      "Yes, a market can change its open or close time. This page reads the live feed on every visit, so it shows the current time, not an old fixed time.",
  },
  {
    question: "What is the difference between open and close time?",
    answer:
      "The open time is when the market starts taking entries for the open panna. The close time is the last time to enter the close panna. After the close, the operator draws the result.",
  },
  {
    question: "Which markets are in the table?",
    answer:
      "Every active regular market. Starline sessions and the jackpot board run a different schedule, so they have their own pages.",
  },
];

export default async function MatkaResultTimePage() {
  const data = await getDashboard();
  const markets = regularMarkets(data.markets);

  return (
    <ContentPage
      eyebrow="Guide"
      title="Matka result time table"
      intro="Open and close time for every active market, read from the live feed, and what happens between the close and the declared number."
      path={PATH}
      breadcrumb="Result time table"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Matka result time table",
              faq: FAQ,
            }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Today&apos;s market times</h2>
      <p>
        The table below is the live schedule. All times are India Standard Time. The status column shows
        whether the market is open for entries, closed, or has declared its result.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-sm">
          <thead className="bg-muted/60 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 py-3 font-semibold">Market</th>
              <th scope="col" className="px-3 py-3 font-semibold">Open</th>
              <th scope="col" className="px-3 py-3 font-semibold">Close</th>
              <th scope="col" className="px-3 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {markets.map((market) => (
              <tr key={market.id} className="border-t border-border/60">
                <td className="px-3 py-3 font-semibold text-brand-ink">
                  <Link href={`/result/${marketSlug(market.name)}`} className="hover:text-brand-brown hover:underline">
                    {market.name}
                  </Link>
                </td>
                <td className="px-3 py-3 tabular-nums">{formatTime(market.open_time)}</td>
                <td className="px-3 py-3 tabular-nums">{formatTime(market.close_time)}</td>
                <td className="px-3 py-3 capitalize">{market.status ?? "—"}</td>
              </tr>
            ))}
            {markets.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-3 py-8 text-center text-sm text-muted-foreground">
                  The schedule is loading from the live feed.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">After the close time</h2>
      <p>
        A market result is not instant. When the close time passes, the operator draws the open panna, the
        jodi and the close panna. The declared number then reaches the feed, and the market page updates
        within seconds. Most markets take a few minutes between the close and the number.
      </p>
      <p>
        If the number still shows as awaited, check the{" "}
        <Link href="/markets" className="font-semibold text-brand-brown hover:underline">
          live market board
        </Link>{" "}
        once, then open the{" "}
        <Link href="/result/kalyan" className="font-semibold text-brand-brown hover:underline">
          Kalyan result page
        </Link>{" "}
        or any other market page. Those pages refresh with the feed, so a reload is enough.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Day markets and night markets</h2>
      <p>
        A day market opens in the morning or afternoon and closes the same day. A night market opens in the
        evening and closes near midnight. The table is sorted by the usual order of the day, so it reads
        from the first market to open to the last.
      </p>
      <p>
        Starline runs short sessions through the day instead of one open and one close. Read the{" "}
        <Link href="/starline-result-guide" className="font-semibold text-brand-brown hover:underline">
          Starline result guide
        </Link>{" "}
        for that schedule, and the{" "}
        <Link href="/jodi-chart-guide" className="font-semibold text-brand-brown hover:underline">
          jodi chart guide
        </Link>{" "}
        to read the pair after the result is out.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Frequently asked questions</h2>
      <dl className="space-y-4">
        {FAQ.map((item) => (
          <div key={item.question} className="rounded-xl border border-border/80 bg-card p-4">
            <dt className="font-semibold text-brand-ink">
              <h3>{item.question}</h3>
            </dt>
            <dd className="mt-1.5 text-sm leading-6">{item.answer}</dd>
          </div>
        ))}
      </dl>

      <p className="text-xs">
        Each market name links to its result page, for example{" "}
        <a href={marketPageUrl("Kalyan")} className="font-semibold text-brand-brown hover:underline">
          mahadev777.net/result/kalyan
        </a>
        .
      </p>
    </ContentPage>
  );
}
