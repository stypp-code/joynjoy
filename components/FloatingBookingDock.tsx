import Link from "next/link";
import { ArrowRight } from "./glyphs";
import { iconPaths } from "./icons";
import styles from "./FloatingBookingDock.module.css";

function DockIcon({ kind }: { kind: "slide" | "tag" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "slide" ? <path d={iconPaths["water-slide"]} /> : <>
        <path d="M3 4h8l10 10-7 7L3 10Z" />
        <circle cx="7.5" cy="7.5" r="1" />
      </>}
    </svg>
  );
}

export function FloatingBookingDock() {
  return (
    <div className={styles.clearance}>
      <nav className={styles.dock} aria-label="Park shortcuts">
        <Link href="/rides/"><DockIcon kind="slide" />Rides</Link>
        <Link href="/offers/"><DockIcon kind="tag" />Offers</Link>
        <Link className={styles.book} href="/book/">Book Now<ArrowRight /></Link>
      </nav>
    </div>
  );
}
