"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

type ScrollRevealProps = HTMLMotionProps<"div"> & {
  /** Stagger delay in seconds. */
  delay?: number;
  /** Travel distance in px before settling. */
  y?: number;
};

/**
 * Thin wrapper that fades + lifts its children into view once.
 * Framer Motion lives here so sections stay declarative — swap this one
 * component if the animation library ever changes.
 */
export function ScrollReveal({
  children,
  delay = 0,
  y = 12,
  ...props
}: ScrollRevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: EASE_OUT }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
