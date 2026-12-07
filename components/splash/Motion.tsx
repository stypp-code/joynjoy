"use client";

import { LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import type { ReactNode } from "react";

/** Soft landing for the fade-up. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Loads the small DOM animation bundle once and skips the 20px rise for visitors who
 * ask for reduced motion (the fade still runs, so nothing is left hidden).
 */
export function MotionRoot({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "header" | "p";
  id?: string;
};

/** The only scroll animation: fade up 20px over 0.5s, once, when 30% is on screen. */
export function Reveal({ children, className, as = "div", id }: RevealProps) {
  const Tag = m[as];
  return (
    <Tag
      id={id}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      {children}
    </Tag>
  );
}
