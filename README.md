# MAHADEV777 website (Next.js)

The MAHADEV777 result site, rebuilt with Next.js App Router. Same pages, same design
tokens and the same live result feed as the old Vite/TanStack build.

## Run

```bash
npm install
npm run dev      # http://127.0.0.1:3000
npm run build    # production build
npm start        # serve the production build
```

## Pages

- `/` – live dashboard: ticker, hero, app preview, rates, market board, starline,
  jackpot, charts, FAQ.
- `/result/<market>` – one page per regular market, for example `/result/kalyan`.
  Each page has its own title, description, canonical link, breadcrumb data and the
  last 20 results.
- `/sitemap.xml` – home page and every market page, rebuilt every hour.
- `/robots.txt` – allow all crawlers, point to the sitemap.
- `/api/dashboard` – JSON for the 30 second live refresh. The browser never calls the
  result backend directly.

## Environment

Copy `.env.example` to `.env.local` and fill it in. Every value has a default, so the
build works without the file.

## SEO notes

- Titles and descriptions live in `src/lib/seo.ts`.
- JSON-LD (Organization, WebSite, WebPage, ItemList, FAQPage, BreadcrumbList) is
  generated from the same data as the page.
- Market pages are linked from the market cards on the home page, so crawlers can
  reach every page from `/`.
- Change `NEXT_PUBLIC_SITE_URL` if the site moves to another domain. Canonical links,
  Open Graph, robots and the sitemap all follow it.

## Deploy

Netlify settings are in `netlify.toml` and use the Next.js runtime plugin. A normal
`git push` to the connected repository builds and deploys the site.
