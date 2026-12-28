import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import Image from "next/image";
import { Container, PageHero, SectionHeading } from "@/components/Section";
import { Tabs } from "@/components/Tabs";
import { Accordion } from "@/components/Accordion";
import { Icon } from "@/components/Slot";
import { Button } from "@/components/Button";
import { CareersList } from "@/components/CareersList";
import { greenDesign, greenTopics } from "@/content/green-design";
import { careersEmail, careersIntro, jobCount, jobTeams } from "@/content/jobs";
import { site } from "@/content/site";
import { rides } from "@/content/rides";
import { services } from "@/content/services";

export const metadata: Metadata = publicMetadata("/about/", {
  title: "About us",
  description:
    "North Kanara's first water park, at Mavinakurva near Honnavar. Read about the park, Atharva Adventures and Resorts Pvt. Ltd. and open jobs.",
});

// Single attractions only: the two ride groups are not counted.
const openRides = rides.filter((r) => !r.comingSoon && !r.askTeam).length;
const soonRides = rides.filter((r) => r.comingSoon).length;

const facts = [
  { icon: "open-sign", big: "All year", line: "Open every season" },
  { icon: "water-slide", big: `${openRides} + ${soonRides}`, line: `${openRides} attractions open, ${soonRides} coming soon` },
  { icon: "help-ring", big: String(services.length), line: "Guest services" },
  { icon: "map-pin", big: "2.5 km", line: "From Honnavar" },
];

const gallery = [
  { src: "/images/photos/01-castle-entrance-gate.jpg", alt: "The castle entrance gate" },
  { src: "/images/photos/14-wave-pool.jpg", alt: "The wave pool" },
  { src: "/images/photos/11-lazy-crazy-river.jpg", alt: "The Lazy Crazy River" },
  { src: "/images/photos/15-rain-dance.jpg", alt: "The rain dance" },
  { src: "/images/photos/30-resort-exterior.jpg", alt: "The resort" },
];

const shadow = "shadow-[0_12px_32px_rgb(11_31_77/0.08)]";

export default function AboutPage() {
  const park = (
    <>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="text-[20px] leading-snug font-bold md:text-[24px]">
            Joy n Joyy is North Kanara&rsquo;s first water park, at Mavinakurva near Honnavar, Karnataka, on the Sharavati river.
          </p>
          <p className="mt-4 text-[17px]">{site.venture} It is open all year.</p>
          <p className="mt-4 text-[16px] text-slate">{site.address}</p>
        </div>
        <div className={`relative aspect-[4/3] overflow-hidden rounded-card ${shadow}`}>
          <Image src={gallery[0].src} alt={gallery[0].alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {facts.map((f) => (
          <li key={f.line} className={`flex flex-col gap-2 rounded-card bg-white p-4 ${shadow}`}>
            <span className="grid size-11 place-items-center rounded-full bg-teal/25 text-navy">
              <Icon name={f.icon} size={24} />
            </span>
            <span className="font-splash text-[clamp(24px,7.6vw,32px)] leading-none whitespace-nowrap">{f.big}</span>
            <span className="text-[15px] font-bold">{f.line}</span>
          </li>
        ))}
      </ul>

      <section aria-labelledby="gallery" className="mt-14">
        <SectionHeading id="gallery" title="Gallery" line="Photos from the park." />
        <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {gallery.slice(1).map((g, i) => (
            <li key={g.src} className={i === 0 ? "col-span-2 row-span-2" : i === gallery.length - 2 ? "col-span-2" : undefined}>
              <div className={`relative h-full overflow-hidden rounded-card ${i === 0 ? "aspect-[4/3]" : "aspect-[4/3] lg:aspect-auto lg:min-h-[140px]"}`}>
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );

  const careers = (
    <>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-splash text-[clamp(30px,6vw,44px)] leading-none uppercase">Work with us</h2>
          <p className="mt-3 max-w-2xl text-[17px]">{careersIntro}</p>
          <p className="mt-2 text-[16px] font-extrabold">{jobCount} open positions in {jobTeams.length} teams.</p>
        </div>
        <Button href={`mailto:${careersEmail}?subject=${encodeURIComponent("Job application")}`} variant="ghost">
          Or email your CV to {careersEmail}
        </Button>
      </div>
      <CareersList />
    </>
  );

  const green = (
    <section id="green-design" aria-labelledby="green-design-title" className="scroll-mt-28">
      <SectionHeading id="green-design-title" title={greenDesign.title} line={greenDesign.intro} />
      <Accordion
        items={greenTopics.map((t) => ({
          id: t.id,
          title: t.title,
          body: (
            <div className="grid gap-4">
              {t.intro?.map((p) => <p key={p}>{p}</p>)}
              {t.points?.map((p) => (
                <div key={p.title}>
                  <h4 className="font-extrabold">{p.title}</h4>
                  <p className="mt-1">{p.text}</p>
                </div>
              ))}
              {t.list && <ul className="grid list-disc gap-2 pl-5">{t.list.map((x) => <li key={x}>{x}</li>)}</ul>}
            </div>
          ),
        }))}
      />
      <p className="mt-8 text-[17px]">{greenDesign.contact}</p>
      <Button href="/contact/" variant="outline" className="mt-4">Contact us</Button>
    </section>
  );

  return (
    <>
      <PageHero edition="park" photo="/assets/attractions/castle-entrance.webp" photoPosition="50% 62%"
        title="About us"
        highlight="us"
        line="A water park on the Sharavati river, built for families, schools and teams from the coast and beyond."
        crumbs={[{ label: "About us" }]}
      />
      <Container className="py-12 md:py-16">
        <Tabs
          label="About sections"
          syncHash
          tabs={[
            { id: "the-park", label: "The park", content: park },
            { id: "careers", label: "Careers", content: careers },
            { id: "green-design", label: "Green design", content: green },
          ]}
        />
      </Container>
    </>
  );
}
