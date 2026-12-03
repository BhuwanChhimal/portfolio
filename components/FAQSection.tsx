"use client";

import { useState } from "react";

import { seoFaq } from "@/data";
import { cn } from "@/utils/cn";

export function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-y border-border bg-secondary/40 py-20 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-10">
        <div className="mb-12 text-center">
          <p className="section-kicker">FAQ</p>
          <h2 className="section-title mt-2">Questions, answered</h2>
          <p className="section-subtitle">
            Common questions about working together.
          </p>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {seoFaq.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-accent/[0.03] sm:px-8"
                >
                  <span className="text-base font-medium text-foreground">
                    {faq.q}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-lg leading-none transition-colors duration-200",
                      isOpen
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border text-muted-foreground"
                    )}
                    aria-hidden
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 sm:px-8">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
