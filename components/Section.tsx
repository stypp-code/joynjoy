import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";
import { KnLine } from "./LangProvider";
import { Button } from "./Button";
import { ChevronRight, Wave } from "./glyphs";
import { Icon } from "./Slot";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-content px-4 md:px-6 lg:px-8", className)}>{children}</div>;
}

type Band = "aqua" | "sun" | "coral" | "lime" | "navy" | "white";
const bandBg: Record<Band, string> = {
  aqua: "bg-aqua text-navy",
  sun: "bg-sun text-navy",
  coral: "bg-coral text-navy",
  lime: "bg-lime text-navy",
  navy: "bg-navy text-white",
  white: "bg-white text-navy",
};

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, dark }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-1 text-[14px] font-bold">
        {[{ label: "Home", href: "/" }, ...items].map((c, i, all) => (
          <li key={c.label} className="flex items-center gap-1">
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className={cn("inline-flex min-h-8 items-center underline underline-offset-4", dark ? "hover:text-aqua" : "hover:text-navy/70")}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
            {i < all.length - 1 ? <ChevronRight className="opacity-70" /> : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Coloured title band that opens every inner page: name in Anton, one line below. */
export function PageHero({
  title,
  line,
  crumbs,
  band = "aqua",
  children,
  next = "ground",
}: {
  title: string;
  line: ReactNode;
  crumbs: Crumb[];
  band?: Band;
  children?: ReactNode;
  next?: "ground" | "white" | "navy";
}) {
  const dark = band === "navy";
  return (
    <section className={cn("relative", bandBg[band])}>
      <Container className="pt-6 pb-14 md:pt-8 md:pb-20">
        <Breadcrumbs items={crumbs} dark={dark} />
        <h1 className={cn("font-display text-[44px] leading-[0.95] tracking-wide uppercase md:text-[72px]", dark ? "text-sun" : "text-navy")}>
          {title}
        </h1>
        <KnLine />
        <p className="mt-3 max-w-2xl text-[18px] font-bold md:text-[20px]">{line}</p>
        {children ? <div className="mt-6">{children}</div> : null}
      </Container>
      <Wave
        className={cn(
          "absolute bottom-0 left-0",
          next === "ground" ? "text-ground" : next === "white" ? "text-white" : "text-navy",
        )}
      />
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
          <p className={cn("mb-2 text-[13px] font-extrabold tracking-[0.16em] uppercase", dark ? "text-aqua" : "text-muted")}>
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={id}
          className={cn("font-display text-[36px] leading-[0.98] tracking-wide uppercase md:text-[52px]", dark ? "text-sun" : "text-navy")}
        >
          {title}
        </h2>
        <KnLine className={dark ? "text-white" : undefined} />
        {line ? <p className={cn("mt-3 text-[17px] md:text-[18px]", dark ? "text-white" : "text-muted")}>{line}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** Yellow call to action that ends every page. */
export function BookCTA({
  title = "Your wave is waiting",
  line = "Adult Rs 789. Child, senior citizen and disabled Rs 636. Tickets arrive as a QR ticket and on WhatsApp.",
  primaryLabel = "Book tickets",
}: {
  title?: string;
  line?: string;
  primaryLabel?: string;
}) {
  return (
    <section aria-labelledby="cta-heading" className="relative bg-sun pt-4 pb-20 md:pb-24">
      <Wave className="absolute -top-6 left-0 text-sun md:-top-10" />
      <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="cta-heading" className="font-display text-[40px] leading-[0.95] tracking-wide uppercase md:text-[64px]">
            {title}
          </h2>
          <KnLine />
          <p className="mt-3 max-w-xl text-[17px] font-bold">{line}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/book/" variant="dark" size="lg" arrow>
            {primaryLabel}
          </Button>
          <Button href={site.whatsappHref} variant="outline" size="lg">
            <Icon name="chat" size={22} />
            Chat on WhatsApp
          </Button>
        </div>
      </Container>
    </section>
  );
}

/** Small white card with a 2px navy outline and a hard shadow. */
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
        "rounded-card border-2 border-navy bg-white shadow-hard",
        lift && "transition duration-200 hover:-translate-y-1",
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
