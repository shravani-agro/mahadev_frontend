import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { APP_DOWNLOAD_URL, OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/matka-play";
const TITLE = "Matka Play Guide and Live Result Board";
const DESCRIPTION =
  "How matka play works in a day market and a night market: play hours, the result flow, jodi and pana types, and where to read the live result after play.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["matka play", "kalyan result play", "matka play online", "satta matka play"],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Matka play guide on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "What is matka play?",
    answer:
      "Matka play is the round a player takes part in: pick a market, pick a number type and wait for the declared result. Play hours run from the market open time to the close time.",
  },
  {
    question: "What is Kalyan result play?",
    answer:
      "Kalyan result play means following the Kalyan market round and its declared result. Kalyan opens in the morning and closes near 9:30 PM IST. The result page shows the open panna, jodi and close panna.",
  },
  {
    question: "Can I play on MAHADEV777?",
    answer:
      "No. MAHADEV777 is a result and chart site. It does not run a round, take a stake or pay a prize. It shows the declared result and the records.",
  },
  {
    question: "When is the result declared?",
    answer:
      "A regular market declares one result a day, a few minutes after its close time. Starline sessions declare a result every hour. The jackpot board declares a result each hour as well.",
  },
];

export default function MatkaPlayPage() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Matka play: how a round works"
      intro="A short guide to play hours, the three number types and the moment the result appears on the board."
      path={PATH}
      breadcrumb="Matka play"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({ title: TITLE, description: DESCRIPTION, path: PATH, breadcrumbName: "Matka play", faq: FAQ }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Play hours</h2>
      <p>
        A regular market has one open time and one close time. Play runs inside that window only. Day
        markets such as Milan Day and Rajdhani Day close in the afternoon. Night markets such as Kalyan,
        Milan Night and Main Bazar close after 8 PM. The market page always shows the current status: Open,
        Result declared, Awaited or Holiday.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">The result flow</h2>
      <p>
        After the market closes, the board draws the result in two parts. First comes the open panna, a
        three digit number. Then comes the close panna, a second three digit number. The jodi is made from
        the last digit of the open panna and the last digit of the close panna.
      </p>
      <p>
        Example: the open panna is 467, so the open digit is 7. The close panna is 239, so the close digit
        is 9. The jodi is 79 and the full result reads 467-79-239.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Number types you can follow</h2>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>Single digit: one number from 0 to 9.</li>
        <li>Jodi: a two digit pair, for example 79.</li>
        <li>Single pana: a three digit panel with three different digits.</li>
        <li>Double pana: a three digit panel with one repeated digit.</li>
        <li>Triple pana: a three digit panel such as 000 or 777.</li>
        <li>Sangam: a mix of a digit and a pana.</li>
      </ul>
      <p>
        The payout for each type sits on the{" "}
        <Link href="/rates" className="font-semibold text-brand-brown hover:underline">
          game rate page
        </Link>
        . The rate is set by the operator and can change, so read the live table before you use it.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Where to read the result</h2>
      <p>
        The market board shows today&apos;s number for every market. For a single market, open its page, for
        example{" "}
        <Link href="/result/kalyan" className="font-semibold text-brand-brown hover:underline">
          Kalyan result today
        </Link>
        . The{" "}
        <Link href="/charts" className="font-semibold text-brand-brown hover:underline">
          jodi and pana chart
        </Link>{" "}
        lists the last 60 records across all markets, and{" "}
        <Link href="/starline" className="font-semibold text-brand-brown hover:underline">
          starline
        </Link>{" "}
        covers the hourly sessions.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Play with clear eyes</h2>
      <p>
        Matka play involves money and risk. Results are random, and no chart can predict the next number.
        Past records help you read the board, not predict it. Play only what you can afford to lose, and
        only if the law where you live allows it.
      </p>
      <p>
        MAHADEV777 does not take play, a stake, a deposit or a payment. It shows declared results and
        records. See the{" "}
        <Link href="/disclaimer" className="font-semibold text-brand-brown hover:underline">
          disclaimer
        </Link>{" "}
        for the full statement.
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

      <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-premium">
        <p className="text-sm text-muted-foreground">Get the whole board on your phone.</p>
        <a
          href={APP_DOWNLOAD_URL}
          className="btn-shine mt-3 inline-flex h-11 items-center gap-2 rounded-md bg-gradient-to-r from-brand-gold via-amber-300 to-brand-gold px-5 text-sm font-bold text-brand-deep shadow-gold"
        >
          Download App
        </a>
      </div>
    </ContentPage>
  );
}
