import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/sara777";
const TITLE = "Sara777 and dpsara777 Result Information";
const DESCRIPTION =
  "What Sara777 and dpsara777 mean on MAHADEV777: the result source behind the live feed, how market data reaches the dashboard, and how to read it.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "sara777",
    "sara 777",
    "dpsara777",
    "dpsara777 official",
    "dpsara777 website",
    "dpsara777 information",
    "mahadev777",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Sara777 result information on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "What is Sara777?",
    answer:
      "Sara777 is a name players use for a matka result source. MAHADEV777 reads its live feed and shows the declared numbers, charts and rates on its own pages.",
  },
  {
    question: "What is dpsara777?",
    answer:
      "dpsara777 is the host of the result feed that MAHADEV777 reads. The dashboard updates from that feed, so the numbers shown here match the source.",
  },
  {
    question: "Is MAHADEV777 the same as Sara777?",
    answer:
      "No. MAHADEV777 is a separate site that displays results, charts and rates. It is not affiliated with or endorsed by Sara777 or dpsara777.",
  },
  {
    question: "Does MAHADEV777 take bookings for Sara777 markets?",
    answer:
      "No. The site shows declared results only. It takes no stake, deposit or payment.",
  },
];

export default function Sara777Page() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Sara777 and dpsara777 result information"
      intro="What Sara777 and dpsara777 mean here, how the live feed reaches the dashboard, and how to read the numbers."
      path={PATH}
      breadcrumb="Sara777"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Sara777",
              faq: FAQ,
            }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What Sara777 means here</h2>
      <p>
        Sara777 is a name players use for a matka result source. MAHADEV777 reads the live feed from that
        source and shows the declared numbers, the jodi and pana charts and the game rates on its own pages.
        The site is a display layer: it does not host the draw and does not take a booking.
      </p>
      <p>
        MAHADEV777 is not affiliated with or endorsed by Sara777 or dpsara777. It only reads and displays
        the published result.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">How the feed reaches the dashboard</h2>
      <p>
        The dashboard reads the feed on every visit, so the open and close times, the market status and the
        declared numbers are current. When a market closes, the number appears on the market page within
        minutes. The{" "}
        <Link href="/matka-result-time" className="font-semibold text-brand-brown hover:underline">result time table</Link>{" "}
        lists every market with its live status.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">How to read the numbers</h2>
      <p>
        Each market result has an open panna, a jodi and a close panna. For example, 467-79-239 means open
        panna 467, jodi 79 and close panna 239. The{" "}
        <Link href="/how-to-read-matka-result" className="font-semibold text-brand-brown hover:underline">guide to reading a result</Link>{" "}
        shows a worked example, and the{" "}
        <Link href="/charts" className="font-semibold text-brand-brown hover:underline">chart page</Link>{" "}
        shows the record for every market.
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
