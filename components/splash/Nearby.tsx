import Link from "next/link";
import { nearbyPlaces, directionsHref, footerContact } from "@/content/home";
import { Photo } from "./Photo";
import { Arrow } from "./icons";
import styles from "./VisitorSections.module.css";

export function Nearby() {
  return (
    <section className={styles.nearby} aria-labelledby="nearby-title">
      <div className={styles.inner}>
        <div className={styles.headingRow}>
          <h2 id="nearby-title" className={styles.title}>Nearby attractions</h2>
          <Link href="/nearby/" className={styles.link}>Explore nearby places <Arrow /></Link>
        </div>
        <ul className={styles.places}>
          {nearbyPlaces.map(({ name, minutes, pic }) => (
            <li key={name} className={styles.place}>
              <div className={styles.placePhoto}><Photo pic={pic} sizes="(min-width: 1472px) 325px, (min-width: 1000px) 22vw, (min-width: 480px) 45vw, 90px" /></div>
              <div className={styles.placeText}>
                <p>{minutes} min drive</p>
                <h3>{name}</h3>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.directions}>
          <div><h3>Getting to the park</h3><p>3 km from Honnavar bus stand · 7 km from the railway station</p><p>{footerContact.hours}</p></div>
          <a href={directionsHref} className={styles.button} target="_blank" rel="noopener noreferrer">Get directions <Arrow /><span className="sr-only"> in Google Maps</span></a>
        </div>
      </div>
    </section>
  );
}
