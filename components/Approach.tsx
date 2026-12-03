"use client";
import React from "react";

import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/CanvasRevealEffect";

const Approach = () => {
  return (
    <section id="approach" className="w-full py-24 border-y border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-16">
          <h2 className="heading">
            My <span className="text-primary">approach</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            How I work — whether it&apos;s a website build or a technical SEO fix.
          </p>
        </div>
        <div className="my-20 flex flex-col lg:flex-row items-center justify-center w-full gap-6">
          <Card
            title="Planning & Strategy"
            icon={<AceternityIcon order="Phase 1" />}
            des="We&apos;ll collaborate to map out your website&apos;s goals, target audience, and key functionalities. We&apos;ll discuss site structure, navigation, and content requirements."
          >
            <CanvasRevealEffect
              animationSpeed={5.1}
              containerClassName="bg-secondary/50 rounded-2xl overflow-hidden"
            />
          </Card>
          <Card
            title="Development & Progress Update"
            icon={<AceternityIcon order="Phase 2" />}
            des="Once we agree on the plan, I dive into coding. From initial sketches to polished code, I keep you updated every step of the way."
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-secondary/50 rounded-2xl overflow-hidden"
              colors={[
                [255, 166, 158],
                [221, 255, 247],
              ]}
              dotSize={2}
            />
          </Card>
          <Card
            title="Development & Launch"
            icon={<AceternityIcon order="Phase 3" />}
            des="Based on the approved design, I translate everything into functional code, building your website from the ground up."
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-secondary/50 rounded-2xl overflow-hidden"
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
      className="border border-border group/canvas-card flex items-center justify-center dark:border-border max-w-sm w-full mx-auto p-6 relative lg:h-[35rem] rounded-2xl hover:shadow-sm transition-shadow"
      style={{
        background: "hsl(var(--card))",
        backgroundColor: "hsl(var(--card))",
      }}
    >
      <Icon className="absolute h-10 w-10 -top-3 -left-3 text-muted-foreground opacity-30" />
      <Icon className="absolute h-10 w-10 -bottom-3 -left-3 text-muted-foreground opacity-30" />
      <Icon className="absolute h-10 w-10 -top-3 -right-3 text-muted-foreground opacity-30" />
      <Icon className="absolute h-10 w-10 -bottom-3 -right-3 text-muted-foreground opacity-30" />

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

      <div className="relative z-20 px-6">
        <div className="text-center group-hover/canvas-card:-translate-y-4 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] group-hover/canvas-card:opacity-0 transition duration-200 min-w-40 mx-auto flex items-center justify-center">
          {icon}
        </div>
        <h3
          className="text-xl font-semibold text-center text-foreground opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 group-hover/canvas-card:text-primary group-hover/canvas-card:-translate-y-2 transition duration-200"
        >
          {title}
        </h3>
        <p
          className="text-sm text-muted-foreground opacity-0 group-hover/canvas-card:opacity-100 relative z-10 mt-4 text-center group-hover/canvas-card:-translate-y-2 transition duration-200"
        >
          {des}
        </p>
      </div>
    </div>
  );
};

const AceternityIcon = ({ order }: { order: string }) => {
  return (
    <div>
      <button className="relative inline-flex overflow-hidden rounded-full p-[1px]">
        <span
          className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite]
         bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
        />
        <span
          className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-secondary px-5 py-2 text-primary-foreground backdrop-blur-sm font-bold text-xl"
        >
          {order}
        </span>
      </button>
    </div>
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
