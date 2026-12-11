# Mahadev Golden Game Hub

Build a complete premium, mobile-responsive homepage for MAHADEV777.NET in one pass.

DESIGN: Dream11/Rummy-inspired Indian gaming dashboard. Rich chocolate brown (#24170F), dark brown (#382419), golden yellow (#D9A441), cream (#FFF3DF), white. Premium cards, rounded corners, subtle shadows, bold typography.

HERO: Large cinematic Lord Mahadev image, MAHADEV777 logo, Hindi tagline "विश्व का पहला भरोसेमंद मटका गेम", Call Now and WhatsApp buttons.

LAYOUT (in this exact order):

Sticky header with logo and navigation.

Mahadev hero banner.

Six feature cards: 5 Star Rated, Players' Top Choice, Fast Updates, 24/7 Live Help, VIP Care, Safe & Secure.

Today's Top 10 Winners leaderboard with names and clearly labeled demo figures.

Game Rates table with all nine categories.

Games dashboard with Sridevi, Time Bazar, Madhur Day, Rajdhani Day, Milan Day, Kalyan and night markets.

Starline Games section.

Jackpot information cards.

Free-to-play animated number wheel demo.

Jodi Chart, Pana Chart and historical records with date filters.

SEO content, FAQs and footer.

DESIGN DETAILS:

Desktop: professional multi-column dashboard.

Mobile: compact stacked cards and horizontal scrolling game categories.

Gold icons, attractive section headings, premium buttons.

Mahadev artwork must look cinematic and high quality.

Add subtle animations, not excessive effects.

Consistent spacing, colors and typography.

Use reusable React + Tailwind components.

IMPORTANT: Build the entire homepage now. Use one consistent design system. No unnecessary pages, backend, database, authentication, payment integrations or external APIs. Use clearly labeled sample data. No real-money betting or cash-payout functionality.

Do not ask questions. Do not generate lengthy explanations. Implement the complete frontend and check for responsive layout and build errors. Avoid changing unrelated files.

## Development

You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Live data

The dashboard reads market results, charts, winners and game rates from the
result API. Set `VITE_API_BASE` to use another API host. The default host is
`https://backend.dpsara777.com/api`.

Data is fetched in a server function (`src/lib/matka-api.ts`), so the browser
never calls the API directly. The page refreshes every 30 seconds.

Set `VITE_APP_DOWNLOAD_URL` to the public link of the app file (APK). Every
Download App button uses it. Until it is set, the button shows a short notice.

## SEO

- `VITE_SITE_URL` sets the canonical host. The default is `https://mahadev777.net`.
- Page title, description, keywords, Open Graph and Twitter tags live in `src/lib/seo.ts`
  and `src/routes/index.tsx`.
- JSON-LD (Organization, WebSite, WebPage, ItemList, FAQPage) is built from the
  same FAQ list that the page shows.
- `public/robots.txt`, `public/sitemap.xml` and `public/site.webmanifest` are static files.
- `public/og-image.jpg` is the 1200x630 social preview image.
