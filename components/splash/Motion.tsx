"use client";

import { LazyMotion, MotionConfig, domAnimation, m, type Variants } from "motion/react";
import { createContext, useContext, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

// Use the same snapshot for server rendering and hydration, then follow the actual device.
function mediaPreference(query: string) {
  return {
    subscribe(notify: () => void) {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    read: () => window.matchMedia(query).matches,
  };
}

const reducedMotion = mediaPreference("(prefers-reduced-motion: reduce)");
const phone = mediaPreference("(max-width: 767px)");
const serverDefault = () => false;

export function useReducedAfterMount() {
  return useSyncExternalStore(reducedMotion.subscribe, reducedMotion.read, serverDefault);
}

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

/* ------------------------------------------------------------------
   Stage and Item: gentle, once-only scroll animations for the homepage
   sections. A Stage starts when 30% of it is on screen; each Item inside
   plays one preset. Transform and opacity only (plus a clip-path wipe).
   Phones (below 768px) play everything in about half the time.
   ------------------------------------------------------------------ */

const SpeedContext = createContext(1);

type StageTag = "section" | "div" | "footer";
export function Stage({
  as = "div",
  children,
  className,
  style,
  id,
  amount = 0.3,
  ...aria
}: {
  as?: StageTag;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  amount?: number;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}) {
  const reduce = useReducedAfterMount();
  const speed = useSyncExternalStore(phone.subscribe, phone.read, serverDefault) ? 0.55 : 1;
  const Tag = m[as];
  return (
    <SpeedContext.Provider value={speed}>
      <Tag
        id={id}
        className={className}
        style={style}
        {...aria}
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount }}
      >
        {children}
      </Tag>
    </SpeedContext.Provider>
  );
}

export type Preset = "rise" | "fade" | "right" | "pop" | "wipe" | "spin" | "fly" | "pulse" | "ripple";

const presets: Record<Preset, (from?: { x?: number; y?: number; r?: number }) => { hidden: object; show: object }> = {
  rise: () => ({ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }),
  fade: () => ({ hidden: { opacity: 0 }, show: { opacity: 1 } }),
  right: () => ({ hidden: { opacity: 0, x: 56 }, show: { opacity: 1, x: 0 } }),
  pop: () => ({ hidden: { opacity: 0, scale: 0.3 }, show: { opacity: 1, scale: 1 } }),
  wipe: () => ({ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)" } }),
  spin: () => ({ hidden: { opacity: 0, scale: 0.4, rotate: -180 }, show: { opacity: 1, scale: 1, rotate: 0 } }),
  fly: (f = {}) => ({ hidden: { opacity: 0, x: f.x ?? 0, y: f.y ?? 60, rotate: f.r ?? 0 }, show: { opacity: 1, x: 0, y: 0, rotate: 0 } }),
  pulse: () => ({ hidden: { scale: 1 }, show: { scale: [1, 1.07, 1] } }),
  ripple: () => ({ hidden: { opacity: 0, scale: 1 }, show: { opacity: [0, 0.9, 0], scale: [1, 1.05, 1.55] } }),
};

type ItemTag = "div" | "li" | "span" | "p" | "figure" | "header" | "ul";
export function Item({
  as = "div",
  v = "rise",
  delay = 0,
  duration = 0.55,
  from,
  children,
  className,
  style,
  ...rest
}: {
  as?: ItemTag;
  v?: Preset;
  delay?: number;
  duration?: number;
  from?: { x?: number; y?: number; r?: number };
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  "aria-hidden"?: boolean;
  "aria-label"?: string;
  role?: string;
}) {
  const k = useContext(SpeedContext);
  const reduce = useReducedAfterMount();
  if (v === "ripple" && reduce) return null;
  const p = presets[v](from);
  const variants: Variants = {
    hidden: p.hidden as Variants[string],
    show: { ...(p.show as object), transition: { duration: duration * k, delay: delay * k, ease: EASE } },
  };
  const Tag = m[as];
  return (
    <Tag className={className} style={style} variants={variants} {...rest}>
      {children}
    </Tag>
  );
}

/** A path that draws itself in (stroke-dashoffset) when its Stage plays. */
export function DrawPath({ d, duration = 1, delay = 0, ...props }: { d: string; duration?: number; delay?: number } & React.SVGProps<SVGPathElement>) {
  const k = useContext(SpeedContext);
  const { style, ...rest } = props;
  void style;
  return (
    <m.path
      d={d}
      {...(rest as object)}
      variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: duration * k, delay: delay * k, ease: "easeInOut" } } }}
    />
  );
}
