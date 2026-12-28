import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { rides, rideBySlug, dressCode, heightRules } from "@/content/rides";
import { ADULT_PRICE, CONCESSION_PRICE, inr } from "@/content/prices";
import { Container, PageHero, SectionHeading } from "@/components/Section";
import { imageFor } from "@/lib/assets";
import { Badge } from "@/components/Chip";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { rideData } from "@/lib/structured-data";
import { RideCard, ThrillMeter } from "@/components/RideCard";
import { RideChecker } from "@/components/RideChecker";
import { CheckGlyph, CloseGlyph } from "@/components/glyphs";

// Written out in full here: this is what keeps the code out of a build that has the switch off (lib/online.ts).
const LivePrice = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? dynamic(() => import("@/components/LivePrices").then((m) => m.LivePrice)) : null;

export const dynamicParams = false;

export function generateStaticParams() {
  return rides.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/rides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ride = rideBySlug(slug);
  if (!ride) return {};
  return publicMetadata(`/rides/${slug}/`, {
    title: ride.name,
    description: `${ride.name} at Joy n Joyy: ${ride.promise} Height: ${ride.height}.`,
  });
}

const shadow = "shadow-[0_12px_32px_rgb(11_31_77/0.08)]";

export default async function RidePage({ params }: PageProps<"/rides/[slug]">) {
  const { slug } = await params;
  const ride = rideBySlug(slug);
  if (!ride) notFound();

  // The ride groups are not suggested here: they would push out rides these pages already show.
  const single = rides.filter((r) => !r.askTeam);
  const related = single
    .filter((r) => r.slug !== ride.slug && r.tags.some((t) => ride.tags.includes(t)))
    .concat(single.filter((r) => r.slug !== ride.slug))
    .filter((r, i, all) => all.findIndex((x) => x.slug === r.slug) === i)
    .slice(0, 3);

  return (
    <>
      {ride.comingSoon ? null : <JsonLd data={rideData(ride)} />}
      <PageHero edition="water"
        photo={imageFor(ride.art) ?? imageFor(ride.photo)}
        photoAlt={ride.photoAlt}
        title={ride.name}
        line={ride.promise}
        crumbs={[{ label: "Rides", href: "/rides/" }, { label: ride.name }]}
      >
        <div className="flex flex-wrap items-center gap-2">
          {ride.comingSoon ? <Badge tone="coral">Coming soon</Badge> : ride.askTeam ? null : <Badge tone="aqua">Open now</Badge>}
          <Badge tone="white">{ride.audience}</Badge>
        </div>
      </PageHero>

      <Container className="grid gap-8 py-12 md:py-16 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <div className="min-w-0 space-y-8">
          <RideChecker ride={ride} />

          <section aria-labelledby="wear-h" className={`rounded-card bg-white p-5 md:p-6 ${shadow}`}>
            <h2 id="wear-h" className="font-splash text-[28px] leading-none uppercase">What to wear</h2>
            <p className="mt-3 flex items-start gap-2 text-[17px] leading-relaxed font-bold">
              <CheckGlyph className="mt-1 text-teal" /> {dressCode.wear}
            </p>
            <p className="mt-4 text-[15px] font-extrabold text-slate">Not allowed in the water</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {dressCode.notAllowed.map((d) => (
                <li key={d} className="inline-flex items-center gap-1 rounded-full bg-coral/15 px-3 py-1 text-[14px] font-bold">
                  <CloseGlyph className="size-4 text-coral" /> {d}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="safety-h" className={`rounded-card bg-white p-5 md:p-6 ${shadow}`}>
            <h2 id="safety-h" className="font-splash text-[28px] leading-none uppercase">Good to know</h2>
            <ul className="mt-3 space-y-2 text-[17px] leading-relaxed">
              <li className="flex gap-2">
                <CheckGlyph className="mt-1 text-teal" /> {ride.askTeam ? `${ride.name}: ask our team about heights and ages before you ride.` : <>{ride.name}: {ride.height.toLowerCase()}. {ride.age}.</>}
              </li>
              {heightRules.map((r) => (
                <li key={r} className="flex gap-2">
                  <CheckGlyph className="mt-1 text-teal" /> {r}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28" aria-label="Ride facts">
          <div className={`rounded-card bg-white p-5 md:p-6 ${shadow}`}>
            <dl className="divide-y divide-navy/10">
              {ride.thrill ? (
                <div className="pb-4">
                  <dt className="text-[14px] font-extrabold text-slate">Thrill</dt>
                  <dd className="mt-1">
                    <ThrillMeter level={ride.thrill} />
                  </dd>
                </div>
              ) : null}
              <div className="py-4 first:pt-0">
                <dt className="text-[14px] font-extrabold text-slate">Height</dt>
                <dd className="font-splash text-[28px] leading-tight uppercase">{ride.height}</dd>
              </div>
              <div className="py-4">
                <dt className="text-[14px] font-extrabold text-slate">Who can ride</dt>
                <dd className="text-[18px] font-extrabold">{ride.age}</dd>
              </div>
              <div className="pt-4">
                <dt className="text-[14px] font-extrabold text-slate">Day ticket</dt>
                <dd className="text-[18px] font-extrabold">
                  {LivePrice ? <LivePrice kinds={["adult", "child"]} named /> : <>Adult {inr(ADULT_PRICE)} · Child {inr(CONCESSION_PRICE)}</>}
                </dd>
              </div>
            </dl>
            <Button href="/book/" size="lg" arrow className="mt-5 w-full">
              Book tickets
            </Button>
            <p className="mt-3 text-[14px] text-slate">One ticket covers every open attraction for the day.</p>
          </div>
        </aside>
      </Container>

      <section aria-labelledby="related-h" className="pb-16 md:pb-20">
        <Container>
          <SectionHeading id="related-h" title="You might also like" />
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <RideCard key={r.slug} ride={r} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
