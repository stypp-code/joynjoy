import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { rides, rideBySlug, dressCode, heightRules } from "@/content/rides";
import { ADULT_PRICE, CONCESSION_PRICE, rs } from "@/content/prices";
import { BookCTA, Breadcrumbs, Container, SectionHeading } from "@/components/Section";
import { Video } from "@/components/Video";
import { Slot } from "@/components/Slot";
import { Badge } from "@/components/Chip";
import { Button } from "@/components/Button";
import { RideCard, ThrillMeter } from "@/components/RideCard";
import { RideChecker } from "@/components/RideChecker";
import { KnLine } from "@/components/LangProvider";
import { CheckGlyph, CloseGlyph } from "@/components/glyphs";

export const dynamicParams = false;

export function generateStaticParams() {
  return rides.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/rides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ride = rideBySlug(slug);
  if (!ride) return {};
  return {
    title: ride.name,
    description: `${ride.name} at Joy n Joyy: ${ride.promise} Height: ${ride.height}. Thrill ${ride.thrill} of 5.`,
  };
}

export default async function RidePage({ params }: PageProps<"/rides/[slug]">) {
  const { slug } = await params;
  const ride = rideBySlug(slug);
  if (!ride) notFound();

  const related = rides
    .filter((r) => r.slug !== ride.slug && r.tags.some((t) => ride.tags.includes(t)))
    .concat(rides.filter((r) => r.slug !== ride.slug))
    .filter((r, i, all) => all.findIndex((x) => x.slug === r.slug) === i)
    .slice(0, 3);

  return (
    <>
      <section className="bg-coral pt-6 pb-10 md:pb-14">
        <Container>
          <Breadcrumbs items={[{ label: "Rides", href: "/rides/" }, { label: ride.name }]} />
          <div className="flex flex-wrap items-center gap-3">
            {ride.comingSoon ? <Badge tone="navy">Coming soon</Badge> : <Badge tone="lime">Open now</Badge>}
            <Badge tone="white">{ride.audience}</Badge>
          </div>
          <h1 className="mt-3 font-display text-[48px] leading-[0.95] tracking-wide uppercase md:text-[80px]">{ride.name}</h1>
          <KnLine />
          <p className="mt-2 max-w-2xl text-[19px] font-bold md:text-[21px]">{ride.promise}</p>
        </Container>
      </section>

      <Container className="grid gap-8 py-10 md:py-14 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <div className="space-y-8">
          <div className="relative aspect-video overflow-hidden rounded-card border-2 border-navy bg-navy shadow-hard">
            <Video id={ride.video} poster={ride.art} alt={`First-person view of the ${ride.name}`} label="Ride video: first-person view, 10 to 20 s" />
          </div>
          <div className="overflow-hidden rounded-card border-2 border-navy shadow-hard">
            <Slot id={ride.photo} alt={`Photo of the ${ride.name}`} />
          </div>

          <RideChecker ride={ride} />

          <section aria-labelledby="wear-h" className="rounded-card border-2 border-navy bg-white p-5 shadow-hard md:p-6">
            <h2 id="wear-h" className="font-display text-[28px] leading-none tracking-wide uppercase">What to wear</h2>
            <p className="mt-3 flex items-center gap-2 text-[17px] font-extrabold">
              <CheckGlyph /> {dressCode.wear}
            </p>
            <p className="mt-4 text-[15px] font-extrabold text-muted">Not allowed in the water</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {dressCode.notAllowed.map((d) => (
                <li key={d} className="inline-flex items-center gap-1 rounded-full border-2 border-navy bg-ground px-3 py-1 text-[14px] font-bold">
                  <CloseGlyph className="size-4" /> {d}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="safety-h" className="rounded-card border-2 border-navy bg-white p-5 shadow-hard md:p-6">
            <h2 id="safety-h" className="font-display text-[28px] leading-none tracking-wide uppercase">Safety notes</h2>
            <ul className="mt-3 space-y-2 text-[17px]">
              {heightRules.map((r) => (
                <li key={r} className="flex gap-2">
                  <CheckGlyph className="mt-1" /> {r}
                </li>
              ))}
              <li className="flex gap-2">
                <CheckGlyph className="mt-1" />
                <span className="rounded bg-sun/45 px-1 font-bold">[RIDE SAFETY NOTES: park to supply]</span>
              </li>
            </ul>
          </section>
        </div>

        {/* Sticky facts and Book ticket */}
        <aside className="lg:sticky lg:top-28" aria-label="Ride facts">
          <div className="rounded-card border-2 border-navy bg-white p-5 shadow-hard md:p-6">
            <dl className="divide-y-2 divide-navy/10">
              <div className="pb-4">
                <dt className="text-[14px] font-extrabold text-muted">Thrill</dt>
                <dd className="mt-1">
                  <ThrillMeter level={ride.thrill} />
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[14px] font-extrabold text-muted">Height</dt>
                <dd className="font-display text-[30px] leading-tight tracking-wide uppercase">{ride.height}</dd>
              </div>
              <div className="py-4">
                <dt className="text-[14px] font-extrabold text-muted">Age</dt>
                <dd className="text-[18px] font-extrabold">{ride.age}</dd>
              </div>
              <div className="pt-4">
                <dt className="text-[14px] font-extrabold text-muted">Day ticket</dt>
                <dd className="text-[18px] font-extrabold">
                  Adult {rs(ADULT_PRICE)} · Child {rs(CONCESSION_PRICE)}
                </dd>
              </div>
            </dl>
            <Button href="/book/" size="lg" arrow className="mt-5 w-full">
              Book ticket
            </Button>
            <p className="mt-3 text-[14px] text-muted">One ticket covers every open attraction for the day.</p>
          </div>
        </aside>
      </Container>

      <section aria-labelledby="related-h" className="pb-20">
        <Container>
          <SectionHeading id="related-h" title="You might also like" />
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <RideCard key={r.slug} ride={r} />
            ))}
          </div>
        </Container>
      </section>
      <BookCTA />
    </>
  );
}
