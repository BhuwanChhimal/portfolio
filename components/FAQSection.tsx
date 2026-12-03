"use client";

import { useState } from "react";
import { seoFaq } from "@/data";

export function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section className="py-24 border-y border-border bg-background">
      <div className="max-w-3xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-16">
          <h2 className="section-title">FAQ</h2>
          <p className="section-subtitle">
            Common questions about working together
          </p>
        </div>

        <div className="space-y-3">
          {seoFaq.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="card-base"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between p-0 text-left"
                >
                  <h3 className="px-8 py-6 text-base font-medium text-foreground">
                    {faq.q}
                  </h3>
                  <span className="px-8 py-6 flex items-center justify-center w-8 h-8 shrink-0 rounded-lg border-t border-border text-[10px] font-medium text-muted-foreground transition-colors">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-border px-8 pb-6 pt-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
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
