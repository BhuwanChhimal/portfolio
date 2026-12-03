"use client";

import { seoProcess } from "@/data";

export function ProcessSection() {
  return (
    <section id="process" className="py-24 border-y border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-16">
          <h2 className="heading">
            My <span className="text-primary">process</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A repeatable method so fixes are provable, not just claimed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {seoProcess.map((step) => (
            <div
              key={step.id}
              className="p-8 rounded-2xl border border-border bg-card hover:shadow-sm transition-shadow flex flex-col"
            >
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold mb-6">
                {step.id}
              </div>
              <h3 className="text-lg font-semibold mb-3">{step.title}</h3>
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
