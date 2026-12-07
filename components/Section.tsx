import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { KnLine } from "./LangProvider";
import { ChevronRight } from "./glyphs";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-content px-4 md:px-6 lg:px-8", className)}>{children}</div>;
}

type Band = "aqua" | "sun" | "coral" | "lime" | "navy" | "white";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, dark = true }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className={cn("flex flex-wrap items-center gap-1 text-[14px] font-semibold", dark ? "text-white/80" : "text-muted")}>
        {[{ label: "Home", href: "/" }, ...items].map((c, i, all) => (
          <li key={c.label} className="flex items-center gap-1">
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className={cn("inline-flex min-h-8 items-center underline-offset-4 hover:underline", dark ? "hover:text-sun" : "hover:text-navy")}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white" : "text-navy"}>
                {c.label}
              </span>
            )}
            {i < all.length - 1 ? <ChevronRight className="opacity-60" /> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The title with one word picked out in yellow (the last word unless `highlight` names another). */
function Highlighted({ title, highlight }: { title: string; highlight?: string }) {
  const word = highlight ?? title.trim().split(/\s+/).pop() ?? "";
  const at = title.toLowerCase().lastIndexOf(word.toLowerCase());
  if (!word || at < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, at)}
      <span className="text-sun">{title.slice(at, at + word.length)}</span>
      {title.slice(at + word.length)}
    </>
  );
}

const WAVE = "M0 41.7 C60 40.7 120 34.0 180 33.7 C240 33.4 300 38.0 360 40 C420 42.0 480 46.2 540 46 C600 45.8 660 42.4 720 39 C780 35.6 840 28.7 900 25.5 C960 22.3 1020 20.1 1080 20 C1140 19.9 1200 21.9 1260 25 C1320 28.1 1380 35.4 1440 38.7";

/**
 * Navy band that opens every inner page (about 320px): breadcrumb, Lilita One title with one word
 * in yellow, one line, and the homepage hero's teal wave along the bottom edge.
 * `band` is kept for older calls and ignored: every page hero is navy now.
 */
export function PageHero({
  title,
  highlight,
  line,
  crumbs,
  children,
  next = "ground",
}: {
  title: string;
  highlight?: string;
  line: ReactNode;
  crumbs: Crumb[];
  band?: Band;
  children?: ReactNode;
  next?: "ground" | "white" | "navy";
}) {
  const fill = next === "white" ? "#ffffff" : next === "navy" ? "#0b1f4d" : "#f6f8fc";
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {/* faint water lines, as on the rides band */}
      <svg aria-hidden className="absolute inset-x-0 top-[30%] -z-10 h-[180px] w-full opacity-[0.07]" preserveAspectRatio="none" viewBox="0 0 1440 180">
        {[0, 40, 80, 120].map((y) => (
          <path key={y} d={`M0 ${y + 30} q 60 -18 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0`} fill="none" stroke="#fff" strokeWidth="2" />
        ))}
      </svg>
      <Container className="flex min-h-[300px] flex-col justify-end pt-[104px] pb-[64px] md:min-h-[320px] md:pt-[120px] md:pb-[76px]">
        <Breadcrumbs items={crumbs} />
        <h1 className="font-splash text-[clamp(38px,8.5vw,72px)] leading-[0.95] tracking-[0.01em] uppercase">
          <Highlighted title={title} highlight={highlight} />
        </h1>
        <KnLine className="text-white" />
        <p className="mt-3 max-w-2xl text-[17px] leading-[1.5] font-semibold text-white/85 md:text-[19px]">{line}</p>
        {children ? <div className="mt-6">{children}</div> : null}
      </Container>
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-1px] h-[34px] w-full md:h-[48px]">
        <path d={`${WAVE} L1440 60 L0 60 Z`} fill={fill} />
        <path d={WAVE} fill="none" stroke="#54bbbf" strokeWidth="9" vectorEffect="non-scaling-stroke" />
      </svg>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  line,
  dark,
  className,
  action,
  id,
}: {
  eyebrow?: string;
  title: string;
  line?: ReactNode;
  dark?: boolean;
  className?: string;
  action?: ReactNode;
  id?: string;
}) {
  return (
    <div className={cn("mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-3xl">
        {eyebrow ? (
          <p className={cn("mb-2 text-[13px] font-black tracking-[0.22em] uppercase", dark ? "text-teal" : "text-coral-ink")}>
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={id}
          className={cn("font-splash text-[clamp(30px,6vw,48px)] leading-[0.98] uppercase", dark ? "text-white" : "text-navy")}
        >
          {title}
        </h2>
        <KnLine className={dark ? "text-white" : undefined} />
        {line ? <p className={cn("mt-3 text-[17px] md:text-[18px]", dark ? "text-white/85" : "text-slate")}>{line}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** Retired: the "Your wave is waiting" band. Every page now ends with the frame 9 footer. */
export function BookCTA(_props: { title?: string; line?: string; primaryLabel?: string }) {
  void _props;
  return null;
}

/** White card: 22px corners and a soft shadow, as on the homepage. */
export function Card({
  children,
  className,
  as: Tag = "div",
  lift,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li" | "section";
  lift?: boolean;
}) {
  return (
    <Tag
      className={cn(
        "rounded-card bg-white shadow-[0_12px_32px_rgb(11_31_77/0.08)]",
        lift && "transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(11_31_77/0.14)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Horizontal swipe row with snap points; a sliver of the next card shows on phones. */
export function SwipeRow({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string;
  label: string;
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn(
        "no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pt-1 pb-6 md:-mx-6 md:scroll-px-6 md:px-6 lg:-mx-8 lg:scroll-px-8 lg:px-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
