import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { ContentPage } from "@/components/ContentPage";
import { APP_DOWNLOAD_URL, OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/matka-booking";
const TITLE = "Matka Booking Guide and Live Results";
const DESCRIPTION =
  "Learn how matka booking works: the open panna, jodi and close panna, market open and close time, the stake slip and where to read the declared result.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["matka booking", "matka booking app", "matka booking chart", "online matka booking"],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Matka booking guide on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "What is matka booking?",
    answer:
      "Matka booking is the step where a player picks a market, a bet type such as single digit, jodi or pana, and an amount before the market close time. The booking is recorded in a slip with the market name, the number and the amount.",
  },
  {
    question: "Can I place a matka booking on MAHADEV777?",
    answer:
      "No. MAHADEV777 is a result and chart site. It shows the declared result, the jodi chart and the pana chart. It takes no stakes and has no booking form.",
  },
  {
    question: "What is the last time for a booking?",
    answer:
      "A booking must be placed before the close time of that market. Kalyan closes near 9:30 PM IST, Milan Day near 9:00 PM and Milan Night near 10:30 PM. Always check the live close time on the market page.",
  },
  {
    question: "How do I see the result after a booking?",
    answer:
      "Open the market page from the market board. It shows the open panna, the jodi and the close panna of the latest declared result, plus the last 20 results.",
  },
];

export default function MatkaBookingPage() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Matka booking: the full process"
      intro="A plain guide to how a matka booking is placed, what each number means, and where the declared result appears."
      path={PATH}
      breadcrumb="Matka booking"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({ title: TITLE, description: DESCRIPTION, path: PATH, breadcrumbName: "Matka booking", faq: FAQ }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What matka booking means</h2>
      <p>
        Matka booking is the act of choosing a market, a bet type and an amount before the market closes.
        A regular market opens in the morning and closes at night. During those hours a player can book a
        single digit, a jodi, a pana or a sangam number. After the market closes, the operator draws the
        result and declares it.
      </p>
      <p>
        The word booking is often confused with the result. They are two different steps. The booking is
        the entry. The result is the declared number. This site covers the second step only.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">The three parts of a booking</h2>
      <ul className="space-y-2">
        <li>
          <strong className="text-brand-ink">Open panna</strong> – the three digit number drawn first, for
          example 467.
        </li>
        <li>
          <strong className="text-brand-ink">Jodi</strong> – the two digit number that joins the open and
          the close panel, for example 74.
        </li>
        <li>
          <strong className="text-brand-ink">Close panna</strong> – the second three digit number, for
          example 239.
        </li>
      </ul>
      <p>
        A full result writes all three parts in a line: 467-74-239. When you book a jodi, you book only the
        middle pair. When you book a pana, you book one of the outer three digit numbers.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">How booking works, step by step</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Pick a market from the market board and note its close time.</li>
        <li>Pick the bet type: single digit, jodi, single pana, double pana, triple pana or sangam.</li>
        <li>Enter the number and the amount before the close time.</li>
        <li>Keep the slip or the reference number the operator gives you.</li>
        <li>Wait for the declared result and compare it with your slip.</li>
      </ol>
      <p>
        Booking is only allowed while the market status is Open. Once the market closes, no new entry is
        accepted for that day.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Where to check the result</h2>
      <p>
        The quickest way is the{" "}
        <Link href="/markets" className="font-semibold text-brand-brown hover:underline">
          market board
        </Link>
        . It shows every market with its status and today&apos;s number. For a single market, open its
        result page, for example{" "}
        <Link href="/result/kalyan" className="font-semibold text-brand-brown hover:underline">
          Kalyan result
        </Link>{" "}
        or{" "}
        <Link href="/result/milan-night" className="font-semibold text-brand-brown hover:underline">
          Milan Night result
        </Link>
        . Both pages show the last 20 results, so you can check an older slip too.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What this site does</h2>
      <p className="flex gap-2">
        <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
        <span>
          MAHADEV777 shows live results, the jodi chart, the pana chart, starline sessions, the jackpot
          board and the current game rates. It does not take a booking, a deposit or a payment.
        </span>
      </p>
      <p>
        If you need the app for live results on your phone, use the download button. The{" "}
        <Link href="/matka-booking-app" className="font-semibold text-brand-brown hover:underline">
          matka booking app guide
        </Link>{" "}
        explains what the app shows and how to install it.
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
        <p className="text-sm text-muted-foreground">Follow every declared result on your phone.</p>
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
