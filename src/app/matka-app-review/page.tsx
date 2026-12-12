import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/matka-app-review";
const TITLE = "Matka App Review: Safety and Features";
const DESCRIPTION =
  "What to check before you install a matka app: result accuracy, update speed, permissions, ads, and whether the app takes deposits or only shows results.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "matka app review",
    "matka app",
    "matka app alternatives",
    "matka app comparison",
    "matka app safety",
    "matka app security",
    "satta matka app",
    "kalyan matka app",
    "matka website review",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Matka app review on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "How do I know if a matka app is safe?",
    answer:
      "Check the permissions it asks for, where the file comes from, and whether it takes deposits. A results app needs no payment permission. If it asks for banking access, do not install it.",
  },
  {
    question: "What should a good matka app show?",
    answer:
      "Live results for every market, the jodi and pana chart, market open and close times, starline sessions and the jackpot board, with fast refresh after a close.",
  },
  {
    question: "Are there alternatives to a matka app?",
    answer:
      "Yes. The mobile website shows the same results and charts without an install. Use it if you do not want an extra app on your phone.",
  },
  {
    question: "Does MAHADEV777 take deposits or payouts?",
    answer:
      "No. The app and the site show results, charts and rates only. They have no betting, deposit, payment or payout feature.",
  },
];

export default function MatkaAppReviewPage() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Matka app review: safety and features"
      intro="What to check before you install a matka app, and how MAHADEV777 compares with other result apps."
      path={PATH}
      breadcrumb="Matka app review"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Matka app review",
              faq: FAQ,
            }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What to check before you install</h2>
      <p>
        Not every app that shows matka results is the same. Before you install one, check four things: where
        the file comes from, what permissions it asks for, how fast it updates after a market closes, and
        whether it takes money. A results app needs no banking permission and no deposit.
      </p>
      <p>
        If an app asks for SMS, contacts or banking access, or pushes you to deposit, it is not a results
        app. Close it and use a site that only shows numbers.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Features that matter</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Live result for every active market, updated after the close.</li>
        <li>Jodi chart and pana chart with red jodi marked.</li>
        <li>Market open and close time, read from the live feed.</li>
        <li>Starline sessions and the jackpot board.</li>
        <li>Current game rates for each game type.</li>
        <li>No forced ads and no deposit prompt.</li>
      </ul>
      <p>
        The <Link href="/satta-matka-app" className="font-semibold text-brand-brown hover:underline">Satta Matka app page</Link>{" "}
        and the{" "}
        <Link href="/kalyan-matka-app" className="font-semibold text-brand-brown hover:underline">Kalyan Matka app page</Link>{" "}
        describe the MAHADEV777 app in detail.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">App or mobile website</h2>
      <p>
        The mobile website shows the same results and charts without an install. Use it if you do not want an
        extra app on your phone or if your phone blocks unknown files. The app adds quick access and a
        download button on the home screen.
      </p>
      <p>
        The <Link href="/matka-booking-app" className="font-semibold text-brand-brown hover:underline">booking app page</Link>{" "}
        explains how to install the MAHADEV777 app step by step.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Other result sites</h2>
      <p>
        Other sites also publish matka results and charts, for example DP Boss, Khatri555 and Laxmi Matka.
        They are separate services with their own data and their own terms. Compare them on result speed,
        chart depth and whether they ask for money. MAHADEV777 focuses on results, charts and rates only.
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
