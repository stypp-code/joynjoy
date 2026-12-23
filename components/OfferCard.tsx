import Image from "next/image";
import { site } from "@/content/site";
import type { Offer } from "@/content/offers";
import { Button } from "./Button";

export function OfferCard({ offer }: { offer: Offer }) {
  const photo = offer.ticket
    ? (offer.id === "weekday" ? "/images/photos/11-lazy-crazy-river.jpg" : "/images/photos/02-water-slide-riders.jpg")
    : offer.image;
  return (
    <article className="campaign-pass">
      <div className="campaign-photo">
        <Image src={photo} alt="" fill sizes="(min-width: 1472px) 300px, (min-width: 800px) 22vw, 36vw" />

      </div>
      <div className="campaign-copy">
        <h3 className={offer.ticket ? "printed-offer-title" : undefined}>
          {offer.ticket && <Image src={offer.image} alt="" fill sizes="(min-width: 800px) 200px, 145px" />}
          <span>{offer.title}</span>
        </h3>
        <p>{offer.description}</p>
        <details><summary>Conditions</summary><p>For {offer.audience.toLowerCase()}. Confirm eligibility and dates with the park.</p></details>
        <Button href={site.phoneHref} size="sm" arrow aria-label={`Call to enquire about ${offer.title}`}>Call to enquire</Button>
      </div>
    </article>
  );
}
