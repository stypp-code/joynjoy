import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Container, PageHero } from "@/components/Section";
import { Icon } from "@/components/Slot";
import { Button } from "@/components/Button";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { parkWithServices } from "@/lib/structured-data";

// Written out in full here: this is what keeps the code out of a build that has the switch off (lib/online.ts).
const LivePrice = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? dynamic(() => import("@/components/LivePrices").then((m) => m.LivePrice)) : null;

export const metadata: Metadata = publicMetadata("/guest-services/", {
  title: "Guest services",
  description: "Fifteen guest services at Joy n Joyy, from ticketing, lockers and the wrist band to first aid, accessibility and parking.",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={parkWithServices} />
      <PageHero edition="guide"
        title="Guest services"
        highlight="services"
        line="Fifteen ways we look after you, from the gate to the showers."
        crumbs={[{ label: "Plan your visit", href: "/plan-your-visit/" }, { label: "Guest services" }]}
      />
      <Container className="py-12 md:py-16">
        <ul className="service-directory grid grid-cols-1 gap-4 sm:grid-cols-3 xl:grid-cols-5">
          {services.map((s, i) => (
            <li key={s.name} className="flex flex-col gap-3 rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)] transition hover:-translate-y-1">
              <span className={`grid size-12 place-items-center rounded-full text-navy ${["bg-teal/25", "bg-sun/40", "bg-coral/20"][i % 3]}`}>
                <Icon name={s.icon} size={26} />
              </span>
              <h2 className="text-[18px] leading-tight font-extrabold">{s.name}</h2>
              <p className="text-[15px] leading-relaxed text-slate">{s.line}</p>
              {LivePrice && s.prices ? <p className="text-[15px] font-extrabold"><LivePrice kinds={s.prices} /></p> : null}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-4 rounded-card bg-navy p-6 text-white md:flex-row md:items-center md:justify-between">
          <p className="text-[18px] font-extrabold">Need something not on this list? Ask us before you visit.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={site.phoneHref} variant="light">
              Call {site.phone}
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
