import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import Image from "next/image";
import { Container, PageHero } from "@/components/Section";
import { Button } from "@/components/Button";
import { dryFeatures, dryGames, dryGamesCount, type DryGame } from "@/content/dry-games";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { dryGamesData } from "@/lib/structured-data";

export const metadata: Metadata = publicMetadata("/dry-games/", {
  title: "Dry Games & Adventure",
  description: `${dryGamesCount} dry games and adventures at Joy n Joyy, Honnavar: zipline, sky cycling, 12D Theatre, wall climbing, zorbing, trampolines and more.`,
});

const shadow = "shadow-[0_12px_32px_rgb(11_31_77/0.08)]";
// The brochure crops have rounded corners on a blue ground: a small zoom keeps those corners out of view.
const photoClass = "scale-[1.08] object-cover transition-transform duration-500 group-hover:scale-[1.14]";

function GameCard({ g }: { g: DryGame }) {
  return (
    <li className={`group overflow-hidden rounded-card bg-white ${shadow}`}>
      <div className="relative aspect-square overflow-hidden">
        <Image src={g.photo} alt={g.alt} fill sizes="(min-width: 1024px) 230px, (min-width: 640px) 30vw, 45vw" className={photoClass} />
      </div>
      <p className="px-4 py-3.5 text-[16px] leading-snug font-extrabold md:text-[17px]">{g.name}</p>
    </li>
  );
}

export default function DryGamesPage() {
  return (
    <>
      <JsonLd data={dryGamesData} />
      <PageHero edition="adventure" photo="/images/photos/220-dry-zipline.jpg"
        title="Dry Games & Adventure"
        highlight="Adventure"
        line={`${dryGamesCount} games and adventures on dry land, from the zipline and sky cycling to the 12D Theatre.`}
        crumbs={[{ label: "Rides", href: "/rides/" }, { label: "Dry Games & Adventure" }]}
      />
      <Container className="py-12 md:py-16">
        <h2 className="sr-only">The big adventures</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {dryFeatures.map((g) => (
            <li key={g.id} className={`group grid overflow-hidden rounded-card bg-navy text-white sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2 ${shadow}`}>
              <div className="relative aspect-[366/231] overflow-hidden">
                <Image src={g.photo} alt={g.alt} fill sizes="(min-width: 640px) 366px, 100vw" className={g.id === "zipline" ? "zipline-crop object-cover" : photoClass} />
              </div>
              <div className="flex flex-col justify-center gap-2 p-5 md:p-6">
                <h3 className="font-splash text-[34px] leading-none uppercase md:text-[40px]">{g.name}</h3>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 font-splash text-[clamp(30px,6vw,44px)] leading-none uppercase">
          Games, climbs and more
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
          {dryGames.map((g) => (
            <GameCard key={g.id} g={g} />
          ))}
        </ul>

        <div className={`mt-12 flex flex-col gap-4 rounded-card bg-navy p-6 text-white md:flex-row md:items-center md:justify-between md:p-8 ${shadow}`}>
          <div>
            <p className="font-splash text-[28px] leading-none uppercase md:text-[34px]">
              Make a day of it <span className="text-sun">wet and dry</span>
            </p>
            <p className="mt-2 text-[16px] text-white/85">
              Some attractions are charged separately from the entry ticket. Ask our team:{" "}
              <a href={site.phoneHref} className="font-extrabold whitespace-nowrap text-white underline underline-offset-4">
                {site.phone}
              </a>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/book/" arrow>
              Book tickets
            </Button>
            <Button href="/rides/" variant="light">
              See the water rides
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
