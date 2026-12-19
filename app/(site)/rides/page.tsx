import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/Section";
import Image from "next/image";
import { RidesBrowser } from "@/components/RidesBrowser";
import { Button } from "@/components/Button";
import { dryFeatures, dryGames, dryGamesCount } from "@/content/dry-games";

const dryPeek = [dryFeatures[0], dryFeatures[1], dryGames[8], dryGames[10], dryGames[0]];

export const metadata: Metadata = publicMetadata("/rides/", {
  title: "Rides and attractions",
  description:
    "Eight attractions at Joy n Joyy: Water Slide, Wave Pool, Lazy Crazy River, Rain Dance, Swimming Pools, Children's Play Area, and VR Theatre and Dashing Cars coming soon. Height rules for each.",
});

export default function RidesPage() {
  return (
    <>
      <PageHero photo="/assets/attractions/slide-tower.webp"
        title="Rides and attractions"
        highlight="Rides"
        line="Six attractions open, two coming soon. Filter by type or by your child's height."
        crumbs={[{ label: "Rides" }]}
      />
      <Container className="py-12 md:py-16">
        <RidesBrowser />
        <section aria-labelledby="dry-title" className="mt-14 grid gap-6 rounded-card bg-navy p-6 text-white shadow-[0_12px_32px_rgb(11_31_77/0.08)] md:p-8 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 id="dry-title" className="font-splash text-[clamp(30px,6vw,44px)] leading-none uppercase">
              Dry Games & <span className="text-sun">Adventure</span>
            </h2>
            <p className="mt-3 text-[17px] text-white/85">
              {dryGamesCount} more on dry land: zipline, sky cycling, wall climbing, zorbing, the 12D Theatre and more.
            </p>
            <Button href="/dry-games/" arrow className="mt-5">
              See all {dryGamesCount}
            </Button>
          </div>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {dryPeek.map((g, i) => (
              <li key={g.id} className={i > 2 ? "hidden sm:block" : undefined}>
                <div className="relative aspect-square overflow-hidden rounded-tile">
                  <Image src={g.photo} alt="" fill sizes="(min-width: 640px) 120px, 30vw" className="scale-[1.08] object-cover" />
                </div>
                <p className="mt-2 text-[14px] leading-tight font-bold">{g.name}</p>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
