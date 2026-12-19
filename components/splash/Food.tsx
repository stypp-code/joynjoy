import Image from "next/image";
import Link from "next/link";
import { dining } from "@/content/dining";
import { shopPhoto } from "@/content/shop";
import { Arrow } from "./icons";
import styles from "./VisitorSections.module.css";

export function CoastalCravings() {
  return (
    <section className={styles.dining} aria-labelledby="food-title">
      <div className={styles.inner}>
        <div className={styles.editorial}>
          <div className={styles.intro}>
            <h2 id="food-title" className={styles.title}>Coastal <span>cravings</span></h2>
            <p>Settle in for a coastal lunch at the park’s separate vegetarian and non-vegetarian restaurants, or stop by Taste of China.</p>
            <Link className={styles.button} href="/food-and-shop/#dining">Explore park dining <Arrow /></Link>
            <small>Outside food is not permitted inside the park.</small>
          </div>
          <div className={styles.foodGallery}>
            {dining.slice(0, 3).map((place) => (
              <figure key={place.id}>
                <Image src={place.photo} alt="" fill sizes={place.id === "veg" ? "(min-width: 1472px) 495px, (min-width: 900px) 35vw, (min-width: 480px) 56vw, 92vw" : "(min-width: 1472px) 290px, (min-width: 900px) 20vw, (min-width: 480px) 34vw, 44vw"} />
                <figcaption>{place.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const stops = [
  { title: "Snacks & coolers", line: "Pick up a snack, fresh juice or coconut water between rides.", action: "Find refreshments", href: "/food-and-shop/#dining", photo: "/images/food/f_coconut.jpg" },
  { title: "Swim & souvenir shop", line: "Find swimwear for the day or take home a park T-shirt, keychain or magnet.", action: "Explore the shop", href: "/food-and-shop/#shop", photo: shopPhoto },
  { title: "Poolside essentials", line: "Check prices for beach towels, caps, goggles and flip-flops before you pack.", action: "See shop prices", href: "/food-and-shop/#shop", photo: "/assets/pool-accessories/striped-beach-towels.webp" },
];

export function EatShop() {
  return (
    <section className={styles.shopping} aria-labelledby="eat-title">
      <div className={styles.inner}>
        <h2 id="eat-title" className={styles.title}>Eat, shop &amp; chill</h2>
        <ul className={styles.shopGrid}>
          {stops.map((stop) => (
            <li className={styles.card} key={stop.title}>
              <div className={styles.shopPhoto}>
                <Image src={stop.photo} alt="" fill sizes="(min-width: 1472px) 440px, (min-width: 720px) 31vw, 92vw" />
              </div>
              <div className={styles.cardBody}>
                <h3>{stop.title}</h3>
                <p>{stop.line}</p>
                <Link href={stop.href} className={styles.link}>{stop.action} <Arrow /></Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
