"use client";

import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
} from "framer-motion";

const nodes = [
  { label: "Crawl", sub: "Can Googlebot reach it?", x: 50, y: 10 },
  { label: "Render", sub: "What actually loads?", x: 84.6, y: 30 },
  { label: "Index", sub: "Which URLs get kept?", x: 84.6, y: 70 },
  { label: "Rank", sub: "Does it match intent?", x: 50, y: 90 },
  { label: "Click", sub: "Does the snippet earn it?", x: 15.4, y: 70 },
  { label: "Measure", sub: "Did the fix work?", x: 15.4, y: 30 },
];

const branches = [
  { x: 50, y: 10 },
  { x: 84.6, y: 30 },
  { x: 84.6, y: 70 },
  { x: 50, y: 90 },
  { x: 15.4, y: 70 },
  { x: 15.4, y: 30 },
];

const nodeDetails: Record<string, { title: string; blurb: string; checks: string[]; fix: string[]; insight: string }> = {
  Crawl: {
    title: "Crawl — Can Googlebot reach it?",
    blurb:
      "Crawl is the first gate. If Googlebot can’t reach a page efficiently, nothing else matters — no matter how good the content is.",
    checks: [
      "Crawl Stats vs server logs — what share of hits go to parameter or faceted URLs",
      "robots.txt rules and AI crawler directives, tested against live user agents",
      "Orphan pages and crawl depth from the homepage",
      "Redirect chains, loops, and wasted budget after theme rebuilds",
    ],
    fix: [
      "Block parameter and faceted navigation URLs in robots.txt",
      "Consolidate near-duplicate location and tag pages",
      "Submit segmented XML sitemaps with accurate lastmod",
    ],
    insight:
      "Crawl budget isn’t a hard cap for most sites, but waste still pushes important pages out of the index. I diagnose from logs first — Crawl Stats show what Google is doing; server logs show what it’s actually fetching.",
  },
  Render: {
    title: "Render — What actually loads?",
    blurb:
      "A page can be crawled but never seen if the content loads too late or depends on JavaScript that never executes.",
    checks: [
      "Client-rendered content vs server-rendered HTML in the raw response",
      "Render-blocking CSS and JS in the critical path",
      "Duplicate GTM containers and third-party script weight",
      "Mobile rendering on low-end devices",
    ],
    fix: [
      "Inline critical CSS and defer non-critical JavaScript",
      "Audit and remove duplicate tag-manager containers",
      "Lazy-load below-the-fold images and iframes",
    ],
    insight:
      "If the content users need loads after the initial paint, Google may never see it — and neither will users on slow connections.",
  },
  Index: {
    title: "Index — Which URLs get kept?",
    blurb:
      "Getting crawled is only half the job. A page can be fetched perfectly and still never appear in search results.",
    checks: [
      "Indexed vs crawled vs “Crawled – currently not indexed” in GSC",
      "Canonical conflicts: self-referencing, cross-domain, trailing slash",
      "noindex tags leaking onto pages that should be indexed",
      "Index bloat from tag, archive, and paginated thin pages",
    ],
    fix: [
      "Fix canonical strategy and self-referencing tags",
      "Remove stray noindex from live pages",
      "Consolidate thin and duplicate content",
    ],
    insight:
      "Indexation is the gate most audits miss. I check what Google actually kept, not just what it crawled.",
  },
  Rank: {
    title: "Rank — Does it match intent?",
    blurb:
      "Indexed pages still need to satisfy the searcher better than the current results.",
    checks: [
      "Core Web Vitals: LCP, CLS, INP from CrUX and lab data",
      "Content relevance and query intent match",
      "Internal link anchor distribution and PageRank flow",
      "Structured data eligibility for rich results",
    ],
    fix: [
      "Resize and re-encode hero images to improve LCP",
      "Stabilize layout shifts from late-loading fonts and banners",
      "Align page content with the target query’s intent",
    ],
    insight:
      "A #1 ranking with a weak snippet earns fewer clicks than a #3 ranking with a compelling one. CTR is part of technical SEO.",
  },
  Click: {
    title: "Click — Does the snippet earn it?",
    blurb:
      "Ranking is worthless if the search result doesn’t convince someone to click.",
    checks: [
      "Title tag and meta description CTR performance",
      "Rich result eligibility and schema validation",
      "Breadcrumb and sitelink appearance in results",
      "Branded query CTR drops and anomalies",
    ],
    fix: [
      "Write intent-matched titles and descriptions",
      "Deploy valid JSON-LD at template level",
      "Fix schema conflicts where plugins output duplicate nodes",
    ],
    insight:
      "I validate schema with the Rich Results Test before launch — a fix only counts if Google can actually parse it.",
  },
  Measure: {
    title: "Measure — Did the fix work?",
    blurb:
      "Technical SEO only counts when you can prove what changed and what it produced.",
    checks: [
      "Baseline locked in GSC, GA4, and GTM before any changes",
      "Weekly snapshots against baseline, every metric with source and date range",
      "Branded CTR and indexation drop alerting",
      "Pre-deploy and post-deploy QA checklists",
    ],
    fix: [
      "Fixed baseline workbook (GSC + GA4 + Shopify figures)",
      "Alert file for branded CTR spikes and unexpected drops",
      "Written handover with full access inventory",
    ],
    insight:
      "Every number on this site carries its source and date range — including the ones here.",
  },
};

function Branch({
  end,
  index,
  progress,
}: {
  end: { x: number; y: number };
  index: number;
  progress: MotionValue<number>;
}) {
  const start = 0.08 + index * 0.055;
  const x2 = useTransform(progress, [start, start + 0.3], [50, end.x]);
  const y2 = useTransform(progress, [start, start + 0.3], [50, end.y]);
  const opacity = useTransform(progress, [start, start + 0.1], [0.2, 1]);

  return (
    <motion.line
      x1={50}
      y1={50}
      x2={x2}
      y2={y2}
      stroke="url(#branchGradient)"
      strokeWidth={1.6}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      style={{ opacity }}
    />
  );
}

function Node({
  node,
  index,
  progress,
  expandedId,
  setExpandedId,
}: {
  node: (typeof nodes)[number];
  index: number;
  progress: MotionValue<number>;
  expandedId: string | null;
  setExpandedId: (id: string | null) => void;
}) {
  const isExpanded = expandedId === node.label;
  const start = 0.24 + index * 0.055;
  const y = useTransform(progress, [start, start + 0.2], [14, 0]);
  const scale = useTransform(progress, [start, start + 0.2], [0.92, 1]);

  const isActive = isExpanded;
  const detail = nodeDetails[node.label];

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer select-none"
      style={{ left: `${node.x}%`, top: `${node.y}%` }}
      onClick={() => setExpandedId(isExpanded ? null : node.label)}
    >
      <motion.div
        style={{ y, scale }}
        className="text-center"
      >
        <motion.div
          animate={{
            scale: [1, 1.06, 1],
            opacity: [1, 0.92, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.25,
          }}
          className={cn(
            "inline-block w-[84px] rounded-xl border p-2 px-3 py-2.5 shadow-sm text-center transition-all duration-300",
            isActive
              ? "border-accent bg-accent text-white scale-110 shadow-[0_0_20px_rgba(79,70,229,0.35)]"
              : "border-border bg-white text-slate-600 hover:border-accent/40 hover:bg-accent/50"
          )}
        >
          <p className="text-[11px] font-semibold text-foreground sm:text-sm leading-none">
            {node.label}
          </p>
          <p className="mt-0.5 hidden text-[10px] leading-tight text-muted-foreground sm:block">
            {node.sub}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function SearchSystem() {
  const ref = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const detail = expandedId ? nodeDetails[expandedId] : null;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const coreScale = useTransform(progress, [0, 0.4], [0.86, 1]);
  const coreOpacity = useTransform(progress, [0, 0.25], [0.4, 1]);

  return (
    <section
      id="search-system"
      className="scroll-mt-24 border-b border-border bg-background py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-10 text-center">
          <p className="section-kicker">How it fits together</p>
          <h2 className="section-title mt-2">Six steps between a page and a visit</h2>
          <p className="section-subtitle">
            A page can fail at any of these. Fix the one that is broken and the rest start working again.
          </p>
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Diagram side */}
          <div
            className="lg:col-span-7 relative"
            style={{ minHeight: 520 }}
          >
            <div
              ref={ref}
              className={cn(
                "relative mx-auto aspect-square w-full max-w-[680px]",
                expandedId ? "-translate-x-[6%] mx-0 transition-transform duration-500" : "transition-transform duration-500"
              )}
            >
              <svg
                aria-hidden
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="branchGradient"
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1="0"
                    x2="100"
                    y2="100"
                  >
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#a5b4fc" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                {branches.map((end, index) => (
                  <Branch
                    key={`${end.x}-${end.y}`}
                    end={end}
                    index={index}
                    progress={progress}
                  />
                ))}
              </svg>

              {/* Soft halo behind the core */}
              <div
                aria-hidden
                className={cn(
                  "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl transition-all duration-500",
                  expandedId
                    ? "h-32 w-32 bg-accent/10"
                    : "h-40 w-40 bg-accent/10"
                )}
              />

              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  style={{ scale: coreScale, opacity: coreOpacity }}
                  className={cn(
                    "relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-accent/30 bg-white text-center shadow-[0_20px_60px_-30px_rgba(79,70,229,0.65)] transition-all duration-500",
                    expandedId
                      ? "h-28 w-28 border-accent/50 scale-105"
                      : "sm:h-36 sm:w-36"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-[-9px] rounded-full border border-dashed border-accent/25 animate-[spin_26s_linear_infinite]",
                      expandedId ? "opacity-40" : "opacity-100"
                    )}
                  />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent sm:text-[11px]">
                    Technical
                  </span>
                  <span className="text-sm font-semibold text-foreground sm:text-lg">
                    SEO
                  </span>
                  <span className="mt-1 hidden text-[10px] text-muted-foreground sm:block">
                    the whole loop
                  </span>
                </motion.div>
              </div>

              {nodes.map((node, index) => (
                <Node
                  key={node.label}
                  node={node}
                  index={index}
                  progress={progress}
                  expandedId={expandedId}
                  setExpandedId={setExpandedId}
                />
              ))}
            </div>
          </div>

          {/* Expanded detail panel */}
          {detail && (
            <div className="lg:col-span-5">
              <motion.div
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 30, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-8 md:p-10 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.08)]"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(null)}
                  aria-label="Close detail"
                  className="absolute top-4 right-4 p-2 rounded-md text-muted-foreground hover:text-accent hover:bg-accent/5 transition-colors"
                >
                  <span className="sr-only">Close</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Technical SEO
                  </span>
                </div>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                  {detail.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {detail.blurb}
                </p>

                <div className="mt-8 space-y-6">
                  <div>
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      What I check
                    </h4>
                    <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground list-disc pl-5">
                      {detail.checks.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      The fix I apply
                    </h4>
                    <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground list-disc pl-5">
                      {detail.fix.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 rounded-xl border border-accent/20 bg-accent/5 p-5">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      My take
                    </p>
                    <p className="text-sm leading-relaxed text-foreground">
                      {detail.insight}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}
