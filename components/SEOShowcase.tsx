"use client";

import { FiActivity, FiCode, FiSearch } from "react-icons/fi";

import { seoCaseStudies, seoPillars } from "@/data";
import { CaseStudyVisual } from "./CaseStudyVisual";

const pillarIcons = [FiSearch, FiCode, FiActivity];

export function SEOShowcase() {
  return (
    <section
      id="seo"
      className="scroll-mt-24 border-y border-border bg-secondary/40 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-14 text-center">
          <p className="section-kicker">Technical SEO</p>
          <h2 className="section-title mt-2">The plumbing of search</h2>
          <p className="section-subtitle">
            Crawl budget, indexation, structured data, page speed, and the
            redirects nobody wants to own.
          </p>
        </div>

        {/* Three pillars */}
        <div className="grid gap-5 md:grid-cols-3">
          {seoPillars.map((pillar, index) => {
            const Icon = pillarIcons[index];
            return (
              <div key={pillar.id} className="card-base card-hover">
                <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={18} />
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Case studies */}
        <div className="mb-10 mt-20 text-center">
          <h3 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            Case studies
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Real technical fixes, with the outcome written down.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {seoCaseStudies.map((study) => (
            <article
              key={study.id}
              className="flex flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:border-accent/30 hover:shadow-[0_18px_50px_-30px_rgba(79,70,229,0.45)]"
            >
              <CaseStudyVisual id={study.id} />

              <h4 className="mt-5 text-base font-semibold leading-snug text-foreground">
                {study.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {study.problem}
              </p>

              <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-700">
                  Result
                </p>
                <p className="mt-1 text-xs leading-relaxed text-emerald-900/80">
                  {study.result}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-background px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
