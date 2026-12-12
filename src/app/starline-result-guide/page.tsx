import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/starline-result-guide";
const TITLE = "Starline Result Guide for Every Session";
const DESCRIPTION =
  "Understand the Starline matka result: the five sessions in one day, how a session result is declared, and how Starline differs from a regular day or night market.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["starline result", "starline matka", "starline result today", "starline jodi chart"],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Starline result guide on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "What is Starline in matka?",
    answer:
      "Starline is a market that runs several short sessions in one day instead of one open and one close. Each session declares its own result, so a player can read five Starline results on the same day.",
  },
  {
    question: "How many Starline results come in a day?",
    answer:
      "There are five sessions, from the morning to the night. Each session has its own open and close time, and its own declared result. The Starline page shows the current session, the next session and the results already declared.",
  },
  {
    question: "How do I read a Starline result?",
    answer:
      "A Starline result is a single three digit panna with a jodi next to it. The last digit of the panna is the open digit, and the jodi is the two digit number declared for that session.",
  },
  {
    question: "Is Starline the same as a regular market?",
    answer:
      "No. A regular market declares an open panna, a jodi and a close panna once a day. Starline repeats a short session through the day, so its chart fills faster.",
  },
];

export default function StarlineResultGuidePage() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Starline result: sessions explained"
      intro="How the Starline sessions run through the day, what a session result looks like, and where to read it."
      path={PATH}
      breadcrumb="Starline result guide"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Starline result guide",
              faq: FAQ,
            }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What Starline is</h2>
      <p>
        Starline is a matka market with short sessions. A regular market opens once and closes once in a
        day. Starline instead runs five sessions between the morning and the night. Each session has its
        own open time, its own close time and its own declared result.
      </p>
      <p>
        Because the sessions repeat, the Starline chart fills five times faster than a day market chart.
        That is why many players watch Starline for the short gap between the close and the declared
        number.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What a session result looks like</h2>
      <p>
        A Starline result is a single three digit panna and its jodi. For example, 150-6 means the panna is
        150 and the open jodi is 6. The last digit of the panna and the jodi are the two numbers a player
        compares with the slip.
      </p>
      <p>
        The{" "}
        <Link href="/starline" className="font-semibold text-brand-brown hover:underline">
          Starline page
        </Link>{" "}
        lists every session with its status, its time and its declared result. A session shows as upcoming
        before it opens, open while it takes entries, and declared once the number is out.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Starline compared with a regular market</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-sm">
          <thead className="bg-muted/60 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 py-3 font-semibold">Point</th>
              <th scope="col" className="px-3 py-3 font-semibold">Starline</th>
              <th scope="col" className="px-3 py-3 font-semibold">Regular market</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-border/60">
              <td className="px-3 py-3 font-semibold text-brand-ink">Sessions in a day</td>
              <td className="px-3 py-3">Five</td>
              <td className="px-3 py-3">One open and one close</td>
            </tr>
            <tr className="border-t border-border/60">
              <td className="px-3 py-3 font-semibold text-brand-ink">Result parts</td>
              <td className="px-3 py-3">Panna and jodi</td>
              <td className="px-3 py-3">Open panna, jodi, close panna</td>
            </tr>
            <tr className="border-t border-border/60">
              <td className="px-3 py-3 font-semibold text-brand-ink">Chart speed</td>
              <td className="px-3 py-3">Fills fast</td>
              <td className="px-3 py-3">One row per day</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Where to check the result</h2>
      <p>
        Use the Starline page for the live session list. Use the{" "}
        <Link href="/charts" className="font-semibold text-brand-brown hover:underline">
          jodi and pana chart
        </Link>{" "}
        to see the last declared Starline numbers in one place. The{" "}
        <Link href="/rates" className="font-semibold text-brand-brown hover:underline">
          game rates page
        </Link>{" "}
        shows the current rate for each game type.
      </p>
      <p>
        Starline results refresh with the live feed. If a session close time just passed, the number
        appears within a few minutes.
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
