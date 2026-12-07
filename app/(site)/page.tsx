import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/splash/Hero";
import { MotionRoot } from "@/components/splash/Motion";
import { SmoothScroll } from "@/components/splash/SmoothScroll";
import { Offers } from "@/components/splash/Offers";
import { Schools } from "@/components/splash/Schools";
import { Resort } from "@/components/splash/Resort";
import { EatShop, FoodMarquee } from "@/components/splash/Food";
import { Nearby } from "@/components/splash/Nearby";
import { BookingCard, LiveChips } from "@/components/BookingCard";
import { HomeRides } from "@/components/home/HomeRides";
import { StickyPriceBar } from "@/components/home/StickyPriceBar";
import { Container, SectionHeading, BookCTA, SwipeRow } from "@/components/Section";
import { Button } from "@/components/Button";
import { PriceLadder, SeasonTable } from "@/components/PriceLadder";
import { ReelTile } from "@/components/ReelTile";
import { Icon, Slot } from "@/components/Slot";
import { ParkMap } from "@/components/ParkMap";
import { QuoteCard, RatingSlot } from "@/components/QuoteCard";
import { Accordion } from "@/components/Accordion";
import { Wave } from "@/components/glyphs";
import { reels, preOpeningQuotes } from "@/content/stories";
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
    <MotionRoot>
      <SmoothScroll />
      <Hero />

      {/* 2. Quick booking (kept) */}
      <div className="relative z-20 pt-10 md:pt-14">
        <Container>
          <BookingCard />
          <LiveChips className="mt-4" />
        </Container>
      </div>

      {/* "What are you here for?" and the stats band (kept), then 3. Rides (new) */}
      <HomeRides />

      {/* 4. Price list (kept) */}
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

      {/* 5. Offers (new) */}
      <Offers />

      {/* 6. School and group trips (new) */}
      <Schools />

      {/* 7. Adventure Resort (new) */}
      <Resort />

      {/* 8. Reels (kept) */}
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

      {/* Choose your joy (kept) */}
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

      {/* 9. Food marquee and Eat, Shop & Chill (new) */}
      <FoodMarquee />
      <EatShop />

      {/* 10. Explore around Honnavar (new) */}
      <Nearby />

      {/* 11. Good to know (kept) */}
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

      {/* Testimonials (kept) */}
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

      {/* FAQ (kept) */}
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

      {/* Final CTA (kept). 12. Signup band and footer come from the site chrome. */}
      <BookCTA />

      {/* Floating desktop price bar (kept) */}
      <StickyPriceBar />
    </MotionRoot>
  );
}
