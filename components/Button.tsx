import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight } from "./glyphs";

export type ButtonVariant = "primary" | "outline" | "light" | "dark" | "whatsapp" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  // Yellow pill with navy text: the one main action on a screen (Book, Pay, Continue).
  primary: "bg-sun text-navy border-sun shadow-[0_8px_18px_rgb(252_180_36/0.35)] hover:-translate-y-0.5 hover:brightness-105",
  // Secondary: navy outline pill on light grounds
  outline: "bg-white text-navy border-navy hover:bg-navy hover:text-white",
  // Secondary on dark grounds: white outline pill
  light: "bg-transparent text-white border-white hover:bg-white hover:text-navy",
  dark: "bg-navy text-white border-navy hover:-translate-y-0.5",
  whatsapp: "bg-[#25d366] text-navy border-[#25d366] hover:-translate-y-0.5 hover:brightness-105",
  ghost: "bg-transparent text-navy border-transparent underline decoration-2 underline-offset-4 hover:decoration-teal",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-5 text-[15px]",
  md: "min-h-12 px-6 text-base",
  lg: "min-h-14 px-8 text-lg",
};

export function buttonClass(variant: ButtonVariant = "primary", size: Size = "md", className?: string) {
  return cn(
    "group inline-flex items-center justify-center gap-2 rounded-full border-2 font-extrabold leading-tight text-center transition-[translate,background-color,color,filter] duration-200 select-none",
    "disabled:pointer-events-none disabled:border-slot disabled:bg-slot disabled:text-muted disabled:shadow-none",
    "aria-disabled:pointer-events-none aria-disabled:border-slot aria-disabled:bg-slot aria-disabled:text-muted aria-disabled:shadow-none",
    variants[variant],
    sizes[size],
    className,
  );
}

type Common = { variant?: ButtonVariant; size?: Size; arrow?: boolean; className?: string; children: ReactNode };

type AsLink = Common & { href: string } & Omit<ComponentProps<"a">, "href" | "className" | "children">;
type AsButton = Common & { href?: undefined; loading?: boolean } & Omit<ComponentProps<"button">, "className" | "children">;

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", arrow, className, children } = props;
  const cls = buttonClass(variant, size, className);
  const inner = (
    <>
      {children}
      {arrow ? <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" /> : null}
    </>
  );

  if (props.href !== undefined) {
    const { href, variant: _v, size: _s, arrow: _a, className: _c, children: _ch, ...rest } = props;
    void _v; void _s; void _a; void _c; void _ch;
    const external = /^(https?:|tel:|mailto:)/.test(href);
    if (external) {
      return (
        <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    );
  }

  const { loading, variant: _v, size: _s, arrow: _a, className: _c, children: _ch, type = "button", ...rest } = props;
  void _v; void _s; void _a; void _c; void _ch;
  return (
    <button type={type} className={cls} aria-busy={loading || undefined} disabled={loading || rest.disabled} {...rest}>
      {loading ? (
        <>
          <span className="size-4 animate-spin rounded-full border-[3px] border-current border-t-transparent" aria-hidden />
          <span>Please wait</span>
        </>
      ) : (
        inner
      )}
    </button>
  );
}
