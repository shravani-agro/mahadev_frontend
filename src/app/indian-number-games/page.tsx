import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/indian-number-games";
const TITLE = "Indian Number Games Explained Simply";
const DESCRIPTION =
  "How Indian number games like matka work: the draw, the result format, probability basics, and why past numbers do not predict the next declared number.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "indian number games",
    "online number games",
    "number guessing games",
    "probability games",
    "number statistics",
    "matka game",
    "satta matka",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Indian number games on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "What is an Indian number game?",
    answer:
      "It is a game played on a declared number. A market or draw declares a result, and players compare it with their slip. Matka is the best known example.",
  },
  {
    question: "How does a number game result work?",
    answer:
      "A market opens, takes entries up to the close time, and then declares a result. The result has a fixed format, such as open panna, jodi and close panna in matka.",
  },
  {
    question: "Are number games about probability?",
    answer:
      "Yes. Each draw is separate, and every number has the same chance in a fair draw. Past results do not change the chance of the next one.",
  },
  {
    question: "Does MAHADEV777 run a number game?",
    answer:
      "No. The site shows declared results, charts and rates only. It takes no stake, deposit or payment.",
  },
];

export default function IndianNumberGamesPage() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Indian number games explained simply"
      intro="How Indian number games like matka work, the result format, and why past numbers do not predict the next one."
      path={PATH}
      breadcrumb="Indian number games"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Indian number games",
              faq: FAQ,
            }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">How a number game works</h2>
      <p>
        An Indian number game is played on a declared result. A market opens at a fixed time, takes entries
        up to the close time, and then declares a number in a fixed format. Players compare the declared
        number with their slip. The result is published for everyone to read.
      </p>
      <p>
        Matka is the best known example. A matka result has an open panna, a jodi and a close panna, and is
        declared once per day per market. The{" "}
        <Link href="/matka-game" className="font-semibold text-brand-brown hover:underline">matka game guide</Link>{" "}
        explains the parts and the game types.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Probability in plain words</h2>
      <p>
        Each draw is separate. In a fair draw every number has the same chance, and the past result does not
        change the next one. A chart that shows gaps or streaks describes history only. It cannot predict
        the next declared number.
      </p>
      <p>
        The <Link href="/matka-game-history" className="font-semibold text-brand-brown hover:underline">matka game history page</Link>{" "}
        explains frequency tables and gaps in more detail.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Online number games and mobile apps</h2>
      <p>
        Many players now read results on a phone. A good app or site shows the live result, the chart and the
        market times without asking for a deposit. The{" "}
        <Link href="/matka-app-review" className="font-semibold text-brand-brown hover:underline">matka app review</Link>{" "}
        lists what to check before you install, and the{" "}
        <Link href="/android-matka-app" className="font-semibold text-brand-brown hover:underline">Android app page</Link>{" "}
        explains the MAHADEV777 app.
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
