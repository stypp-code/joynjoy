import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { breadcrumbData } from "@/lib/public-metadata";
import { JsonLd } from "./JsonLd";
import { KnLine } from "./LangProvider";
import { ChevronRight } from "./glyphs";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-content px-4 md:px-6 lg:px-8", className)}>{children}</div>;
}

type Band = "aqua" | "sun" | "coral" | "lime" | "navy" | "white";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, dark = true }: { items: Crumb[]; dark?: boolean }) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <JsonLd data={breadcrumbData(trail)} />
      <ol className={cn("flex flex-wrap items-center gap-1 text-[14px] font-semibold", dark ? "text-white/80" : "text-muted")}>
        {trail.map((c, i, all) => (
          <li key={c.label} className="flex items-center gap-1">
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className={cn("inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline", dark ? "hover:text-sun" : "hover:text-navy")}>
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

export function PageHero({
  title,
  highlight,
  line,
  crumbs,
  children,
  photo,
  photoAlt = "",
  photoPosition,
  band,
  edition,
}: {
  title: string;
  highlight?: string;
  line: ReactNode;
  crumbs: Crumb[];
  band?: Band;
  edition?: "adventure" | "water" | "dining" | "stay" | "coast" | "admission" | "groups" | "checkout" | "guide" | "park" | "policy";
  children?: ReactNode;
  photo?: string;
  /** What the photo shows. Leave it out when the photo only decorates. */
  photoAlt?: string;
  /** The part of the photo to keep in view, as in CSS object-position. */
  photoPosition?: string;
  next?: "ground" | "white" | "navy";
}) {
  return (
    <section className="visitor-hero" data-edition={edition} data-tone={band ?? (photo || children ? "navy" : "white")}>
      <Container className={cn("visitor-hero-inner", photo && "visitor-hero-split")}>
        <div>
          <Breadcrumbs items={crumbs} dark={!(band === "white" || (!band && !photo && !children))} />
          <h1><Highlighted title={title} highlight={highlight} /></h1>
          <KnLine className="text-white" />
          <p className="visitor-intro">{line}</p>
          {children && <div className="visitor-hero-actions">{children}</div>}
        </div>
        {photo && (
          <div className="visitor-hero-photo">
            <Image src={photo} alt={photoAlt} fill loading="eager" sizes="(min-width: 1472px) 670px, (min-width: 768px) 47vw, 92vw" className="object-cover" style={{ objectPosition: photoPosition }} />
          </div>
        )}
      </Container>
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
          <p className={cn("mb-2 text-[14px] font-black tracking-[0.22em] uppercase", dark ? "text-teal" : "text-coral-ink")}>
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
