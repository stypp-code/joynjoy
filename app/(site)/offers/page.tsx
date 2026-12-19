import { publicMetadata } from "@/lib/public-metadata";
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Container } from "@/components/Section";
import { OffersBrowser } from "@/components/OffersBrowser";
import { Button } from "@/components/Button";
import { birthdayOffer } from "@/content/offers";

export const metadata: Metadata = publicMetadata("/offers/", {
  title: "Offers",
  description:
    "Offers for everyone, regional visitors, schools, colleges, bulk bookings, corporates and weekdays. Call +91 97397 77566 for today's best deal.",
});

export default function OffersPage() {
  return (
    <>
      <section className="offers-lead">
        <Container className="offers-feature">
          <div className="offers-intro">
            <Breadcrumbs items={[{ label: "Offers" }]} dark={false} />
            <h1>Park offers</h1>
            <p>Plan a birthday splash, a weekday visit or a day out with your group.</p>
            <nav aria-label="Offers and packages">
              <Button href="#offers-by-audience" arrow>Find an offer</Button>
              <Link href="/packages/">View packages</Link>
            </nav>
          </div>
          <article className="birthday-feature" id="birthday">
            <Image src="/images/photos/hero-tube-slide.png" alt="" fill loading="eager"
              sizes="(min-width: 1472px) 700px, (min-width: 768px) 50vw, 94vw" />
            <div>
              <h2>{birthdayOffer.title}</h2>
              <p>{birthdayOffer.lines[0]}</p>
              <details><summary>Eligibility &amp; booking terms</summary>
                <ul>{birthdayOffer.lines.slice(1).map((line) => <li key={line}>{line}</li>)}</ul>
              </details>
              <Button href="/book/" size="sm" arrow>Book tickets</Button>
            </div>
          </article>
        </Container>
      </section>
      <Container className="offer-directory">
        <h2 id="offers-by-audience">Offers by audience</h2>
        <p>Seasonal offers change. There are no live coupons. Call <a href="tel:+919739777566">+91 97397 77566</a> for current rates.</p>
        <OffersBrowser />
      </Container>
    </>
  );
}
