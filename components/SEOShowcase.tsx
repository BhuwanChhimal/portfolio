"use client";

import { seoPillars, seoCaseStudies } from "@/data";

export function SEOShowcase() {
  return (
    <section id="seo" className="py-24 border-y border-border bg-secondary/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-16">
          <h2 className="heading">
            Technical <span className="text-primary">SEO</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            I work on the plumbing of search: crawl budget, indexation,
            structured data, page speed and the redirects nobody wants to own.
          </p>
        </div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {seoPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="p-8 rounded-2xl border border-border bg-card hover:shadow-sm transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold mb-2 text-foreground">
            Selected work
          </h2>
          <p className="text-sm text-muted-foreground">
            Real technical SEO fixes with measurable results
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {seoCaseStudies.map((study) => (
            <div
              key={study.id}
              className="p-6 rounded-2xl border border-border bg-card hover:shadow-sm transition-shadow flex flex-col h-full"
            >
              <div className="mb-4">
                <img
                  src={study.img}
                  alt={study.title}
                  className="w-full h-32 object-cover rounded-xl mb-4 opacity-60 hover:opacity-100 transition-opacity"
                />
              </div>
              <h4 className="font-semibold text-base mb-2 text-foreground">
                {study.title}
              </h4>
              <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">
                {study.problem}
              </p>
              <div className="flex gap-2 mb-4">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-muted text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
