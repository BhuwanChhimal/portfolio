"use client";

import { seoProcess } from "@/data";

export function ProcessSection() {
  return (
    <section id="process" className="py-24 border-y border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-20">
          <h2 className="section-title">My process</h2>
          <p className="section-subtitle">
            A repeatable method so every fix is provable, not just claimed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {seoProcess.map((step) => (
            <div
              key={step.id}
              className="card-base flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg border border-border bg-background flex items-center justify-center text-sm font-medium text-primary">
                  {step.id}
                </div>
                <h3 className="font-semibold text-base text-foreground">
                  {step.title}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
