import Image from "next/image";
import { FiTerminal } from "react-icons/fi";

import { seoTools } from "@/data";

const logos: Record<string, string> = {
  "Screaming Frog": "/tools/screaming-frog.png",
  "Search Console": "/tools/search-console.svg",
  "Bing Webmaster Tools": "/tools/bing-webmaster.svg",
  "PageSpeed Insights": "/tools/pagespeed.svg",
  Lighthouse: "/tools/lighthouse.svg",
  "Rich Results Test": "/tools/rich-results.png",
  GA4: "/tools/ga4.svg",
  GTM: "/tools/gtm.svg",
  "Merchant Center": "/tools/merchant-center.svg",
  "Looker Studio": "/tools/looker-studio.svg",
  "Microsoft Clarity": "/tools/clarity.svg",
  Semrush: "/tools/semrush.svg",
  Ahrefs: "/tools/ahrefs.svg",
  "SE Ranking": "/tools/se-ranking.png",
  WordPress: "/tools/wordpress.svg",
  Shopify: "/tools/shopify.svg",
  Webflow: "/tools/webflow.svg",
  Squarespace: "/tools/squarespace.svg",
  BigCommerce: "/tools/bigcommerce.svg",
};

function Monogram({ name }: { name: string }) {
  const letters = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span className="text-xs font-semibold text-slate-500">{letters}</span>
  );
}

export function ToolsSection() {
  return (
    <section
      id="tools"
      className="scroll-mt-24 border-y border-border bg-background py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-12 text-center">
          <p className="section-kicker">Tools</p>
          <h2 className="section-title mt-2">What I work with</h2>
          <p className="section-subtitle">
            These are the ones I open every week. The tools only collect
            evidence. The reading of it is the job.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {seoTools.map((tool) => {
            const logo = logos[tool.name];

            return (
              <div
                key={tool.name}
                className="group flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 transition-all duration-200 hover:border-accent/40 hover:shadow-[0_14px_40px_-28px_rgba(79,70,229,0.55)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                  {logo ? (
                    <Image
                      src={logo}
                      alt=""
                      width={28}
                      height={28}
                      unoptimized
                      className="h-7 w-7 object-contain"
                    />
                  ) : tool.name === "Server logs" ? (
                    <FiTerminal
                      size={20}
                      aria-hidden
                      className="text-slate-500"
                    />
                  ) : (
                    <Monogram name={tool.name} />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {tool.name}
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {tool.category} · {tool.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
