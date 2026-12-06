import type { Metadata } from "next";
import { Container, PageHero } from "@/components/Section";
import { ErrorContent } from "@/components/SystemScreens";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "System screens (preview)",
  description: "Preview of the error, not found, payment failed and park closed screens.",
};

const links = [
  { label: "Page not found", href: "/this-page-does-not-exist/", line: "Any address that does not exist." },
  { label: "Park closed on this date", href: "/book/?date=9", line: "Booking step 1 with a closed day picked." },
  { label: "Payment failed", href: "/book/failed/", line: "Calm retry screen with the hold time placeholder." },
  { label: "Booking confirmed", href: "/book/confirmed/", line: "QR ticket card and its buttons." },
  { label: "No offers live", href: "/offers/", line: "Switch \"Offers live\" off at the top of the page." },
  { label: "No rides match", href: "/rides/", line: "Pick a filter and a height that match nothing." },
];

/** Not linked from the visitor menu. Lets the park review screens that normally only appear on errors. */
export default function StatesPage() {
  return (
    <>
      <PageHero
        title="System screens"
        line="Preview only. These screens normally appear when something goes wrong, so they are gathered here for review."
        crumbs={[{ label: "System screens" }]}
        band="white"
      />
      <Container className="py-10">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href} className="flex flex-col gap-3 rounded-card border-2 border-navy bg-white p-5 shadow-hard-sm">
              <h2 className="text-[19px] font-extrabold">{l.label}</h2>
              <p className="text-[16px] text-muted">{l.line}</p>
              <Button href={l.href} variant="outline" size="sm" arrow className="mt-auto self-start">
                Open
              </Button>
            </li>
          ))}
        </ul>
      </Container>
      <section aria-label="General error screen" className="mt-6 border-y-2 border-dashed border-navy bg-white">
        <p className="mx-auto max-w-content px-4 pt-6 text-[13px] font-extrabold tracking-[0.14em] text-muted uppercase md:px-6 lg:px-8">
          General error screen
        </p>
        <ErrorContent headingLevel={2} />
      </section>
    </>
  );
}
