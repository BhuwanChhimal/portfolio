"use client";
import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/utils/cn";
import Link from "next/link";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: JSX.Element;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current !== "number") return;

    const previous = scrollYProgress.getPrevious() ?? 0;
    const direction = current - previous;

    if (scrollYProgress.get() < 0.02) {
      setVisible(true);
    } else {
      setVisible(direction < 0);
    }
  });

  return (
    <AnimatePresence>
      {visible && (
        // Full-width fixed wrapper handles the centering, so the motion
        // transform on the pill can't knock it off-centre.
        <div
          className={cn(
            "pointer-events-none fixed inset-x-0 top-5 z-[5000] flex justify-center px-4",
            className
          )}
        >
          <motion.nav
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-1 rounded-full border border-border bg-white/85 px-2 py-1.5 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-md"
          >
            {navItems.map((navItem, idx) => (
              <Link
                key={`link=${idx}`}
                href={navItem.link}
                className="rounded-full px-2.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent/5 hover:text-foreground sm:px-4 sm:text-sm"
              >
                {navItem.name}
              </Link>
            ))}
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
};
