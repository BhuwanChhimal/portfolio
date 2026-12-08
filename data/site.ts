// Canonical production origin, shared by metadata, robots, sitemap and the
// OG image. Override at build time with NEXT_PUBLIC_SITE_URL if the domain
// changes again (for example on a preview deployment).
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bhuwanchhimal.com.np";
