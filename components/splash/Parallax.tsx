"use client";

import { useRef, type ReactNode } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Moves its children at a fraction of the scroll speed while the block is on screen.
 * `speed` 0.3 means the layer drifts 0.3px for every 1px scrolled. Off for reduced motion.
 */
export function Parallax({
  children,
  className,
  speed = 0.3,
  range = 800,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  /** Scroll distance (px) over which the effect runs. */
  range?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, range * speed]);
  return (
    <m.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </m.div>
  );
}

/** Parallax for a block in the middle of the page: drifts from +shift to -shift as it crosses the screen. */
export function DriftY({ children, className, shift = 40 }: { children: ReactNode; className?: string; shift?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [shift, -shift]);
  return (
    <m.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </m.div>
  );
}
