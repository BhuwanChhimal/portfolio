"use client";

import { FiCheck } from "react-icons/fi";

/**
 * Small, purpose-built visuals for the SEO case studies. They show the kind of
 * artefact each fix produced (JSON-LD graph, crawl/index coverage, Core Web
 * Vitals) instead of reusing screenshots from the dev projects.
 */
export function CaseStudyVisual({ id }: { id: number }) {
  if (id === 1) {
    return (
      <div className="relative h-44 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-[10px] leading-[1.8] text-slate-300">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          <span className="ml-2 text-[9px] uppercase tracking-[0.18em] text-slate-400">
            json-ld
          </span>
        </div>

        <div className="space-y-0.5">
          <div>
            <span className="text-sky-400">&quot;@type&quot;</span>
            <span className="text-slate-400">: </span>
            <span className="text-emerald-300">&quot;ItemList&quot;</span>
            <span className="text-slate-400">,</span>
          </div>
          <div>
            <span className="text-sky-400">&quot;itemListElement&quot;</span>
            <span className="text-slate-400">: [</span>
          </div>
          <div className="pl-4">
            <span className="text-slate-400">{"{ "}</span>
            <span className="text-sky-400">&quot;@type&quot;</span>
            <span className="text-slate-400">: </span>
            <span className="text-emerald-300">&quot;Product&quot;</span>
            <span className="text-slate-400">{" }"} ,</span>
          </div>
          <div className="pl-4">
            <span className="text-slate-400">{"{ "}</span>
            <span className="text-sky-400">&quot;@type&quot;</span>
            <span className="text-slate-400">: </span>
            <span className="text-emerald-300">&quot;Product&quot;</span>
            <span className="text-slate-400">{" }"}</span>
          </div>
          <div className="text-slate-400">]</div>
        </div>

        <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-1 text-[9px] font-medium text-emerald-300">
          <FiCheck size={10} /> Valid
        </div>
      </div>
    );
  }

  if (id === 2) {
    const rows = [
      { label: "Crawl hits", value: "69%", width: "69%", color: "bg-accent" },
      {
        label: "Param URLs",
        value: "31%",
        width: "31%",
        color: "bg-amber-400",
      },
      {
        label: "Schema coverage",
        value: "23/23",
        width: "100%",
        color: "bg-emerald-500",
      },
    ];

    return (
      <div className="h-44 rounded-xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Index coverage
          </span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
            12 / 12
          </span>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
          <div className="h-full w-full rounded-full bg-emerald-500" />
        </div>

        <div className="mt-4 space-y-2.5">
          {rows.map((row) => (
            <div key={row.label}>
              <div className="flex justify-between text-[9px] text-muted-foreground">
                <span>{row.label}</span>
                <span className="font-medium text-foreground">{row.value}</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className={`h-full rounded-full ${row.color}`}
                  style={{ width: row.width }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const metrics = [
    { label: "LCP", value: "2.3s" },
    { label: "CLS", value: "0.02" },
    { label: "INP", value: "120ms" },
  ];

  return (
    <div className="h-44 rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Core Web Vitals
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
          <FiCheck size={9} /> Passed
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg border border-border bg-background p-2.5 text-center"
          >
            <p className="text-[9px] font-medium uppercase tracking-wider text-muted-foreground">
              {metric.label}
            </p>
            <p className="mt-1 text-lg font-semibold text-foreground">
              {metric.value}
            </p>
            <p className="mt-0.5 text-[9px] font-medium text-emerald-700">
              Good
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg bg-accent/5 px-2.5 py-2 text-[9px] text-muted-foreground">
        Before: <span className="font-medium text-rose-500">3.5s+</span> ·
        After: <span className="font-medium text-emerald-700">2.3s</span>
      </div>
    </div>
  );
}
