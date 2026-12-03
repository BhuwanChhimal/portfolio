"use client";
import React from "react";

import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/CanvasRevealEffect";

const Approach = () => {
  return (
    <section id="approach" className="py-24 border-y border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-20">
          <h2 className="section-title">My approach</h2>
          <p className="section-subtitle">
            How I work — whether it&apos;s a website build or a technical SEO fix.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 justify-center">
          <Card
            title="Planning & Strategy"
            icon={<AceternityIcon order="01" />}
            des="We&apos;ll collaborate to map out your goals, target audience, and key requirements — site structure, navigation, and content."
          >
            <CanvasRevealEffect
              animationSpeed={5.1}
              containerClassName="bg-secondary/50 rounded-xl overflow-hidden"
            />
          </Card>
          <Card
            title="Development & Progress"
            icon={<AceternityIcon order="02" />}
            des="From initial sketches to polished code, I keep you updated every step of the way with clear communication."
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-secondary/50 rounded-xl overflow-hidden"
              colors={[
                [255, 166, 158],
                [221, 255, 247],
              ]}
              dotSize={2}
            />
          </Card>
          <Card
            title="Launch & Handover"
            icon={<AceternityIcon order="03" />}
            des="Based on the approved plan, I build it right, verify everything works, and hand over clean documentation."
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-secondary/50 rounded-xl overflow-hidden"
              colors={[[125, 211, 252]]}
            />
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Approach;

const Card = ({
  title,
  icon,
  children,
  des,
}: {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  des: string;
}) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="card-base flex flex-col h-full max-w-sm w-full mx-auto relative"
    >
      <Icon className="absolute top-6 left-6 h-8 w-8 text-muted-foreground opacity-40" />
      <Icon className="absolute top-6 right-6 h-8 w-8 text-muted-foreground opacity-40" />
      <Icon className="absolute bottom-6 left-6 h-8 w-8 text-muted-foreground opacity-40" />
      <Icon className="absolute bottom-6 right-6 h-8 w-8 text-muted-foreground opacity-40" />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 px-6 pt-20 pb-8">
        <div className="flex items-center justify-center h-10 w-10 rounded-lg border border-border bg-background mb-6 mx-auto">
          {icon}
        </div>
        <h3 className="font-semibold text-lg text-center text-foreground mb-3">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground text-center leading-relaxed">
          {des}
        </p>
      </div>
    </div>
  );
};

const AceternityIcon = ({ order }: { order: string }) => {
  return (
    <button className="relative inline-flex overflow-hidden rounded-full p-[1px]">
      <span
        className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
       bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
      />
      <span
        className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-secondary px-5 py-2 text-primary-foreground backdrop-blur-sm font-medium text-sm"
      >
        {order}
      </span>
    </button>
  );
};

export const Icon = ({ className, ...rest }: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};
