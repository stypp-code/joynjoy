import { publicMetadata } from "@/lib/public-metadata";
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Container } from "@/components/Section";
import { OffersBrowser } from "@/components/OffersBrowser";
import { Button } from "@/components/Button";
import { birthdayOffer } from "@/content/offers";

import "./offers.css";

export const metadata: Metadata = publicMetadata("/offers/", {
  title: "Offers",
  description:
    "Offers for everyone, regional visitors, schools, colleges, bulk bookings, corporates and weekdays. Call +91 97397 77566 for today's best deal.",
});

export default function OffersPage() {
  return (
    <>
      <section className="campaign-lead">
        <Container className="campaign-inner">
          <Breadcrumbs items={[{ label: "Offers" }]} dark={false} />
          <div className="campaign-title">
            <h1>Park offers</h1>
            <Link href="/packages/">View packages <span aria-hidden="true">&rarr;</span></Link>
          </div>
          <article id="birthday" className="birthday-pass">
            <div className="birthday-pass-copy">
              <h2>{birthdayOffer.title}</h2>
              <details><summary>Eligibility &amp; booking terms</summary>
                <ul>{birthdayOffer.lines.map((line) => <li key={line}>{line}</li>)}</ul>
              </details>
              <Button href="/book/" size="sm" arrow>Book tickets</Button>
            </div>
            <div className="birthday-pass-photo">
              <Image src="/images/photos/hero-tube-slide.png" alt="Riders emerging from the tube slide at Joy N Joyy" fill loading="eager"
                sizes="(min-width: 1472px) 640px, (min-width: 640px) 44vw, 94vw" />
            </div>
          </article>
        </Container>
      </section>
      <Container className="campaign-directory">
        <h2 id="offers-by-audience">Find your offer</h2>
        <p className="campaign-note">Seasonal rates vary. No live coupons. <a href="tel:+919739777566">Call the park</a> for current prices.</p>
        <OffersBrowser />
      </Container>
    </>
  );
}
