import type { ReactNode } from "react";
import { Container, PageHero } from "./Section";
import { Button } from "./Button";
import { site } from "@/content/site";

/** Shared frame for the 404 and general error screens: the navy page top, calm words and a few ways on. */
export function SystemScreen({
  title,
  highlight,
  line,
  actions,
  children,
}: {
  title: string;
  highlight?: string;
  line: ReactNode;
  actions: ReactNode;
  children?: ReactNode;
}) {
  return (
    <>
      <PageHero title={title} highlight={highlight} line={line} crumbs={[{ label: title }]}>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>
      </PageHero>
      {children ? <Container className="py-12 md:py-16">{children}</Container> : <div className="h-12 md:h-16" />}
    </>
  );
}

export function NotFoundContent() {
  return (
    <SystemScreen
      title="Page not found"
      highlight="not found"
      line="This page has floated off. Try one of these instead."
      actions={
        <>
          <Button href="/book/" arrow>
            Book tickets
          </Button>
          <Button href="/" variant="light">
            Go to home
          </Button>
        </>
      }
    >
      <ul className="flex flex-wrap gap-2">
        {[
          { label: "Rides", href: "/rides/" },
          { label: "Tickets and timings", href: "/tickets/" },
          { label: "Plan your visit", href: "/plan-your-visit/" },
          { label: "FAQ", href: "/faq/" },
          { label: "Contact", href: "/contact/" },
        ].map((l) => (
          <li key={l.href}>
            <Button href={l.href} variant="outline" size="sm">
              {l.label}
            </Button>
          </li>
        ))}
      </ul>
    </SystemScreen>
  );
}

export function ErrorContent({ onRetry }: { onRetry?: () => void }) {
  return (
    <SystemScreen
      title="Something went wrong"
      highlight="wrong"
      line="This page did not load properly. Nothing you entered was lost or charged. Please try again."
      actions={
        <>
          <Button onClick={onRetry} arrow>
            Try again
          </Button>
          <Button href="/" variant="light">
            Go to home
          </Button>
          <Button href={site.whatsappHref} variant="whatsapp">
            WhatsApp us
          </Button>
        </>
      }
    />
  );
}
