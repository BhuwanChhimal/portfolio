# Bhuwan Chhimal — Technical SEO portfolio

Live: https://bhuwanchhimal.netlify.app/

Personal portfolio for Bhuwan Chhimal, technical SEO specialist at [RankMeTop](https://rankmetop.com).
Crawl and indexation diagnostics, JSON-LD structured data, Core Web Vitals — implemented
directly on WordPress, Shopify, Webflow and Squarespace.

## Stack

- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Fully server-rendered — no client-side rendering bailout
- JSON-LD: `Person`, `ProfilePage`, `WebSite`, `FAQPage`, `BreadcrumbList`
- `robots.txt` and `sitemap.xml` generated at build via `app/robots.ts` / `app/sitemap.ts`
- Open Graph image generated at build via `app/opengraph-image.tsx`

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Deploys to Netlify automatically on push to `main`.
