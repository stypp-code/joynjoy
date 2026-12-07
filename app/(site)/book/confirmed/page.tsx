import type { Metadata } from "next";
import { Container, PageHero } from "@/components/Section";
import { Button } from "@/components/Button";
import { CheckGlyph } from "@/components/glyphs";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Booking sent",
  description: "Your Joy n Joyy booking request is ready in WhatsApp.",
  robots: { index: false },
};

const steps = [
  "Press send in WhatsApp. Your booking request goes to the park's team.",
  "Our team replies there to confirm your tickets and how to pay.",
  "Bring a valid photo ID. Senior citizens: a photo ID with age proof.",
];

export default function ConfirmedPage() {
  return (
    <>
      <PageHero title="Almost there" highlight="there" line="Your booking request is ready in WhatsApp." crumbs={[{ label: "Book", href: "/book/" }, { label: "Sent" }]} />
      <Container className="grid gap-8 py-12 md:py-16 lg:grid-cols-[1fr_400px] lg:items-start">
        <ol className="grid gap-4">
          {steps.map((s, i) => (
            <li key={s} className="flex items-start gap-4 rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)]">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sun font-splash text-[22px]">{i + 1}</span>
              <p className="pt-2 text-[17px] leading-relaxed font-bold">{s}</p>
            </li>
          ))}
        </ol>
        <aside className="rounded-card bg-navy p-6 text-white">
          <p className="flex items-center gap-2 font-splash text-[26px] uppercase">
            <CheckGlyph className="text-sun" /> WhatsApp did not open?
          </p>
          <p className="mt-2 text-[16px] text-white/85">Message or call us and we book it for you.</p>
          <div className="mt-5 grid gap-3">
            <Button href={site.whatsappHref} variant="whatsapp">
              Open WhatsApp
            </Button>
            <Button href={site.phoneHref} variant="light">
              Call {site.phone}
            </Button>
            <Button href="/" variant="ghost" className="text-white">
              Back to home
            </Button>
          </div>
        </aside>
      </Container>
    </>
  );
}
