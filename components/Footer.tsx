import Image from "next/image";
import Link from "next/link";
import { directionsHref, footerContact, footerExplore, footerLegal, footerPlan, footerSocial } from "@/content/home";
import { site } from "@/content/site";
import { Wave } from "./glyphs";
import { ParkLink } from "./ParkLink";
import { Arrow, FacebookIcon, InstagramIcon, YouTubeIcon } from "./splash/icons";
import { EntranceMotion } from "./splash/EntranceMotion";
import { Signup } from "./splash/Signup";
import styles from "./Footer.module.css";

function Column({ title, links }: { title: string; links: typeof footerPlan }) {
  const items = <ul>{links.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>;
  return (
    <nav aria-label={title} className={styles.column}>
      <details className={styles.mobileLinks}><summary>{title}</summary>{items}</details>
      <div className={styles.desktopLinks}><h2>{title}</h2>{items}</div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bannerBand}>
        <div className={styles.wave} data-park-motion="wave"><Wave /></div>
        <Signup />
      </div>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Link href="/" aria-label="Joy n Joyy Water Park home" className={styles.logo}>
              <Image src="/assets/brand/joy-n-joyy.svg" alt="" width={164} height={164} />
            </Link>
            <Link href="/book/" className={styles.book}>Book park tickets <Arrow /></Link>
            <ul className={styles.social} aria-label="Social media">
              {footerSocial.map(({ href, label, short }) => {
                const Icon = short === "IG" ? InstagramIcon : short === "f" ? FacebookIcon : YouTubeIcon;
                return <li key={href}><ParkLink href={href} aria-label={label}><Icon /></ParkLink></li>;
              })}
            </ul>
          </div>
          <Column title="Explore" links={footerExplore} />
          <Column title="Plan your visit" links={footerPlan} />
          <div className={styles.contact}>
            <h2>Get in touch</h2>
            <address>
              <p>{footerContact.address}</p>
              {footerContact.phones.map((phone) => <a key={phone.href} href={phone.href}>{phone.label}</a>)}
              <a href={`mailto:${footerContact.email}`}>{footerContact.email}</a>
            </address>
            <p>{footerContact.hours}</p>
            <a href={directionsHref} className={styles.directions} target="_blank" rel="noopener noreferrer">Get directions <Arrow /></a>
          </div>
        </div>
        <div className={styles.legal}>
          <p>&copy; 2026 Joy n Joyy Water Park &middot; {site.venture}</p>
          <nav aria-label="Legal"><ul>{footerLegal.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>
        </div>
      </div>
      <EntranceMotion />
    </footer>
  );
}
