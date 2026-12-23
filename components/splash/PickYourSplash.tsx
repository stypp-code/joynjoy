import Image from "next/image";
import Link from "next/link";
import { pickYourSplash } from "@/content/home";
import { Photo } from "./Photo";
import { Wave } from "@/components/glyphs";
import { Arrow } from "./icons";
import styles from "./ParkSections.module.css";

export function PickYourSplash() {
  return (
    <section className={styles.experiences} aria-labelledby="experiences-title">
      <div className={styles.inner}>
        <h2 id="experiences-title" className={styles.title}>Pick your splash</h2>
        <ul id="splash-cards" className={styles.categoryGrid}>
          {pickYourSplash.map(({ title, href, pic, artwork }) => (
            <li key={href}>
              <Link href={href} className={styles.category}>
                <span className={styles.categoryPhoto}>
                  <Photo pic={pic} sizes="(min-width: 1472px) 260px, (min-width: 960px) 18vw, (min-width: 680px) 30vw, 45vw" />
                </span>
                <span className={styles.categoryLabel}>
                  <span className={styles.categoryArt}><Image src={artwork} alt="" fill sizes="42px" /></span>
                  {title}
                </span>
                <Arrow className={styles.categoryArrow} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div data-park-motion="wave" className={styles.waveWindow}><Wave className={styles.experienceWave} /></div>
    </section>
  );
}
