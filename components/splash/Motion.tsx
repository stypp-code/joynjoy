"use client";

import { LazyMotion, MotionConfig, domAnimation, m, type Variants } from "motion/react";
import type { ReactNode } from "react";

/** House easing for every reveal: fast out, soft landing. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const VIEWPORT = { once: true, amount: 0.3 } as const;
export const STAGGER = 0.08;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export function staggerParent(delayChildren = 0, staggerChildren = STAGGER): Variants {
  return { hidden: {}, show: { transition: { delayChildren, staggerChildren } } };
}

/**
 * Loads the small DOM animation bundle once and turns off transform animations for
 * visitors who ask for reduced motion (fades still run, so nothing is left hidden).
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
  delay?: number;
  /** Distance to rise, in px. */
  y?: number;
  as?: "div" | "li" | "p" | "header";
  amount?: number;
};

/** Default reveal: fade up 40px over 0.6s when 30% of it is on screen, once. */
export function Reveal({ children, className, delay = 0, y = 40, as = "div", amount = 0.3 }: RevealProps) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}
