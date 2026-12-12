import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { APP_DOWNLOAD_URL, OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/satta-matka-app";
const TITLE = "Satta Matka App for Live Results";
const DESCRIPTION =
  "The MAHADEV777 satta matka app puts live market results, the jodi chart, the pana chart, starline and the jackpot board on your phone. Light file, no sign-up.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["satta matka app", "matka result app", "satta matka result app", "matka app download"],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 satta matka app" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "Is the app free?",
    answer: "Yes. The app is free to download and free to use. It has no paid plan and no in-app purchase.",
  },
  {
    question: "Does the app need a sign-up?",
    answer: "No. There is no account, no login and no password. Open the app and the board loads.",
  },
  {
    question: "How big is the file?",
    answer:
      "The phone build is small, under 30 MB. It installs on Android 7 and later. A stable internet link is enough to load the result board.",
  },
  {
    question: "Which sections are in the app?",
    answer:
      "The live result board, every market result page, the jodi and pana chart, starline sessions, the jackpot board, winners and the game rate table.",
  },
];

export default function SattaMatkaAppPage() {
  return (
    <ContentPage
      eyebrow="App"
      title="Satta Matka app for live results"
      intro="Keep the full result board in your pocket: every market, the chart room, starline, jackpot and the rate table."
      path={PATH}
      breadcrumb="Satta Matka app"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({ title: TITLE, description: DESCRIPTION, path: PATH, breadcrumbName: "Satta Matka app", faq: FAQ }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What the app shows</h2>
      <p>
        The app is the phone version of this site. It shows the same live feed, so the number on the app
        matches the number on the web page. Open it for a quick check and close it again. There is no
        waiting screen and no long menu.
      </p>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>Today&apos;s result for every regular market, with status and timing.</li>
        <li>The market page with open panna, jodi, close panna and the last 20 results.</li>
        <li>The jodi and pana chart across all markets.</li>
        <li>Starline sessions and the hourly jackpot board.</li>
        <li>The winners list and the current game rates.</li>
      </ul>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">How to install on Android</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Tap the Download App button on this page.</li>
        <li>Wait for the file to finish. It saves in the Downloads folder.</li>
        <li>Open the file. Android asks for permission to install from this source. Allow it once.</li>
        <li>Tap Install, then Open.</li>
      </ol>
      <p>
        If the phone blocks the file, open Settings, then Apps, then Special access, then Install unknown
        apps, and allow the browser you used. Then open the file again.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Why a small app beats a browser tab</h2>
      <p>
        A result board is checked many times a day. The app opens straight to the board, keeps the last
        view ready and uses less data than a full browser page. It also sends no account data, because
        there is no account.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What the app does not do</h2>
      <p>
        The app is a result reader. It does not take a stake, a deposit or a payment. It has no wallet and
        no payout page. If you need the rules, read the{" "}
        <Link href="/terms" className="font-semibold text-brand-brown hover:underline">
          terms of use
        </Link>{" "}
        and the{" "}
        <Link href="/disclaimer" className="font-semibold text-brand-brown hover:underline">
          disclaimer
        </Link>
        .
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Web or app?</h2>
      <p>
        Both use the same data. The web pages are best for a search and a long chart. The app is best for a
        fast check on the move. Try the{" "}
        <Link href="/markets" className="font-semibold text-brand-brown hover:underline">
          market board
        </Link>{" "}
        in the browser first, then decide.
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
        <p className="text-sm text-muted-foreground">Install the app and keep the board ready.</p>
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
