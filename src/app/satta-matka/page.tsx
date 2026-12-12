import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/satta-matka";
const TITLE = "Satta Matka: What It Is and How It Works";
const DESCRIPTION =
  "Satta Matka explained in plain words: where it came from, how a market declares its number, the jodi and panna, and how to read results on MAHADEV777.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "satta matka",
    "satta matka game",
    "satta matka result",
    "satta matka chart",
    "satta matka information",
    "satta king information",
    "satta matka app",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Satta Matka guide on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "What is Satta Matka?",
    answer:
      "Satta Matka is a number game in which a market declares a result made of an open panna, a jodi and a close panna. Players compare the declared number with their slip. The result is published for everyone to read.",
  },
  {
    question: "Is Satta Matka the same as matka?",
    answer:
      "Yes. Satta Matka is the common name for the same game. Matka is the older name, and Satta Matka is the name most players use today.",
  },
  {
    question: "How do I read a Satta Matka result?",
    answer:
      "Read the three parts in order: open panna, jodi, close panna. For the result 467-79-239, the open panna is 467, the jodi is 79 and the close panna is 239.",
  },
  {
    question: "Does MAHADEV777 take a Satta Matka booking?",
    answer:
      "No. The site shows declared results, charts and rates only. It takes no stake, deposit or payment.",
  },
];

export default function SattaMatkaPage() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Satta Matka: what it is and how it works"
      intro="The meaning of Satta Matka, the parts of a result, and how to read the number on MAHADEV777."
      path={PATH}
      breadcrumb="Satta Matka"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Satta Matka",
              faq: FAQ,
            }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What Satta Matka is</h2>
      <p>
        Satta Matka is a number game played on declared results. A market opens, takes entries up to the
        close time, and then declares a result made of an open panna, a jodi and a close panna. The number
        is published for everyone to read. MAHADEV777 shows that number, the chart and the rate. It does not
        take a booking.
      </p>
      <p>
        The game is also called matka. The two names point to the same thing: a declared number read from a
        market, with a record kept over time.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">The parts of the result</h2>
      <p>
        Every Satta Matka result has three parts. The open panna is a three digit number. The jodi is a two
        digit number made from the last digit of the open panna and the last digit of the close panna. The
        close panna is a three digit number. A full line reads 467-79-239.
      </p>
      <p>
        The <Link href="/how-to-read-matka-result" className="font-semibold text-brand-brown hover:underline">guide to reading a result</Link>{" "}
        shows a worked example, and the{" "}
        <Link href="/jodi-chart-guide" className="font-semibold text-brand-brown hover:underline">jodi chart guide</Link>{" "}
        explains the two digit pair.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Markets that declare a result</h2>
      <p>
        Many markets declare a result each day. Kalyan, Milan Day, Milan Night, Rajdhani Day, Madhur Day and
        Sridevi are common ones. Each has its own open and close time. The{" "}
        <Link href="/matka-result-time" className="font-semibold text-brand-brown hover:underline">result time table</Link>{" "}
        lists them all, read from the live feed.
      </p>
      <p>
        Each market has its own result page, for example{" "}
        <Link href="/result/kalyan" className="font-semibold text-brand-brown hover:underline">Kalyan result</Link>.
        The page shows the live status, the last 20 results and the chart.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Starline and jackpot</h2>
      <p>
        Starline runs short sessions through the day instead of one result. The jackpot board runs hourly.
        Both have their own pages and their own result format. Read the{" "}
        <Link href="/starline-result-guide" className="font-semibold text-brand-brown hover:underline">Starline result guide</Link>{" "}
        and the{" "}
        <Link href="/starline" className="font-semibold text-brand-brown hover:underline">Starline page</Link>{" "}
        for the session list.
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
