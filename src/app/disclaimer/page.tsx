import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/disclaimer";
const TITLE = "Disclaimer";
const DESCRIPTION =
  "MAHADEV777 disclaimer: the site shows results and charts for information only. It takes no stakes, sells no bet and pays no winnings. Play is a risk.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "MAHADEV777 disclaimer" }],
  },
};

export default function DisclaimerPage() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Disclaimer"
      intro="A short page that says exactly what this site is not."
      path={PATH}
      breadcrumb="Disclaimer"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Disclaimer",
              updatedAt: "2026-12-12",
            }),
          ),
        }}
      />

      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        Last updated: 12 December 2026
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Information only</h2>
      <p>
        Every number on MAHADEV777 is shown for information only. The site is a public record of declared
        results, charts and rates. It is not a betting site.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">No money changes hands here</h2>
      <p>
        MAHADEV777 accepts no stake, no deposit and no payment. It holds no wallet and pays no prize. No
        button on this site can start a booking. A booking, if any, happens in an operator app that has no
        link to this site.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">No prediction</h2>
      <p>
        A result is random. Charts show history. They do not forecast. Any claim that a chart can predict
        the next number is false, whoever makes it.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">No guarantee of accuracy</h2>
      <p>
        The feed can delay, repeat or break. We correct a page when we find a wrong value, but we do not
        promise that every number is right at every second. Check a result with the official record before
        you rely on it.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Responsible play</h2>
      <p>
        Matka play carries a money risk and can become a habit. Set a strict limit, never use borrowed
        money, and stop when the limit is gone. If play stops feeling like a choice, talk to a person you
        trust or a local helpline.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Law and age</h2>
      <p>
        Follow the law where you live. The site is for adults only. If play is not allowed in your state or
        country, do not play, and use this site as a record only.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Questions</h2>
      <p>
        For a question about this notice, use the{" "}
        <Link href="/contact" className="font-semibold text-brand-brown hover:underline">
          contact page
        </Link>
        . The{" "}
        <Link href="/terms" className="font-semibold text-brand-brown hover:underline">
          terms of use
        </Link>{" "}
        and the{" "}
        <Link href="/privacy-policy" className="font-semibold text-brand-brown hover:underline">
          privacy policy
        </Link>{" "}
        complete this page.
      </p>
    </ContentPage>
  );
}
