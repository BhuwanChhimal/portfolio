import { readFile, writeFile, readdir } from "node:fs/promises";
import { join } from "node:path";

// Static exports (Cloudflare builds) emit plain HTML into `out`.
const isStaticExport =
  process.env.WORKERS_CI === "1" || process.env.CF_PAGES === "1";

const root = join(process.cwd(), isStaticExport ? "out" : ".next");
const appDir = isStaticExport ? root : join(root, "server", "app");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

const htmlFiles = await walk(appDir);
let inlined = 0;

for (const file of htmlFiles) {
  let html = await readFile(file, "utf8");
  const links = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+\.css)"[^>]*>/g)];
  for (const link of links) {
    const href = link[1];
    // Server builds keep CSS at .next/static/...; static exports keep the
    // full /_next/static/... path under out/.
    const cssPath = isStaticExport
      ? join(root, href.replace(/^\//, ""))
      : join(root, href.replace(/^\/_next\//, ""));
    const css = await readFile(cssPath, "utf8");
    html = html.replace(link[0], `<style>${css}</style>`);
    inlined++;
  }
  // The App Router also streams the stylesheet link inside the RSC payload,
  // which lets React re-insert it after hydration. The inline block above
  // already covers the page, so drop the duplicate from the payload too.
  html = html.replace(
    /\[\[\\"[$]\\",\\"link\\",\\"0\\",\{\\"rel\\":\\"stylesheet\\"[^\]]*?\]\]/g,
    "[]"
  );

  if (links.length) await writeFile(file, html);
}

console.log(`Inlined ${inlined} stylesheet(s) into ${htmlFiles.length} HTML file(s).`);
