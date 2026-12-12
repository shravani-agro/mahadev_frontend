import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/jodi-chart-guide";
const TITLE = "Matka Jodi Chart Guide and Red Jodi";
const DESCRIPTION =
  "Learn how to read the matka jodi chart: the open and close pair for each market, why some jodi numbers are red, and how the jodi differs from the panna chart.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["jodi chart", "matka jodi chart", "kalyan jodi chart", "red jodi", "jodi pana chart"],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Matka jodi chart guide on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "What is a jodi in matka?",
    answer:
      "The jodi is the two digit number of a result. It is the last digit of the open panna followed by the last digit of the close panna. If the result is 467-79-239, the jodi is 79.",
  },
  {
    question: "What does a red jodi mean on the chart?",
    answer:
      "A red jodi marks a number where both digits are the same, for example 00, 11 or 77, or a number that has already come as a cut number in the same market. The colour is only a reading aid. It does not change the number.",
  },
  {
    question: "Where can I see today's jodi chart?",
    answer:
      "Open the jodi chart page. It shows every active market with its open jodi and close jodi for the latest day, so you can compare markets side by side.",
  },
  {
    question: "Is the jodi chart the same as the pana chart?",
    answer:
      "No. The jodi chart shows two digit pairs. The pana chart shows the three digit open and close panels. Both come from the same declared result.",
  },
  {
    question: "Does MAHADEV777 take a jodi booking?",
    answer:
      "No. The chart is a record of declared results. The site takes no stake, deposit or payment.",
  },
];

export default function JodiChartGuidePage() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Matka jodi chart: how to read it"
      intro="What the jodi is, how the chart is laid out day by day, and why some numbers print in red."
      path={PATH}
      breadcrumb="Jodi chart guide"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Jodi chart guide",
              faq: FAQ,
            }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What the jodi is</h2>
      <p>
        A declared matka result has three parts: the open panna, the jodi and the close panna. The jodi is
        the middle two digit number. It is made from the last digit of the open panna and the last digit of
        the close panna. For the result 467-79-239, the open panna is 467, the jodi is 79 and the close
        panna is 239.
      </p>
      <p>
        Because a jodi uses only the last digit of each panna, there are exactly 100 jodi numbers, from 00
        to 99. The chart prints them side by side so a player can see which pair came on which day.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">How the chart is laid out</h2>
      <p>
        The chart has one row per day and one column per market. Each cell holds two numbers: the open jodi
        and the close jodi. A day market declares its open jodi in the afternoon and its close jodi in the
        evening or at night. A cell with two numbers means both halves are declared. A cell with one number
        means the open side is out and the close side is still awaited.
      </p>
      <p>
        Read the chart from the top down to see the recent trend of one market, or across a row to compare
        all markets for the same day. The{" "}
        <Link href="/charts" className="font-semibold text-brand-brown hover:underline">
          jodi and pana chart page
        </Link>{" "}
        shows both views and refreshes with the live feed.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Why some jodi numbers are red</h2>
      <p>
        Two kinds of jodi print in red on most charts. The first is a double number, where both digits are
        the same, such as 00, 11, 55 or 99. The second is a cut number, a number that has already appeared
        in the same market in the same cycle. The red colour is a reading aid only. The number itself is
        still the declared result.
      </p>
      <p>
        Do not mix the red marking with a rule about the next result. It is a record of what was declared,
        not a sign of what comes next.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Jodi chart and pana chart</h2>
      <p>
        The jodi chart holds two digit pairs. The pana chart holds the three digit panels, so it has four
        times as many columns. Both charts come from the same data. If a jodi on the chart does not match
        the panna, check the full result line on the market page:{" "}
        <Link href="/result/kalyan" className="font-semibold text-brand-brown hover:underline">
          Kalyan result
        </Link>{" "}
        shows the open panna, the jodi, the close panna and the last 20 results in one table.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">How to read a jodi chart in 3 steps</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Pick the market column you want to follow.</li>
        <li>Read the top row first. It is the latest declared day.</li>
        <li>Compare the pair with the full result on the market page to confirm it.</li>
      </ol>
      <p>
        The{" "}
        <Link href="/how-to-read-matka-result" className="font-semibold text-brand-brown hover:underline">
          guide to reading a result
        </Link>{" "}
        shows a worked example of the split, and the{" "}
        <Link href="/matka-result-time" className="font-semibold text-brand-brown hover:underline">
          result time table
        </Link>{" "}
        tells you when each market declares its number.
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
