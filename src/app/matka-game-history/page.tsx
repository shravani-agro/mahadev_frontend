import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/matka-game-history";
const TITLE = "Matka Game History and Number Statistics";
const DESCRIPTION =
  "A short history of matka, how the number draw works, and how to read historical number charts, frequency tables and trends without over-reading them.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "matka game history",
    "matka history",
    "number game statistics",
    "number statistics",
    "historical number charts",
    "matka chart information",
    "matka result information",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Matka game history on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "Where did matka start?",
    answer:
      "Matka began with number draws from a pot. Over time markets fixed their own open and close times and started publishing a result line of open panna, jodi and close panna.",
  },
  {
    question: "What is a historical number chart?",
    answer:
      "It is the record of declared results for one market over time. It lists the date, the open panna, the jodi and the close panna for each day.",
  },
  {
    question: "Do past numbers predict the next result?",
    answer:
      "No. Each draw is separate. A chart helps you read the record and spot gaps, but it cannot predict the next declared number.",
  },
  {
    question: "How far back does the chart go?",
    answer:
      "The market page shows the last 20 declared results. The jodi and pana chart page shows a longer record for every active market.",
  },
];

export default function MatkaGameHistoryPage() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Matka game history and number statistics"
      intro="A short history of matka, how the draw works, and how to read historical charts without over-reading them."
      path={PATH}
      breadcrumb="Matka game history"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Matka game history",
              faq: FAQ,
            }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">A short history</h2>
      <p>
        Matka started as a draw from a pot. The name comes from that pot. Over time markets fixed their own
        open and close times and began publishing a result line: open panna, jodi, close panna. Today each
        market declares one result per day, and the record is kept as a chart.
      </p>
      <p>
        The game spread across Indian cities, and each city market kept its own timing and its own chart. That
        is why Kalyan, Milan and Rajdhani each have a separate result page.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">How the draw works</h2>
      <p>
        A market opens at its open time and closes at its close time. After the close, the operator draws the
        open panna, the jodi and the close panna. The number is published to the result feed, and the market
        page updates within minutes. The{" "}
        <Link href="/matka-result-time" className="font-semibold text-brand-brown hover:underline">result time table</Link>{" "}
        lists the time for every market.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Reading historical charts</h2>
      <p>
        A historical chart lists one row per day: the date, the open panna, the jodi and the close panna. Read
        it to see what was declared, not to guess what comes next. The{" "}
        <Link href="/charts" className="font-semibold text-brand-brown hover:underline">jodi and pana chart page</Link>{" "}
        shows the record for every active market.
      </p>
      <p>
        Frequency tables count how often each jodi or panna appeared in a period. They describe the past only.
        They do not change the chance of the next draw.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Number statistics in plain words</h2>
      <p>
        There are 100 jodi numbers, from 00 to 99. Over a long record each jodi should appear about the same
        number of times. A gap, where one jodi has not appeared for a while, is normal and does not mean it
        is due. Treat any claim that a number is due with care.
      </p>
      <p>
        The <Link href="/jodi-chart-guide" className="font-semibold text-brand-brown hover:underline">jodi chart guide</Link>{" "}
        explains the two digit pair, and the{" "}
        <Link href="/matka-game" className="font-semibold text-brand-brown hover:underline">matka game guide</Link>{" "}
        explains the game types.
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
    </ContentPage>
  );
}
