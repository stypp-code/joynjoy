import { amenities, resortRooms } from "@/content/home";
import { whatsappText } from "@/lib/whatsapp";
import { ParkLink } from "../ParkLink";
import { Photo } from "./Photo";
import { Arrow } from "./icons";
import styles from "./VisitorSections.module.css";

export function Resort() {
  return (
    <section id="resort" className={styles.resort} aria-labelledby="resort-title">
      <div className={styles.inner}>
        <div className={styles.resortIntro}>
          <div className={styles.intro}>
            <h2 id="resort-title" className={styles.title}>Joy n Joyy Adventure Resort</h2>
            <p>Stay at the park in a deluxe room for two, or bring your group together in the dormitory.</p>
            <ul className={styles.amenities} aria-label="Resort amenities">
              {amenities.map(({ label }) => <li key={label}>{label}</li>)}
            </ul>
          </div>
          <div className={styles.exterior}>
            <Photo pic={{ src: "/images/photos/30-resort-exterior.jpg", alt: "Exterior of Joy n Joyy Adventure Resort" }} sizes="(min-width: 1472px) 670px, (min-width: 900px) 47vw, 92vw" />
          </div>
        </div>
        <ResortRooms />
      </div>
    </section>
  );
}

export function ResortRooms() {
  return (
    <ul className={styles.roomGrid}>
      {resortRooms.map((room) => (
        <li key={room.title} className={styles.room}>
          <div className={styles.roomPhoto}><Photo pic={room.pic} sizes="(min-width: 1472px) 325px, (min-width: 1000px) 22vw, (min-width: 640px) 45vw, 92vw" /></div>
          <div className={styles.cardBody}>
            <span className={styles.capacity}>{room.badge}</span>
            <h3>{room.title}</h3>
            <p>{room.line}</p>
            <ParkLink href={whatsappText(room.whatsapp)} className={styles.roomAction}>
              Ask about this room <Arrow /><span className="sr-only"> on WhatsApp about the {room.title}</span>
            </ParkLink>
          </div>
        </li>
      ))}
    </ul>
  );
}
