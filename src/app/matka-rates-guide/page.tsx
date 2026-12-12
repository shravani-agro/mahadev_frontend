import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/matka-rates-guide";
const TITLE = "Matka Game Rates Explained";
const DESCRIPTION =
  "What matka game rates mean, how payout multiples work for jodi, panna, half sangam and full sangam, and why rates shown on the site are information only.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "matka game rates",
    "matka rates",
    "matka full game rate",
    "jodi rate",
    "panna rate",
    "sangam rate",
    "matka rate chart",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Matka game rates on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "What is a matka game rate?",
    answer:
      "A rate is the multiple paid for a winning game type. For example, a jodi rate of 90 means a winning jodi pays 90 times the stake. Rates vary by market and by game type.",
  },
  {
    question: "Where can I see the current rates?",
    answer:
      "The rates page lists the current rate for every game type and every market. The rates come from the live feed, so they reflect the current board.",
  },
  {
    question: "Do rates change?",
    answer:
      "Yes. A market can change its rates. The rates page reads the live feed, so it shows the current number, not an old one.",
  },
  {
    question: "Does MAHADEV777 pay winnings?",
    answer:
      "No. The site shows rates as information only. It takes no stake, deposit or payment and pays no prize.",
  },
];

export default function MatkaRatesGuidePage() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Matka game rates explained"
      intro="What a rate is, how the multiples work for each game type, and where to read the current board."
      path={PATH}
      breadcrumb="Matka rates guide"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Matka rates guide",
              faq: FAQ,
            }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What a rate is</h2>
      <p>
        A matka rate is the multiple paid for a winning game type. If the jodi rate is 90, a winning jodi pays
        90 times the stake. Different game types have different multiples, and different markets can set
        different rates. The rate tells you the payoff, not the chance of winning.
      </p>
      <p>
        The <Link href="/rates" className="font-semibold text-brand-brown hover:underline">game rates page</Link>{" "}
        shows the current board for every market and every game type.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Rates by game type</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li><span className="font-semibold text-brand-ink">Jodi:</span> a two digit number, 00 to 99.</li>
        <li><span className="font-semibold text-brand-ink">Single panna:</span> a three digit panel with all digits different.</li>
        <li><span className="font-semibold text-brand-ink">Double panna:</span> a panel with two digits the same.</li>
        <li><span className="font-semibold text-brand-ink">Triple panna:</span> a panel with all three digits the same.</li>
        <li><span className="font-semibold text-brand-ink">Half sangam:</span> one panna and one jodi from the same result.</li>
        <li><span className="font-semibold text-brand-ink">Full sangam:</span> the open panna and the close panna together.</li>
      </ul>
      <p>
        The <Link href="/matka-game" className="font-semibold text-brand-brown hover:underline">matka game guide</Link>{" "}
        explains each type, and the{" "}
        <Link href="/matka-game-history" className="font-semibold text-brand-brown hover:underline">history page</Link>{" "}
        shows how often each number has appeared.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Reading the board</h2>
      <p>
        Read the rate next to the game type and the market. A higher multiple means a lower chance of
        winning, because the number is harder to hit. Do not read a rate as a promise of profit. It is a
        payoff rule set by the market.
      </p>
      <p>
        Rates change, so check the board before you rely on a number. The page reads the live feed, so a
        reload is enough.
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
