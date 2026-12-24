import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { offerCards } from "@/content/home";
import { inr, priceOf } from "@/content/prices";
import { Arrow } from "./icons";
import styles from "./ParkSections.module.css";

// Written out in full here: this is what keeps the code out of a build that has the switch off (lib/online.ts).
const LivePrice = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? dynamic(() => import("../LivePrices").then((m) => m.LivePrice)) : null;

export function Offers() {
  return (
    <section id="offers" className={styles.offers} aria-labelledby="offers-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="offers-title" className={styles.title}>Splash-tastic offers</h2>
          <Link href="/offers/" className={styles.textLink}>Explore all offers <Arrow /></Link>
        </div>
        <ul className={styles.tickets}>
          {offerCards.map((offer) => (
            <li key={offer.id} className={styles.ticket}>
              <div data-park-motion="ticket" className={styles.ticketHeading}>
                <h3>{offer.title}</h3>
                <span className={styles.ticketStub}>
                  <Image alt="" src={`/assets/tickets/${offer.template}.webp`} fill sizes="(min-width: 1472px) 440px, (min-width: 768px) 30vw, 90vw" />
                </span>
              </div>
              <div className={styles.ticketBody}>
                <p>{offer.description}</p>
                {offer.id === "weekday" && <p className={styles.rate}>Standard adult entry <strong>{LivePrice ? <LivePrice kinds={["adult"]} weekday /> : inr(priceOf("adult"))}</strong></p>}
                <Link href={offer.href} className={styles.ticketAction}>{offer.action} <Arrow /></Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
