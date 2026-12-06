import type { Metadata } from "next";
import Link from "next/link";
import { Video } from "@/components/Video";
import { BookingCard, LiveChips } from "@/components/BookingCard";
import { HomeRides } from "@/components/home/HomeRides";
import { StickyPriceBar } from "@/components/home/StickyPriceBar";
import { Container, SectionHeading, BookCTA, SwipeRow } from "@/components/Section";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Chip";
import { PriceLadder, SeasonTable } from "@/components/PriceLadder";
import { OfferCard } from "@/components/OfferCard";
import { ReelTile } from "@/components/ReelTile";
import { Icon, Slot } from "@/components/Slot";
import { ParkMap } from "@/components/ParkMap";
import { DestinationCard, DiningCard, PickupNote, RouteCards, ShopCard } from "@/components/Cards";
import { QuoteCard, RatingSlot } from "@/components/QuoteCard";
import { Accordion } from "@/components/Accordion";
import { KnLine } from "@/components/LangProvider";
import { Wave } from "@/components/glyphs";
import { offers } from "@/content/offers";
import { reels, preOpeningQuotes } from "@/content/stories";
import { dining, outsideFoodNote } from "@/content/dining";
import { shopGroups } from "@/content/shop";
import { destinations } from "@/content/destinations";
import { faqs, homeFaqIds } from "@/content/faq";
import { rainPolicy } from "@/content/seasons";

export const metadata: Metadata = {
  title: { absolute: "Joy n Joyy Water Park, Honnavar | Ride the wave of excitement" },
  description:
    "North Kanara's first water park on the Sharavati river, 2.5 km from Honnavar. Slides, a wave pool and a lazy river. Adult Rs 789, child Rs 636. Open all year.",
};

const joys = [
  { id: "family", title: "Family Joy", line: "Slides for the brave, a lazy river for everyone else, and a play area for the little ones.", href: "/book/", cta: "Book a family day", art: "ART-joy-family" },
  { id: "campus", title: "Campus Joy", line: "Group rates for schools and colleges, in four tiers by group size.", href: "/packages/#schools", cta: "See school packages", art: "ART-joy-campus" },
  { id: "corporate", title: "Corporate Joy", line: "Team days out with three packages built for companies.", href: "/packages/#corporate", cta: "See corporate packages", art: "ART-joy-corporate" },
];

const planTiles = [
  { icon: "swimsuit", title: "What to wear", body: "Nylon or Lycra swimwear. No jeans, sarees or school uniforms in the water.", href: "/policies/dress-code/" },
  { icon: "locker", title: "Lockers and wrist band", body: "Lockers, changing rooms and showers inside. Prices: [YOUR PRICES].", href: "/plan-your-visit/#lockers" },
  { icon: "rain-cloud", title: "If it rains", body: rainPolicy.short, href: "/plan-your-visit/#rain" },
  { icon: "height-ruler", title: "Kids and height", body: "Under 12s need an adult in every water ride. Life jackets are free.", href: "/plan-your-visit/#height" },
];

export default function HomePage() {
  const homeFaqs = homeFaqIds.map((id) => faqs.find((f) => f.id === id)!);
  return (
    <>
      {/* 3. Hero */}
      <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 hidden md:block">
          <Video
            id="VIDEO-hero-desktop"
            poster="ART-hero-poster"
            alt="A guest's reaction as the slide drops"
            label="Hero video: a guest's reaction as the slide drops, muted loop"
            controlsClassName="bottom-36"
            priority
          />
        </div>
        <div className="absolute inset-0 md:hidden">
          <Video
            id="VIDEO-hero-phone"
            poster="ART-hero-poster"
            alt="A guest's reaction as the slide drops"
            label="Hero video (phone, 9:16)"
            controlsClassName="bottom-auto top-4 right-4"
          />
        </div>
        <div aria-hidden className="absolute inset-0 bg-navy/55" />
        <Container className="relative z-10 flex min-h-[640px] flex-col justify-end pt-24 pb-40 md:min-h-[720px] md:justify-center md:pt-16 md:pb-48">
          <div className="max-w-3xl">
            <Badge tone="lime">North Kanara&apos;s first water park</Badge>
            <h1
              id="hero-title"
              className="mt-4 font-display text-[56px] leading-[0.92] tracking-wide text-sun uppercase text-shadow-hard sm:text-[72px] md:text-[96px] xl:text-[112px]"
            >
              Ride the wave of excitement!
            </h1>
            <KnLine className="text-white" />
            <p className="mt-4 max-w-xl text-[18px] font-bold md:text-[21px]">
              Slides, a wave pool and a lazy river on the Sharavati river, 2.5 km from Honnavar.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/book/" size="lg" arrow>
                Buy tickets
              </Button>
              <Button href="#reels" variant="light" size="lg">
                Watch the fun
              </Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Good to know">
              {["Open all year", "Free parking", "Lockers and showers", "Honnavar 2.5 km"].map((c) => (
                <li key={c}>
                  <Badge tone="white">{c}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 4. Quick booking, overlapping the hero */}
      <div className="relative z-20 -mt-28 md:-mt-32">
        <Container>
          <BookingCard />
          <LiveChips className="mt-4" />
        </Container>
      </div>

      {/* 5 to 7 */}
      <HomeRides />

      {/* 8. Tickets night band */}
      <section aria-labelledby="tickets-h" className="relative bg-navy pt-10 pb-20 text-white md:pt-14">
        <Wave className="absolute -top-6 left-0 text-navy md:-top-10" />
        <Container>
          <SectionHeading
            id="tickets-h"
            dark
            eyebrow="Tickets and timings"
            title="One price list. No surprises."
            line="Pay the same online and at the gate. Under 12s need an adult in every water ride."
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div>
              <PriceLadder compact />
              <p className="mt-6 flex items-start gap-3 rounded-card border-2 border-aqua p-4 text-[16px]">
                <Icon name="rain-cloud" size={32} />
                <span>
                  <span className="font-extrabold">Rain?</span> Weekends stay open in the rain. Online tickets can be rescheduled free.
                </span>
              </p>
            </div>
            <div>
              <SeasonTable dark />
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/book/" size="lg" arrow>
                  Book now
                </Button>
                <Button href="/packages/" variant="light" size="lg">
                  See time passes
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. Offers band */}
      <section aria-labelledby="offers-h" className="relative bg-sun pt-10 pb-14 md:pt-14">
        <Wave className="absolute -top-6 left-0 text-sun md:-top-10" />
        <Container>
          <SectionHeading
            id="offers-h"
            eyebrow="Offers for every crew"
            title="Deals for your group"
            line="Swipe to find yours. Each offer shows who it is for, the dates and the terms."
            action={
              <Button href="/offers/" variant="dark" arrow>
                All offers
              </Button>
            }
            className="[&_p:first-child]:text-navy"
          />
          <SwipeRow label="Offers">
            {offers.map((o) => (
              <div key={o.id} className="w-[84%] shrink-0 snap-start sm:w-[340px]">
                <OfferCard offer={o} onBand="sun" />
              </div>
            ))}
          </SwipeRow>
        </Container>
      </section>

      {/* 10. Reels */}
      <section id="reels" aria-labelledby="reels-h" className="py-14 md:py-20">
        <Container>
          <SectionHeading id="reels-h" eyebrow="See the fun" title="Reels from the river" line="Short clips from the park. Tap one to play with sound." action={<Button href="/stories/" variant="outline" arrow>Visitor stories</Button>} />
          <SwipeRow label="Reels" className="xl:grid xl:grid-cols-5 xl:overflow-visible">
            {reels.map((r) => (
              <div key={r.id} className="w-[62%] shrink-0 snap-start sm:w-[250px] xl:w-auto">
                <ReelTile title={r.title} video={r.video} poster={r.poster} />
              </div>
            ))}
          </SwipeRow>
        </Container>
      </section>

      {/* 11. Choose your joy */}
      <section aria-labelledby="joy-h" className="pb-14 md:pb-20">
        <Container>
          <SectionHeading id="joy-h" eyebrow="Who is coming?" title="Choose your joy" />
          <SwipeRow label="Choose your joy" className="md:grid md:grid-cols-3 md:overflow-visible">
            {joys.map((j) => (
              <article key={j.id} className="flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-card border-2 border-navy bg-white shadow-hard transition hover:-translate-y-1 md:w-auto">
                <div className="border-b-2 border-navy">
                  <Slot id={j.art} alt={`Illustration for ${j.title}`} />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
                  <h3 className="font-display text-[34px] leading-none tracking-wide uppercase">{j.title}</h3>
                  <p className="text-[17px] text-muted">{j.line}</p>
                  <div className="mt-auto pt-2">
                    <Button href={j.href} variant="outline" arrow>
                      {j.cta}
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </SwipeRow>
          <div className="mt-4 flex flex-col gap-4 rounded-card border-2 border-navy bg-coral p-5 shadow-hard md:flex-row md:items-center md:justify-between md:p-6">
            <div>
              <p className="font-display text-[30px] leading-none tracking-wide uppercase">Tailor your joy</p>
              <p className="mt-1 text-[17px] font-bold">Stay, activities, food and transport, planned around your group. We call you back.</p>
            </div>
            <Button href="/contact/#custom-trip" variant="dark" arrow>
              Plan a custom trip
            </Button>
          </div>
        </Container>
      </section>

      {/* 12. Plan your day */}
      <section aria-labelledby="plan-h" className="relative bg-white pt-10 pb-14 md:pt-14 md:pb-20">
        <Wave className="absolute -top-6 left-0 text-white md:-top-10" />
        <Container>
          <SectionHeading id="plan-h" eyebrow="Plan your day" title="Good to know before you go" action={<Button href="/plan-your-visit/" variant="outline" arrow>Plan your visit</Button>} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {planTiles.map((t) => (
              <li key={t.title} className="relative flex flex-col gap-3 rounded-card border-2 border-navy bg-ground p-5 shadow-hard transition hover:-translate-y-1">
                <Icon name={t.icon} size={44} />
                <h3 className="font-display text-[26px] leading-none tracking-wide uppercase">
                  <Link href={t.href} className="after:absolute after:inset-0 after:rounded-card">
                    {t.title}
                  </Link>
                </h3>
                <p className="text-[16px]">
                  {t.body.split(/(\[[^\]]+\])/).map((part, i) =>
                    part.startsWith("[") ? (
                      <span key={i} className="rounded bg-sun/45 px-1 font-bold">
                        {part}
                      </span>
                    ) : (
                      part
                    ),
                  )}
                </p>
              </li>
            ))}
          </ul>

          {/* Park map, between blocks 12 and 13 */}
          <div className="mt-14">
            <SectionHeading eyebrow="Park map and tour" title="Find your way around" line="Rides, food, shops, lockers, first aid, parking and toilets on one map." />
            <ParkMap showButton />
          </div>
        </Container>
      </section>

      {/* 13. Eat and refuel, take a piece home */}
      <section aria-labelledby="eat-h" className="py-14 md:py-20">
        <Container>
          <SectionHeading id="eat-h" eyebrow="Food" title="Eat and refuel" line={outsideFoodNote + " Four kitchens inside the park keep you going."} action={<Button href="/food-and-shop/" variant="outline" arrow>Food and shop</Button>} />
          <SwipeRow label="Dining" className="lg:grid lg:grid-cols-4 lg:overflow-visible">
            {dining.map((d) => (
              <div key={d.id} className="w-[78%] shrink-0 snap-start sm:w-[300px] lg:w-auto">
                <DiningCard d={d} />
              </div>
            ))}
          </SwipeRow>

          <h2 className="mt-10 mb-6 font-display text-[36px] leading-none tracking-wide uppercase md:text-[48px]">Take a piece home</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {shopGroups.map((g) => (
              <ShopCard key={g.id} g={g} />
            ))}
          </div>
          <PickupNote className="mt-6" />
        </Container>
      </section>

      {/* 14. Getting here, make it a trip */}
      <section aria-labelledby="here-h" className="relative bg-aqua pt-10 pb-14 md:pt-14 md:pb-20">
        <Wave className="absolute -top-6 left-0 text-aqua md:-top-10" />
        <Container>
          <SectionHeading id="here-h" eyebrow="Getting here" title="On the river, near Honnavar" line="Mavinakurva, 2.5 km from Honnavar town, on the Gokarna, Murudeshwara and Jog Falls route." className="[&_p:first-child]:text-navy [&_p:last-child]:text-navy" />
          <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
            <div className="overflow-hidden rounded-card border-2 border-navy bg-white shadow-hard">
              <Slot id="ART-route-map" alt="Map showing the park near Honnavar" caption="Use a real map export here." />
            </div>
            <RouteCards />
          </div>

          <h2 className="mt-12 mb-2 font-display text-[36px] leading-none tracking-wide uppercase md:text-[48px]">Make it a trip</h2>
          <p className="mb-6 text-[17px] font-bold">Ten places worth a detour, before or after your splash.</p>
          <SwipeRow label="Nearby places" className="lg:grid lg:grid-cols-5 lg:overflow-visible">
            {destinations.map((d) => (
              <div key={d.id} className="w-[58%] shrink-0 snap-start sm:w-[240px] lg:w-auto">
                <DestinationCard d={d} small />
              </div>
            ))}
          </SwipeRow>
          <Button href="/nearby/" variant="outline" arrow className="mt-2">
            All nearby places
          </Button>
        </Container>
      </section>

      {/* 15. Guest voices */}
      <section aria-labelledby="voices-h" className="py-14 md:py-20">
        <Container>
          <SectionHeading id="voices-h" eyebrow="Guest voices" title="What people are saying" line="These were written before the park opened. Real visitor reviews replace them as they come in." />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <RatingSlot />
            {preOpeningQuotes.slice(0, 3).map((q, i) => (
              <QuoteCard key={q.name} {...q} photo={`PHOTO-guest-0${i + 1}`} />
            ))}
          </div>
        </Container>
      </section>

      {/* 16. FAQ */}
      <section aria-labelledby="faq-h" className="pb-20 md:pb-24">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading id="faq-h" eyebrow="Questions" title="Asked a lot" line="Short answers. The full list has twenty." className="mb-4" />
            <Button href="/faq/" variant="outline" arrow>
              See all questions
            </Button>
          </div>
          <Accordion items={homeFaqs.map((f) => ({ id: f.id, title: f.q, body: <p>{f.a}</p> }))} />
        </Container>
      </section>

      {/* 17. Final call */}
      <BookCTA />

      {/* 19. Floating: desktop price bar */}
      <StickyPriceBar />
    </>
  );
}
