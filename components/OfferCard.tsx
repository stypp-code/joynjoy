import Image from "next/image";
import { site } from "@/content/site";
import type { Offer } from "@/content/offers";
import { Button } from "./Button";

export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="offer-promotion">
      <div className={offer.ticket ? "offer-visual offer-paper" : "offer-visual"}>
        <Image src={offer.image} alt="" fill sizes="(min-width: 1472px) 435px, (min-width: 1280px) 30vw, (min-width: 640px) 46vw, 92vw" />
        <h3>{offer.title}</h3>
      </div>
      <div className="offer-copy">
        <p>{offer.description}</p>
        <Button href={site.phoneHref} size="sm" arrow aria-label={`Call about ${offer.title}`}>Call to enquire</Button>
        <details><summary>Offer conditions</summary><p>For {offer.audience.toLowerCase()}. Confirm the current rate, eligibility and dates with the park before booking.</p></details>
      </div>
    </article>
  );
}
