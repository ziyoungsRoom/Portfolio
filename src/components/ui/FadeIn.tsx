"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Pixel offset for the initial Y translation. Defaults to spec's 20px. */
  y?: number;
};

// Scroll-triggered fade-up wrapper (spec §8 Phase 6). once:true means the
// animation runs a single time per element, matching the spec's restrained
// motion brief. prefers-reduced-motion skips the offset/duration so users
// who opt out see content fully in place.
export function FadeIn({ children, className, delay = 0, y = 20 }: Props) {
  const reduce = useReducedMotion();

  const variants: Variants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.6,
        ease: "easeOut",
        delay: reduce ? 0 : delay,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-15% 0px" }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
