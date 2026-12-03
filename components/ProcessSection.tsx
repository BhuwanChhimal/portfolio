"use client";

import { seoProcess } from "@/data";
import { cn } from "@/utils/cn";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="scroll-mt-24 border-y border-border bg-background py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-14 text-center">
          <p className="section-kicker">Process</p>
          <h2 className="section-title mt-2">A repeatable method</h2>
          <p className="section-subtitle">
            Every fix gets diagnosed, prioritised and measured. Nothing is
            claimed without the numbers to back it.
          </p>
        </div>

        {/* 3 cards on the first row, 2 wider cards on the second */}
        <div className="grid gap-5 md:grid-cols-6">
          {seoProcess.map((step, index) => (
            <div
              key={step.id}
              className={cn(
                "card-base card-hover flex flex-col",
                index < 3 ? "md:col-span-2" : "md:col-span-3"
              )}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-sm font-semibold text-accent">
                  {String(step.id).padStart(2, "0")}
                </span>
                <h3 className="text-base font-semibold leading-snug text-foreground">
                  {step.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
