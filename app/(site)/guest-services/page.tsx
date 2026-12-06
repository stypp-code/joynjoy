import type { Metadata } from "next";
import { BookCTA, Container, PageHero } from "@/components/Section";
import { Icon } from "@/components/Slot";
import { Button } from "@/components/Button";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Guest services",
  description: "Fifteen guest services at Joy n Joyy, from ticketing and lockers to first aid, accessibility and free parking.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Guest services"
        line="Fifteen ways we look after you, from the gate to the showers."
        crumbs={[{ label: "Plan your visit", href: "/plan-your-visit/" }, { label: "Guest services" }]}
        band="aqua"
      />
      <Container className="py-10 pb-20 md:py-14 md:pb-24">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.map((s) => (
            <li key={s.name} className="flex flex-col gap-3 rounded-card border-2 border-navy bg-white p-5 shadow-hard transition hover:-translate-y-1">
              <Icon name={s.icon} size={56} />
              <h2 className="text-[18px] leading-tight font-extrabold">{s.name}</h2>
              <p className="text-[15px] text-muted">
                {s.line.split(/(\[[^\]]+\])/).map((part, i) =>
                  part.startsWith("[") ? <span key={i} className="rounded bg-sun/45 px-1 font-bold text-navy">{part}</span> : part,
                )}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-4 rounded-card border-2 border-navy bg-lime p-5 md:flex-row md:items-center md:justify-between">
          <p className="text-[18px] font-extrabold">Need something not on this list? Ask us before you visit.</p>
          <div className="flex flex-wrap gap-3">
            <Button href={site.whatsappHref} variant="outline">WhatsApp us</Button>
            <Button href={site.phoneHref} variant="outline">Call {site.phone}</Button>
          </div>
        </div>
      </Container>
      <BookCTA />
    </>
  );
}
