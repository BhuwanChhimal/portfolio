"use client";

import { useEffect, useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
} from "framer-motion";

import { cn } from "@/utils/cn";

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

// Angle of each node around the wheel, measured from the 3 o'clock position.
function nodeAngle(label: string) {
  const node = nodes.find((item) => item.label === label);
  if (!node) return 0;
  return (Math.atan2(node.y - 50, node.x - 50) * 180) / Math.PI;
}

// Rotate along the shortest arc so the wheel never spins the long way round.
function shortestRotation(from: number, to: number) {
  const delta = ((((to - from + 180) % 360) + 360) % 360) - 180;
  return from + delta;
}

type NodeDetail = {
  title: string;
  blurb: string;
  checks: string[];
  fix: string[];
  insight: string;
};

const nodeDetails: Record<string, NodeDetail> = {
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
  const opacity = useTransform(progress, [start, start + 0.1], [0.15, 1]);

  return (
    <motion.line
      x1={50}
      y1={50}
      x2={x2}
      y2={y2}
      stroke="url(#branchGradient)"
      strokeWidth={1.5}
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
  rotation,
  onSelect,
}: {
  node: (typeof nodes)[number];
  index: number;
  progress: MotionValue<number>;
  expandedId: string | null;
  rotation: number;
  onSelect: (label: string) => void;
}) {
  const isExpanded = expandedId === node.label;
  const start = 0.24 + index * 0.055;
  const y = useTransform(progress, [start, start + 0.2], [14, 0]);
  const opacity = useTransform(progress, [start, start + 0.2], [0, 1]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isExpanded}
      aria-label={`${node.label} — ${node.sub}`}
      className="pointer-events-auto absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer select-none rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2"
      style={{ left: `${node.x}%`, top: `${node.y}%` }}
      onClick={() => onSelect(node.label)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(node.label);
        }
      }}
    >
      <motion.div
        style={{ y, opacity }}
        className="flex justify-center"
        initial={false}
      >
        <motion.div
          initial={{ scale: 1 }}
          animate={{
            scale: isExpanded ? 1.08 : [1, 1.04, 1],
            rotate: -rotation,
          }}
          transition={{
            scale: {
              duration: isExpanded ? 0.25 : 3.6,
              repeat: isExpanded ? 0 : Infinity,
              ease: "easeInOut",
              delay: isExpanded ? 0 : index * 0.35,
            },
            rotate: { type: "spring", stiffness: 80, damping: 18 },
          }}
          className={cn(
            "w-[124px] rounded-xl border bg-white px-3 py-2.5 text-center shadow-[0_6px_18px_-12px_rgba(15,23,42,0.4)] sm:w-[156px]",
            isExpanded
              ? "border-accent bg-accent shadow-[0_0_0_4px_rgba(79,70,229,0.12)]"
              : "border-border hover:border-accent/50"
          )}
        >
          <p
            className={cn(
              "text-[12px] font-semibold leading-none sm:text-sm",
              isExpanded ? "text-white" : "text-foreground"
            )}
          >
            {node.label}
          </p>
          <p
            className={cn(
              "mt-1.5 text-[10px] leading-snug",
              isExpanded ? "text-white/85" : "text-muted-foreground"
            )}
          >
            {node.sub}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

function DetailPanel({
  detail,
  onClose,
}: {
  detail: NodeDetail;
  onClose: () => void;
}) {
  return (
    <div className="relative flex flex-col rounded-2xl border border-border bg-card p-7 md:p-8 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)]">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close detail"
        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent/40 hover:text-accent"
      >
        <svg
          width="14"
          height="14"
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

      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
        Technical SEO
      </p>
      <h3 className="mt-2 pr-8 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
        {detail.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {detail.blurb}
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            What I check
          </h4>
          <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-accent/50">
            {detail.checks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            The fix I apply
          </h4>
          <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-accent/50">
            {detail.fix.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-accent/20 bg-accent/5 p-4">
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
            My take
          </p>
          <p className="text-sm leading-relaxed text-foreground">
            {detail.insight}
          </p>
        </div>
      </div>
    </div>
  );
}

export function SearchSystem() {
  const ref = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const detail = expandedId ? nodeDetails[expandedId] : null;

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // On desktop the active leaf faces right, next to the panel. On mobile the
  // panel sits below, so the leaf faces down instead.
  useEffect(() => {
    const target = expandedId
      ? (isMobile ? 90 : 0) - nodeAngle(expandedId)
      : 0;
    setRotation((current) => shortestRotation(current, target));
  }, [expandedId, isMobile]);

  // On mobile the panel opens below the fold, so wait for the layout to
  // settle and then smoothly scroll the activated panel into view.
  useEffect(() => {
    if (!isMobile || !expandedId) return;

    let cancelled = false;
    const startedAt = performance.now();
    let lastTop: number | null = null;
    let stableFrames = 0;

    const step = () => {
      if (cancelled) return;
      const element = document.querySelector<HTMLElement>(
        "#search-system aside"
      );
      if (!element) {
        if (performance.now() - startedAt < 1500) requestAnimationFrame(step);
        return;
      }

      const top = element.getBoundingClientRect().top;
      stableFrames =
        lastTop !== null && Math.abs(top - lastTop) < 0.5 ? stableFrames + 1 : 0;
      lastTop = top;

      const settled = stableFrames >= 3 || performance.now() - startedAt > 1200;
      if (!settled) {
        requestAnimationFrame(step);
        return;
      }

      if (top > window.innerHeight - 120) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    requestAnimationFrame(step);
    return () => {
      cancelled = true;
    };
  }, [expandedId, isMobile]);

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

  const select = (label: string) => {
    setExpandedId(expandedId === label ? null : label);
  };

  const close = () => setExpandedId(null);

  return (
    <section
      id="search-system"
      className="scroll-mt-24 border-b border-border bg-background py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-12 text-center">
          <p className="section-kicker">How it fits together</p>
          <h2 className="section-title mt-2">
            Six steps between a page and a visit
          </h2>
          <p className="section-subtitle">
            A page can fail at any of these. Click a step to see what I check
            and how I fix it.
          </p>
        </div>

        <motion.div
          layout
          transition={{ type: "spring", stiffness: 110, damping: 22 }}
          className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:items-start"
        >
          {/* Diagram */}
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 110, damping: 22 }}
            className="relative aspect-square w-full max-w-[600px] shrink-0 lg:flex-1"
          >
            <div
              ref={ref}
              className="relative h-full w-full"
            >
              {/* Rotating connector lines */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                animate={{ rotate: rotation, scale: detail ? 0.92 : 1 }}
                transition={{ type: "spring", stiffness: 80, damping: 18 }}
              >
                <svg
                  className="h-full w-full"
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
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#a5b4fc" stopOpacity="0.85" />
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
              </motion.div>

              {/* Soft halo behind the core */}
              <div
                aria-hidden
                className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-2xl sm:h-52 sm:w-52"
              />

              <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  style={{ scale: coreScale, opacity: coreOpacity }}
                  className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-accent/30 bg-white text-center shadow-[0_20px_60px_-30px_rgba(79,70,229,0.65)] sm:h-36 sm:w-36"
                >
                  <span
                    aria-hidden
                    className="absolute inset-[-9px] animate-[spin_26s_linear_infinite] rounded-full border border-dashed border-accent/25"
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

              {/* Rotating nodes */}
              <motion.div
                className="pointer-events-none absolute inset-0 z-20"
                animate={{ rotate: rotation, scale: detail ? 0.92 : 1 }}
                transition={{ type: "spring", stiffness: 80, damping: 18 }}
              >
                {nodes.map((node, index) => (
                  <Node
                    key={node.label}
                    node={node}
                    index={index}
                    progress={progress}
                    expandedId={expandedId}
                    rotation={rotation}
                    onSelect={select}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Detail panel */}
          <AnimatePresence mode="popLayout">
            {detail && (
              <motion.aside
                key={expandedId}
                layout
                initial={{ opacity: 0, x: 48 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 48 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[460px] scroll-mt-24 lg:w-[400px] lg:flex-none"
              >
                <DetailPanel detail={detail} onClose={close} />
              </motion.aside>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
