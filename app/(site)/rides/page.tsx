import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { Breadcrumbs, Container } from "@/components/Section";
import Image from "next/image";
import { RidesBrowser } from "@/components/RidesBrowser";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { openRidesData } from "@/lib/structured-data";
import { dryFeatures, dryGames, dryGamesCount } from "@/content/dry-games";

import "./rides.css";

const dryPeek = [dryFeatures[0], dryFeatures[1], dryGames[8], dryGames[10], dryGames[0]];

export const metadata: Metadata = publicMetadata("/rides/", {
  title: "Rides and attractions",
  description:
    "Eight attractions at Joy n Joyy: Water Slide, Wave Pool, Lazy Crazy River, Rain Dance, Swimming Pools, Children's Play Area, and VR Theatre and Dashing Cars coming soon. Height rules for each.",
});

export default function RidesPage() {
  return (
    <>
      <JsonLd data={openRidesData()} />
      <header className="ride-mast">
        <Container className="ride-mast-inner">
          <Breadcrumbs items={[{ label: "Rides" }]} />
          <h1>Rides &amp; <span>attractions</span></h1>
          <p>Find your thrill, from the water slide to the lazy river.</p>
          <div aria-hidden="true" className="ride-mast-art">
            <Image src="/assets/water-effects/blue-splash-swoosh.webp" alt="" fill sizes="(min-width: 768px) 260px, 0px" />
            <Image src="/assets/pool-accessories/illustrated-yellow-ring.webp" alt="" fill sizes="(min-width: 768px) 160px, 0px" />
          </div>
        </Container>
      </header>
      <Container className="ride-directory">
        <RidesBrowser />
        <section aria-labelledby="dry-title" className="dry-feature mt-10 grid gap-6 rounded-card p-6 shadow-[0_12px_32px_rgb(11_31_77/0.08)] md:p-8 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <h2 id="dry-title" className="font-splash text-[clamp(30px,6vw,44px)] leading-none uppercase">
              Dry games &amp; adventure
            </h2>
            <p className="mt-3 text-[17px]">
              Try ziplining, sky cycling or the 12D Theatre.
            </p>
            <Button href="/dry-games/" arrow className="mt-5">
              Explore {dryGamesCount} dry games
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
