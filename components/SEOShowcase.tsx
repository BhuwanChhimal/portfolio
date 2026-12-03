"use client";

import { seoPillars, seoCaseStudies } from "@/data";

export function SEOShowcase() {
  return (
    <section id="seo" className="py-24 border-y border-border bg-secondary/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-20">
          <h2 className="section-title">Technical SEO</h2>
          <p className="section-subtitle">
            I work on the plumbing of search: crawl budget, indexation,
            structured data, page speed, and the redirects nobody wants to own.
          </p>
        </div>

        {/* Three Pillars */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {seoPillars.map((pillar) => (
            <div
              key={pillar.id}
              className="card-base"
            >
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-foreground tracking-tight mb-2">
            Case studies
          </h2>
          <p className="text-sm text-muted-foreground">
            Real technical SEO fixes with measurable results
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {seoCaseStudies.map((study) => (
            <div
              key={study.id}
              className="card-base flex flex-col h-full"
            >
              <div className="mb-6">
                <img
                  src={study.img}
                  alt={study.title}
                  className="w-full h-40 object-cover rounded-lg opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              <h4 className="font-semibold text-base mb-3 text-foreground leading-tight line-clamp-2">
                {study.title}
              </h4>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed flex-1">
                {study.problem}
              </p>
              <div className="flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-medium uppercase tracking-wider px-3 py-1 rounded border border-border bg-background text-muted-foreground"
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
