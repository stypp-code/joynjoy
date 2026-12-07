import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, SectionHeading } from "@/components/Section";
import { OffersBrowser } from "@/components/OffersBrowser";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Slot";
import { CheckGlyph } from "@/components/glyphs";
import { birthdayOffer } from "@/content/offers";

export const metadata: Metadata = {
  title: "Offers",
  description:
    "Offers for everyone, regional visitors, schools, colleges, bulk bookings, corporates and weekdays. Call +91 97397 77566 for today's best deal.",
};

export default function OffersPage() {
  return (
    <>
      <PageHero title="Offers" line="Deals for families, groups, schools and companies." crumbs={[{ label: "Offers" }]}>
        <nav aria-label="Offers and packages" className="flex flex-wrap gap-2">
          <span aria-current="page" className="inline-flex min-h-12 items-center rounded-full bg-sun px-5 font-extrabold text-navy">
            Offers
          </span>
          <Link href="/packages/" className="inline-flex min-h-12 items-center rounded-full border-2 border-white px-5 font-extrabold text-white hover:bg-white hover:text-navy">
            Packages
          </Link>
        </nav>
      </PageHero>

      <Container className="py-12 md:py-16">
        <p className="mb-8 flex items-start gap-3 rounded-card bg-sun/25 p-4 text-[16px] leading-relaxed font-bold md:items-center md:p-5 md:text-[17px]">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sun text-navy">
            <Icon name="phone" size={22} />
          </span>
          <span>
            Offers change through the season. There are no live coupons right now. Call{" "}
            <a href="tel:+919739777566" className="underline underline-offset-4">
              +91 97397 77566
            </a>{" "}
            for today&rsquo;s best deal.
          </span>
        </p>
        <OffersBrowser />
      </Container>

      <section id="birthday" aria-labelledby="birthday-h" className="scroll-mt-28 bg-white py-12 md:py-16">
        <Container className="grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
          <div className="relative overflow-hidden rounded-card bg-navy p-8 text-white">
            <p className="font-splash text-[clamp(44px,9vw,84px)] leading-[0.9] uppercase">
              Birthday
              <br />
              <span className="text-sun">month</span>
            </p>
            <p className="mt-3 text-[18px] font-bold">A free ticket in your birth month.</p>
            <span aria-hidden className="absolute -right-8 -bottom-8 size-40 rounded-full border-[14px] border-coral/60" />
          </div>
          <div>
            <SectionHeading id="birthday-h" title={birthdayOffer.title} className="mb-4" />
            <ul className="space-y-2 text-[17px] leading-[1.6]">
              {birthdayOffer.lines.map((l) => (
                <li key={l} className="flex gap-2">
                  <CheckGlyph className="mt-1 text-teal" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href="/book/" arrow>
                Book tickets
              </Button>
              <Button href="tel:+919739777566" variant="outline">
                Call +91 97397 77566
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
