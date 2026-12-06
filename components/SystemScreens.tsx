import type { ReactNode } from "react";
import { Container } from "./Section";
import { Slot } from "./Slot";
import { Button } from "./Button";
import { site } from "@/content/site";

/** Shared frame for the 404 and general error screens: art on one side, calm words on the other. */
export function SystemScreen({
  art,
  artAlt,
  title,
  line,
  actions,
  headingLevel = 1,
  children,
}: {
  art: string;
  artAlt: string;
  title: string;
  line: ReactNode;
  actions: ReactNode;
  headingLevel?: 1 | 2;
  children?: ReactNode;
}) {
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <Container className="grid gap-8 py-12 pb-20 md:py-20 lg:grid-cols-[1fr_1fr] lg:items-center">
      <div className="order-2 lg:order-1">
        <H className="font-display text-[48px] leading-[0.95] tracking-wide uppercase md:text-[72px]">{title}</H>
        <p className="mt-4 max-w-xl text-[18px] font-bold">{line}</p>
        <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
        {children}
      </div>
      <div className="order-1 overflow-hidden rounded-card border-2 border-navy shadow-hard lg:order-2">
        <Slot id={art} alt={artAlt} />
      </div>
    </Container>
  );
}

export function NotFoundContent({ headingLevel }: { headingLevel?: 1 | 2 }) {
  return (
    <SystemScreen
      art="ART-404"
      artAlt="Illustration: page not found"
      title="Page not found"
      line="This page has floated off. Try one of these instead."
      headingLevel={headingLevel}
      actions={
        <>
          <Button href="/" variant="dark" arrow>Go to home</Button>
          <Button href="/book/" variant="primary">Book tickets</Button>
        </>
      }
    >
      <ul className="mt-8 flex flex-wrap gap-2">
        {[
          { label: "Rides", href: "/rides/" },
          { label: "Tickets and timings", href: "/tickets/" },
          { label: "Plan your visit", href: "/plan-your-visit/" },
          { label: "FAQ", href: "/faq/" },
          { label: "Contact", href: "/contact/" },
        ].map((l) => (
          <li key={l.href}>
            <Button href={l.href} variant="outline" size="sm">{l.label}</Button>
          </li>
        ))}
      </ul>
    </SystemScreen>
  );
}

export function ErrorContent({ onRetry, headingLevel }: { onRetry?: () => void; headingLevel?: 1 | 2 }) {
  return (
    <SystemScreen
      art="ART-payment-failed"
      artAlt="Illustration: something went wrong"
      title="Something went wrong"
      line="This page did not load properly. Nothing you entered was lost or charged. Please try again."
      headingLevel={headingLevel}
      actions={
        <>
          <Button variant="dark" onClick={onRetry} arrow>Try again</Button>
          <Button href="/" variant="outline">Go to home</Button>
          <Button href={site.whatsappHref} variant="whatsapp">WhatsApp us</Button>
        </>
      }
    />
  );
}
