import type { Metadata } from "next";
import { BookCTA, Container, PageHero, SectionHeading } from "@/components/Section";
import { Tabs } from "@/components/Tabs";
import { Slot, Icon } from "@/components/Slot";
import { Button } from "@/components/Button";
import { CareersList } from "@/components/CareersList";
import { site } from "@/content/site";
import { rides } from "@/content/rides";
import { services } from "@/content/services";
import { dining } from "@/content/dining";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Joy n Joyy is North Kanara's first water park, at Mavinakurva near Honnavar on the Sharavati river. Meet the team, see green design plans and open jobs.",
};

const openRides = rides.filter((r) => !r.comingSoon).length;
const soonRides = rides.length - openRides;

const facts = [
  { icon: "open-sign", big: "All year", line: "Open every season" },
  { icon: "water-slide", big: `${openRides} + ${soonRides}`, line: `${openRides} attractions open, ${soonRides} coming soon` },
  { icon: "help-ring", big: String(services.length), line: "Guest services" },
  { icon: "veg-plate", big: String(dining.length), line: "Places to eat" },
  { icon: "map-pin", big: "2.5 km", line: "From Honnavar" },
];

function Placeholder({ label, children }: { label: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-card border-2 border-dashed border-navy bg-white p-5 md:p-6">
      <p className="text-[17px]">
        <span className="rounded bg-sun/45 px-1 font-bold">{label}</span>
      </p>
      {children}
    </div>
  );
}

export default function AboutPage() {
  const park = (
    <>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="text-[20px] leading-snug font-bold md:text-[24px]">
            Joy n Joyy is North Kanara&rsquo;s first water park, at Mavinakurva near Honnavar, Karnataka, on the Sharavati river.
          </p>
          <p className="mt-4 text-[17px]">It is run by {site.company} It is open all year.</p>
          <p className="mt-4 text-[16px] text-muted">{site.address}</p>
        </div>
        <div className="overflow-hidden rounded-card border-2 border-navy shadow-hard">
          <Slot id="PHOTO-gallery-01" alt="The park from the river side" />
        </div>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {facts.map((f) => (
          <li key={f.line} className="flex flex-col gap-2 rounded-card border-2 border-navy bg-white p-4 shadow-hard-sm">
            <Icon name={f.icon} size={40} />
            <span className="font-display text-[34px] leading-none">{f.big}</span>
            <span className="text-[15px] font-bold">{f.line}</span>
          </li>
        ))}
      </ul>

      <section aria-labelledby="team" className="mt-14">
        <SectionHeading id="team" title="The team" line="Six people behind the park. Real photos and names go in when the team approves them." />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {["01", "02", "03", "04", "05", "06"].map((n) => (
            <li key={n} className="overflow-hidden rounded-card border-2 border-navy bg-white shadow-hard-sm">
              <div className="border-b-2 border-navy">
                <Slot id={`PHOTO-team-${n}`} alt="Team member photo" />
              </div>
              <div className="p-3">
                <p className="text-[16px] font-extrabold">[NAME]</p>
                <p className="text-[14px] text-muted">[ROLE]</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="gallery" className="mt-14">
        <SectionHeading id="gallery" title="Gallery" line="Real photos of the park, added when the park sends them." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["02", "03", "04", "05"].map((n, i) => (
            <li key={n} className={i === 0 ? "sm:col-span-2 sm:row-span-2" : undefined}>
              <div className="h-full overflow-hidden rounded-card border-2 border-navy">
                <Slot id={`PHOTO-gallery-${n}`} alt={`Park photo ${n}`} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );

  const green = (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <div>
        <h2 className="font-display text-[34px] leading-none tracking-wide uppercase md:text-[44px]">Green design</h2>
        <p className="mt-4 text-[17px]">
          How the park is built to save water and energy, and to sit lightly by the Sharavati river.
        </p>
      </div>
      <Placeholder label="[GREEN DESIGN DETAILS: park to supply]">
        <p className="mt-3 text-[15px] text-muted">
          Replace this with what the park actually does, for example how pool water is treated and reused. Nothing is filled in until the park confirms it.
        </p>
      </Placeholder>
    </div>
  );

  const environment = (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <div>
        <h2 className="font-display text-[34px] leading-none tracking-wide uppercase md:text-[44px]">Environment</h2>
        <p className="mt-4 text-[17px]">The park&rsquo;s environmental and occupational health and safety policy, in short.</p>
        <Button href="/policies/environmental-health-and-safety/" variant="outline" className="mt-5" arrow>
          Read the full policy
        </Button>
      </div>
      <Placeholder label="[ENVIRONMENT POLICY SUMMARY: park to supply]" />
    </div>
  );

  const careers = (
    <>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-[34px] leading-none tracking-wide uppercase md:text-[44px]">Work with us</h2>
          <p className="mt-3 max-w-2xl text-[17px]">Open roles by team. Every job is at the park in Mavinakurva, Honnavar.</p>
        </div>
        <Button href={`mailto:${site.email}`} variant="ghost">
          Or email {site.email}
        </Button>
      </div>
      <CareersList />
    </>
  );

  return (
    <>
      <PageHero
        title="About us"
        line="A water park on the Sharavati river, built for families, schools and teams from the coast and beyond."
        crumbs={[{ label: "About us" }]}
        band="coral"
      />
      <Container className="py-10 pb-20 md:py-14 md:pb-24">
        <Tabs
          label="About sections"
          syncHash
          tabs={[
            { id: "the-park", label: "The park", content: park },
            { id: "green-design", label: "Green design", content: green },
            { id: "environment", label: "Environment", content: environment },
            { id: "careers", label: "Careers", content: careers },
          ]}
        />
      </Container>
      <BookCTA />
    </>
  );
}
