"use client";
import React from "react";

import { CanvasRevealEffect } from "@/components/ui/CanvasRevealEffect";

const Approach = () => {
  return (
    <section id="approach" className="py-24 border-y border-border bg-background">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-20">
          <h2 className="section-title">My approach</h2>
          <p className="section-subtitle">
            How I work — whether it&apos;s a website build or a technical SEO fix.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card
            title="Planning & Strategy"
            order="01"
            des="We&apos;ll collaborate to map out your goals, target audience, and key requirements — site structure, navigation, and content."
            containerClassName="bg-secondary/40 rounded-xl overflow-hidden border border-border/50"
          />
          <Card
            title="Development & Progress"
            order="02"
            des="From initial sketches to polished code, I keep you updated every step of the way with clear communication."
            containerClassName="bg-secondary/40 rounded-xl overflow-hidden border border-border/50"
          />
          <Card
            title="Launch & Handover"
            order="03"
            des="Based on the approved plan, I build it right, verify everything works, and hand over clean documentation."
            containerClassName="bg-secondary/40 rounded-xl overflow-hidden border border-border/50"
          />
        </div>
      </div>
    </section>
  );
};

export default Approach;

const Card = ({
  title,
  order,
  des,
  containerClassName,
}: {
  title: string;
  order: string;
  des: string;
  containerClassName: string;
}) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="card-base flex flex-col h-full relative group"
    >
      <div className="absolute inset-0 {containerClassName} opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10 px-8 py-10">
        <div className="flex items-center justify-center h-12 w-12 rounded-lg border border-border bg-background mb-6 mx-auto">
          <span className="text-sm font-medium text-primary">{order}</span>
        </div>
        <h3 className="font-semibold text-lg text-center text-foreground mb-4 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground text-center leading-relaxed group-hover:text-foreground/90 transition-colors">
          {des}
        </p>
      </div>

      {hovered && (
        <CanvasRevealEffect
          animationSpeed={3}
          containerClassName="absolute inset-0 rounded-xl overflow-hidden"
          colors={[[255, 166, 158], [221, 255, 247]]}
          dotSize={2}
        />
      )}
    </div>
  );
};
