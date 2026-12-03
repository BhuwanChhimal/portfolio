"use client";

import { useState } from "react";
import { seoFaq } from "@/data";

export function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section className="py-24 border-y border-border">
      <div className="max-w-3xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-12">
          <h2 className="heading">FAQ</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Common questions about working together
          </p>
        </div>

        <div className="space-y-3">
          {seoFaq.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl border border-border bg-card hover:shadow-sm transition-shadow"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between p-6 text-left text-foreground transition-colors"
                >
                  <h3 className="text-base font-semibold">{faq.q}</h3>
                  <span className="w-5 h-5 shrink-0 rounded-full border border-border flex items-center justify-center text-[10px]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-border px-6 pb-6 pt-2">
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
