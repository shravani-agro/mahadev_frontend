import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { APP_DOWNLOAD_URL, OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/matka-booking-app";
const TITLE = "Matka Booking App and Result Guide";
const DESCRIPTION =
  "What a matka booking app shows, how to install the MAHADEV777 app in a few taps, and how to check the declared result for any market after the close time.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["matka booking app", "matka app download", "matka booking", "matka result app"],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Matka booking app on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "Which app do I need for matka booking?",
    answer:
      "A booking is placed in the operator app, not here. The MAHADEV777 app shows the declared result and the charts. Use it to check the number after a booking.",
  },
  {
    question: "Is the MAHADEV777 app safe to install?",
    answer:
      "The file comes from the official release link on this site. It asks for no account, no contact list and no payment detail. Install only from this page, never from a forwarding message.",
  },
  {
    question: "Will the app work on a slow link?",
    answer:
      "Yes. The pages are small and the board loads as text first. It uses little data, so a 3G link is enough.",
  },
  {
    question: "How do I update the app?",
    answer:
      "Download the file again from this page and install it over the old copy. Your settings stay because there is no login to reset.",
  },
];

export default function MatkaBookingAppPage() {
  return (
    <ContentPage
      eyebrow="App"
      title="Matka booking app: what it does"
      intro="A clear look at the app, the install steps and the fastest way to check a result after a booking."
      path={PATH}
      breadcrumb="Matka booking app"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({ title: TITLE, description: DESCRIPTION, path: PATH, breadcrumbName: "Matka booking app", faq: FAQ }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Two different apps</h2>
      <p>
        People use the phrase matka booking app for two different things. One is the operator app where a
        player places an entry and holds a slip. The other is a result app, which shows the declared number.
        MAHADEV777 is the second kind.
      </p>
      <p>
        This matters. A result app cannot take a booking, and a booking app is not a record book. Keep the
        two apart and you will not lose a slip or trust a wrong number.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What the MAHADEV777 app shows</h2>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>Today&apos;s result for 14 regular markets, with status and timing.</li>
        <li>A market page with open panna, jodi, close panna and 20 past results.</li>
        <li>The jodi chart and the pana chart.</li>
        <li>Starline sessions and the jackpot board.</li>
        <li>The winners list and the live game rate table.</li>
      </ul>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Install in four steps</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Tap Download App at the top or the bottom of this page.</li>
        <li>Wait for the file to save in Downloads.</li>
        <li>Open the file and allow install from this source one time.</li>
        <li>Tap Install, then Open the app.</li>
      </ol>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Check a result after a booking</h2>
      <p>
        Open the app and pick the market from the board. The card shows today&apos;s number, or Awaited if
        the result is not out yet. Tap the market for the full page with the last 20 results, then compare
        the number with your slip.
      </p>
      <p>
        If the number looks wrong, check the date first. A result after midnight belongs to the previous
        date on the board. Then check the market name. Milan Day and Milan Night are two different markets
        with two different numbers.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Keep your data small</h2>
      <p>
        The app keeps no account and no wallet. It reads the public feed and shows it. That is why it needs
        no phone number, no email and no payment detail. Read the{" "}
        <Link href="/privacy-policy" className="font-semibold text-brand-brown hover:underline">
          privacy policy
        </Link>{" "}
        for the exact list.
      </p>
      <p>
        Want the booking process itself explained? Read the{" "}
        <Link href="/matka-booking" className="font-semibold text-brand-brown hover:underline">
          matka booking guide
        </Link>
        .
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
        <p className="text-sm text-muted-foreground">Download the result app from the official link.</p>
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
