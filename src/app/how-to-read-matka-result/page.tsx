import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/how-to-read-matka-result";
const TITLE = "How to Read a Matka Result";
const DESCRIPTION =
  "Read any matka result in seconds: split the open panna, jodi and close panna, spot a red jodi, and understand a double pana with worked examples.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["how to read matka result", "matka result format", "open panna jodi close panna", "red jodi"],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "How to read a matka result" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "What does 467-79-239 mean?",
    answer:
      "The first three digits are the open panna, the middle two are the jodi and the last three are the close panna. The jodi is the last digit of the open panna plus the last digit of the close panna.",
  },
  {
    question: "Why is a jodi shown in red?",
    answer:
      "Red marks a double number or a cut number, for example 11, 22, 05 or 50. It is a reading aid, not a signal for the next result.",
  },
  {
    question: "What is a double pana?",
    answer:
      "A double pana is a three digit panel with one digit repeated, for example 112 or 455. A triple pana repeats one digit three times, for example 000 or 777.",
  },
  {
    question: "Does one panel make more than one result?",
    answer:
      "Yes. One three digit pana fits three single digits, so the same pana appears in three single digit results. That is why a pana repeats across the chart.",
  },
];

export default function HowToReadResultPage() {
  return (
    <ContentPage
      eyebrow="Explainer"
      title="How to read a matka result"
      intro="One line of numbers holds three parts. Here is how to split them, with examples you can check on the chart."
      path={PATH}
      breadcrumb="How to read a result"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({ title: TITLE, description: DESCRIPTION, path: PATH, breadcrumbName: "How to read a result", faq: FAQ }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">The format</h2>
      <p>A full result has three fields, always in this order: open panna, jodi, close panna.</p>
      <p className="rounded-xl border border-border/80 bg-card p-4 font-display text-lg font-bold tracking-wider text-brand-brown">
        467 – 79 – 239
      </p>
      <ul className="list-disc space-y-1.5 pl-5">
        <li>
          <strong className="text-brand-ink">467</strong> is the open panna. Its last digit, 7, is the open
          digit.
        </li>
        <li>
          <strong className="text-brand-ink">79</strong> is the jodi. It joins the open digit 7 and the
          close digit 9.
        </li>
        <li>
          <strong className="text-brand-ink">239</strong> is the close panna. Its last digit, 9, is the
          close digit.
        </li>
      </ul>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Panels and digits</h2>
      <p>
        A pana holds three digits. Each pana gives three single digits, because you can read it from the
        left, the middle or the right. The pana 467 gives 4, 6 and 7. That is why the chart shows the same
        pana in three places.
      </p>
      <p>
        A double pana repeats one digit, for example 455. A triple pana repeats one digit three times, for
        example 777. A single pana has three different digits. Each type has its own rate on the rate page.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Red jodi</h2>
      <p>
        A red jodi marks a double number or a cut number. Examples are 11, 22, 33, 00, 05 and 50. The chart
        shows them in red so a reader can spot a repeat at a glance. Red is a label, not a hint.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Worked example</h2>
      <p>
        Say the board declares 148-80-690. Read the open panna 148, so the open digit is 8. Read the close
        panna 690, so the close digit is 0. The jodi must then be 80. All three parts agree, and that is the
        quick check you can run on any line.
      </p>
      <p>
        If the jodi does not match the last digits of both panels, the line is mistyped. Fix the typo in
        your own note, and trust the record on the market page.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Read a whole chart</h2>
      <p>
        The{" "}
        <Link href="/charts" className="font-semibold text-brand-brown hover:underline">
          chart room
        </Link>{" "}
        lists date, market, open panna, jodi and close panna in one table. Read a row from left to right and
        you have the full result. Use the date to find an older result, and the market name to compare two
        markets on the same day.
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
