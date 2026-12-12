import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/ContentPage";
import { OG_IMAGE, SITE_NAME, contentPageSchema } from "@/lib/seo";

const PATH = "/android-matka-app";
const TITLE = "Matka Android App: Download and Install";
const DESCRIPTION =
  "How to download and install the MAHADEV777 Android app for live matka results, jodi chart, pana chart and market times, with safety checks before install.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "matka android app",
    "matka app",
    "android matka app",
    "matka app download",
    "matka app login",
    "android entertainment games",
    "free android games",
    "mobile gaming apps",
    "android gaming applications",
    "indian gaming apps",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: "article",
    url: PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Matka Android app on MAHADEV777" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const FAQ = [
  {
    question: "How do I install the MAHADEV777 Android app?",
    answer:
      "Tap a Download App button, save the file, and open it from your downloads. Allow installs from this source if your phone asks, then follow the prompts.",
  },
  {
    question: "Is the app free?",
    answer:
      "Yes. The app is free to download and use. It shows results, charts and rates only.",
  },
  {
    question: "Does the app ask for a login?",
    answer:
      "No login is needed to read results. The app opens straight to the dashboard.",
  },
  {
    question: "Is the app safe to install?",
    answer:
      "The file comes from the MAHADEV777 download link. It needs no banking permission and takes no deposit. If a file asks for payment access, do not install it.",
  },
];

export default function AndroidMatkaAppPage() {
  return (
    <ContentPage
      eyebrow="Guide"
      title="Matka Android app: download and install"
      intro="How to get the MAHADEV777 Android app, what it shows, and the safety checks to run first."
      path={PATH}
      breadcrumb="Android matka app"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            contentPageSchema({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              breadcrumbName: "Android matka app",
              faq: FAQ,
            }),
          ),
        }}
      />

      <h2 className="font-display text-2xl font-semibold text-brand-ink">What the app shows</h2>
      <p>
        The MAHADEV777 Android app shows live matka results for every active market, the jodi and pana
        chart, the market open and close times, the starline sessions and the jackpot board, plus the current
        game rates. It reads the same feed as the website, so the numbers match.
      </p>
      <p>
        The <Link href="/satta-matka-app" className="font-semibold text-brand-brown hover:underline">Satta Matka app page</Link>{" "}
        and the{" "}
        <Link href="/kalyan-matka-app" className="font-semibold text-brand-brown hover:underline">Kalyan Matka app page</Link>{" "}
        describe the app in more detail.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">How to download and install</h2>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Tap any Download App button on the site.</li>
        <li>Save the file to your phone.</li>
        <li>Open the file from your downloads.</li>
        <li>If your phone asks, allow installs from this source.</li>
        <li>Follow the prompts to finish the install.</li>
      </ol>
      <p>
        The <Link href="/matka-booking-app" className="font-semibold text-brand-brown hover:underline">booking app page</Link>{" "}
        has the same steps with screenshots in mind, and the{" "}
        <Link href="/matka-app-review" className="font-semibold text-brand-brown hover:underline">app review page</Link>{" "}
        explains what to check first.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">Safety checks before you install</h2>
      <p>
        Only install from the MAHADEV777 download link. The file needs no banking permission and takes no
        deposit. If a file asks for payment access, SMS or contacts, do not install it. If your phone warns
        about an unknown source, that is normal for a file downloaded outside a store; it is not a sign of a
        virus.
      </p>

      <h2 className="font-display text-2xl font-semibold text-brand-ink">App or mobile website</h2>
      <p>
        If you do not want an extra app, the mobile website shows the same results and charts. Use it on any
        phone with a browser. The app adds quick access and a home screen icon.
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
