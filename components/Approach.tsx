"use client";

import { FiCode, FiSend, FiTarget } from "react-icons/fi";

const steps = [
  {
    order: "01",
    title: "Planning & strategy",
    description:
      "We start with your goals, audience and requirements: site structure, navigation and content.",
    Icon: FiTarget,
  },
  {
    order: "02",
    title: "Build & iterate",
    description:
      "Short rounds with visible progress. You see the build as it happens, not a big reveal at the end.",
    Icon: FiCode,
  },
  {
    order: "03",
    title: "Launch & handover",
    description:
      "I ship it, check the live version, and leave documentation so nothing depends on me being around.",
    Icon: FiSend,
  },
];

const Approach = () => {
  return (
    <section
      id="approach"
      className="scroll-mt-24 border-y border-border bg-secondary/40 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-14 text-center">
          <p className="section-kicker">Approach</p>
          <h2 className="section-title mt-2">How I work</h2>
          <p className="section-subtitle">
            The same clear process whether it&apos;s a website build or a
            technical SEO fix.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map(({ order, title, description, Icon }) => (
            <div
              key={order}
              className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-200 hover:border-accent/40 hover:bg-accent/[0.03] hover:shadow-[0_18px_50px_-30px_rgba(79,70,229,0.45)]"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                  <Icon size={18} />
                </span>
                <span className="text-sm font-semibold text-muted-foreground transition-colors duration-200 group-hover:text-accent/50">
                  {order}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Approach;
