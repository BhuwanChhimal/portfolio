"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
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
}: {
  node: (typeof nodes)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const start = 0.24 + index * 0.055;
  const y = useTransform(progress, [start, start + 0.2], [14, 0]);
  const scale = useTransform(progress, [start, start + 0.2], [0.92, 1]);

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${node.x}%`, top: `${node.y}%` }}
    >
      <motion.div style={{ y, scale }} className="text-center">
        <div className="w-[84px] rounded-xl border border-border bg-white px-2 py-2 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.35)] sm:w-[128px] sm:px-3 sm:py-2.5">
          <p className="text-[11px] font-semibold text-foreground sm:text-sm">
            {node.label}
          </p>
          <p className="mt-0.5 hidden text-[10px] leading-tight text-muted-foreground sm:block">
            {node.sub}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export function SearchSystem() {
  const ref = useRef<HTMLDivElement>(null);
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
            A page can fail at any of these. Fix the one that is broken and the
            rest start working again.
          </p>
        </div>

        <div
          ref={ref}
          className="relative mx-auto aspect-square w-full max-w-[680px]"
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
              <Branch key={`${end.x}-${end.y}`} end={end} index={index} progress={progress} />
            ))}
          </svg>

          {/* Soft halo behind the core */}
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-2xl sm:h-56 sm:w-56"
          />

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.div
              style={{ scale: coreScale, opacity: coreOpacity }}
              className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-accent/30 bg-white text-center shadow-[0_20px_60px_-30px_rgba(79,70,229,0.65)] sm:h-36 sm:w-36"
            >
              <span
                aria-hidden
                className="absolute inset-[-9px] rounded-full border border-dashed border-accent/25 animate-[spin_26s_linear_infinite]"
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
            <Node key={node.label} node={node} index={index} progress={progress} />
          ))}
        </div>
      </div>
    </section>
  );
}
