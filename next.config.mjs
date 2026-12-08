/** @type {import('next').NextConfig} */

// Cloudflare Workers Builds sets WORKERS_CI=1 (Pages sets CF_PAGES=1).
// There we emit a fully static site, since every route is prerendered and
// the site does not use any server-side features. Netlify and local builds
// keep the default server output.
const isCloudflareBuild =
  process.env.WORKERS_CI === "1" || process.env.CF_PAGES === "1";

const nextConfig = isCloudflareBuild
  ? {
      output: "export",
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
