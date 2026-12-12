import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { APP_DOWNLOAD_URL, OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/kalyan-matka-app";
const TITLE = "Kalyan Matka App and Result Today";
const DESCRIPTION =
  "Follow Kalyan Matka on your phone: live Kalyan result today, the Kalyan jodi chart, open and close timing, and the last 20 declared Kalyan results.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["kalyan matka app", "kalyan result play", "kalyan matka result", "kalyan matka"],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Kalyan Matka app on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "What time is the Kalyan result?",
    answer:
      "Kalyan opens in the morning and closes near 9:30 PM IST. The result is declared a few minutes after the close. The Kalyan result page shows the live status, so you never have to guess.",
  },
  {
    question: "How do I read the Kalyan jodi?",
    answer:
      "The Kalyan jodi is the middle two digits of the full result. If the result is 467-79-239, the open panna is 467, the jodi is 79 and the close panna is 239.",
  },
  {
    question: "Does the app show old Kalyan results?",
    answer:
      "Yes. The Kalyan result page lists the last 20 results with the date, the open panna, the jodi and the close panna.",
  },
  {
    question: "Is Kalyan Matka on the app free to read?",
    answer: "Yes. Every Kalyan number on the site and in the app is free to read. There is no login.",
  },
];

export default function KalyanMatkaAppPage() {
  return (
    <ContentPage
      eyebrow="Market focus"
      title="Kalyan Matka on your phone"
      intro="Kalyan is the busiest market on the board. Here is how to follow its result, jodi and timing from the app."
      path={PATH}
      breadcrumb="Kalyan Matka app"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({ title: TITLE, description: DESCRIPTION, path: PATH, breadcrumbName: "Kalyan Matka app", faq: FAQ }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Kalyan result today</h2>
      <p>
        The{" "}
        <Link href="/result/kalyan" className="font-semibold text-brand-brown hover:underline">
          Kalyan result page
        </Link>{" "}
        loads the latest declared number on the server, so you see the open panna, the jodi and the close
        panna at once. The page also shows the open and close time and the current status. The app opens
        the same page.
      </p>
      <p>
        Before the result is declared, the page says Awaited. After it, the page shows the number and the
        status changes to Result declared. A rest day shows Holiday.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Kalyan timing</h2>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>Open: morning session.</li>
        <li>Close: near 9:30 PM IST.</li>
        <li>Result: a few minutes after the close.</li>
      </ul>
      <p>
        The market page always prints the exact open and close time from the live feed. Use that time, not
        an old screenshot, because a holiday or a clock change can move it.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Kalyan chart</h2>
      <p>
        The Kalyan jodi chart is a date wise list of the open digit and the close digit. The pana chart lists
        the three digit panels. A red jodi marks a double or a cut number, for example 11, 22, 05 or 50. The{" "}
        <Link href="/charts" className="font-semibold text-brand-brown hover:underline">
          chart room
        </Link>{" "}
        shows the latest records for every market, Kalyan included.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Kalyan result play</h2>
      <p>
        Players often follow Kalyan through the full day. The safe way is to read the result and the chart,
        and to treat the record as history, not as a forecast. No chart can tell you the next Kalyan number.
      </p>
      <p>
        MAHADEV777 does not take a Kalyan entry, a stake or a payment. It shows the declared result, the
        chart and the rate table only. Read the{" "}
        <Link href="/disclaimer" className="font-semibold text-brand-brown hover:underline">
          disclaimer
        </Link>{" "}
        before you use the numbers.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Other markets</h2>
      <p>
        Kalyan sits beside Milan Day, Milan Night, Rajdhani Day, Rajdhani Night, Main Bazar, Time Bazar,
        Madhur Day, Madhur Night, Sridevi and Bangalore. Open the{" "}
        <Link href="/markets" className="font-semibold text-brand-brown hover:underline">
          market board
        </Link>{" "}
        to see all of them with today&apos;s number.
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
        <p className="text-sm text-muted-foreground">Get the Kalyan board on your phone.</p>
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
