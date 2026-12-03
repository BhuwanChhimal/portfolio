import type { IconType } from "react-icons";
import {
  FiActivity,
  FiCode,
  FiGlobe,
  FiLink,
  FiMousePointer,
  FiSearch,
  FiShoppingBag,
  FiTag,
  FiTerminal,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import {
  SiBigcommerce,
  SiGoogleanalytics,
  SiGooglesearchconsole,
  SiLooker,
  SiSemrush,
  SiShopify,
  SiSquarespace,
  SiWebflow,
  SiWordpress,
} from "react-icons/si";

import { seoTools } from "@/data";

const icons: Record<string, IconType> = {
  "Screaming Frog": FiSearch,
  "Search Console": SiGooglesearchconsole,
  "Server logs": FiTerminal,
  "Bing Webmaster Tools": FiGlobe,
  "PageSpeed Insights": FiZap,
  Lighthouse: FiActivity,
  "Rich Results Test": FiCode,
  GA4: SiGoogleanalytics,
  GTM: FiTag,
  "Merchant Center": FiShoppingBag,
  "Looker Studio": SiLooker,
  "Microsoft Clarity": FiMousePointer,
  Semrush: SiSemrush,
  Ahrefs: FiLink,
  "SE Ranking": FiTrendingUp,
  WordPress: SiWordpress,
  Shopify: SiShopify,
  Webflow: SiWebflow,
  Squarespace: SiSquarespace,
  BigCommerce: SiBigcommerce,
};

function Monogram({ name }: { name: string }) {
  const letters = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return <span className="text-xs font-semibold">{letters}</span>;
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
            const Icon = icons[tool.name];

            return (
              <div
                key={tool.name}
                className="group flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 transition-all duration-200 hover:border-accent/40 hover:shadow-[0_14px_40px_-28px_rgba(79,70,229,0.55)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-slate-500 transition-colors duration-200 group-hover:bg-accent/10 group-hover:text-accent">
                  {Icon ? (
                    <Icon size={18} aria-hidden />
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
