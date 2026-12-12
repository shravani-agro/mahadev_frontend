import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/matka-game";
const TITLE = "Matka Game: Rules, Types and Rates";
const DESCRIPTION =
  "Learn how the matka game works: the open and close panna, the jodi, common game types such as jodi, panna and sangam, and how the declared result is read.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "matka game",
    "matka full game",
    "matka game rate",
    "matka game rates",
    "matka rules",
    "jodi game",
    "panna game",
    "sangam game",
    "half sangam",
    "full sangam",
    "matka number game",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Matka game guide on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "What is the matka game?",
    answer:
      "Matka is a number game. A market declares one result per day. The result has an open panna, a jodi and a close panna. Players compare the declared numbers with their slip.",
  },
  {
    question: "What are the main game types in matka?",
    answer:
      "The common types are jodi, single panna, double panna, triple panna, half sangam and full sangam. Each type uses a different part of the declared result and pays a different multiple.",
  },
  {
    question: "How is a matka result declared?",
    answer:
      "After the close time, the operator draws the open panna, the jodi and the close panna. The number reaches the result feed, and the market page updates within minutes.",
  },
  {
    question: "Does MAHADEV777 run the matka game?",
    answer:
      "No. This site only shows declared results, charts and rates. It takes no stake, deposit or payment and pays no prize.",
  },
];

export default function MatkaGamePage() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Matka game: rules, types and rates"
      intro="What the matka game is, the parts of a result, the common game types and how the declared number is read."
      path={PATH}
      breadcrumb="Matka game"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Matka game",
              faq: FAQ,
            }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What the matka game is</h2>
      <p>
        Matka is a number game played on declared results. A market has an open time and a close time. After
        the close, the operator draws three numbers: the open panna, the jodi and the close panna. Players
        compare those numbers with the slip they hold. The site shows the declared number and the record only.
      </p>
      <p>
        The name comes from the old practice of drawing numbers from a pot, called a matka. Today the draw
        is done by the market operator, and the result is published for everyone to read.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">The parts of a result</h2>
      <p>
        A full matka result line has three parts. The open panna is a three digit number drawn at the open.
        The jodi is a two digit number made from the last digit of the open panna and the last digit of the
        close panna. The close panna is a three digit number drawn at the close. A result line looks like
        467-79-239.
      </p>
      <p>
        The <Link href="/how-to-read-matka-result" className="font-semibold text-brand-brown hover:underline">guide to reading a result</Link>{" "}
        walks through a worked example, and the{" "}
        <Link href="/jodi-chart-guide" className="font-semibold text-brand-brown hover:underline">jodi chart guide</Link>{" "}
        explains the two digit pair.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Common game types</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li><span className="font-semibold text-brand-ink">Jodi:</span> a two digit number from 00 to 99.</li>
        <li><span className="font-semibold text-brand-ink">Single panna:</span> one three digit panel with all digits different.</li>
        <li><span className="font-semibold text-brand-ink">Double panna:</span> a panel with two digits the same.</li>
        <li><span className="font-semibold text-brand-ink">Triple panna:</span> a panel with all three digits the same.</li>
        <li><span className="font-semibold text-brand-ink">Half sangam:</span> one panna and one jodi from the same result.</li>
        <li><span className="font-semibold text-brand-ink">Full sangam:</span> the open panna and the close panna together.</li>
      </ul>
      <p>
        Each type uses a different part of the declared result. The{" "}
        <Link href="/rates" className="font-semibold text-brand-brown hover:underline">game rates page</Link>{" "}
        shows the current multiple for each type, and the{" "}
        <Link href="/matka-rates-guide" className="font-semibold text-brand-brown hover:underline">rates guide</Link>{" "}
        explains how to read them.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Day markets and night markets</h2>
      <p>
        A day market opens in the morning or afternoon and closes the same day. A night market opens in the
        evening and closes near midnight. The{" "}
        <Link href="/matka-result-time" className="font-semibold text-brand-brown hover:underline">result time table</Link>{" "}
        lists the open and close time for every active market, read from the live feed.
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
