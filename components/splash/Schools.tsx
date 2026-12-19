import Image from "next/image";
import Link from "next/link";
import { schoolPhotos } from "@/content/home";
import { Photo } from "./Photo";
import { birthdayOffer } from "@/content/offers";
import { corporatePackages, schoolTiers } from "@/content/packages";
import { inr } from "@/content/prices";
import { site } from "@/content/site";
import { Arrow } from "./icons";
import styles from "./VisitorSections.module.css";

const student = schoolTiers[0];
const company = corporatePackages[0];
const visits = [
  { title: "Schools & colleges", text: `${student.name} is for ${student.size.toLowerCase()} with ${student.validity} of validity. Pricing is available on enquiry.`, action: "Enquire about school trips", href: "/packages/#schools", ticket: "aqua-splash" },
  { title: "Corporate outings", text: `${company.name} covers ${company.people.toLowerCase()} for ${company.years} years with a refundable ${inr(company.price)} deposit.`, action: "View corporate plans", href: "/packages/#corporate", ticket: "coral-float" },
  { title: "Group visits", text: "Plan a day trip or overnight stay. Tell the park your dates, group size and meal preferences for a tailored enquiry.", action: "Plan a group trip", href: "/contact/#custom-trip", ticket: "sunshine" },
  { title: "Birthday visits", text: birthdayOffer.lines.join(" "), action: "View birthday terms", href: "/offers/#birthday", ticket: "yellow-confetti" },
];

export function Schools() {
  return (
    <section id="schools" className={styles.groups} aria-labelledby="schools-title">
      <div className={styles.inner}>
        <div className={styles.headingRow}>
          <h2 id="schools-title" className={styles.title}>Group trips &amp; birthdays</h2>
          <div className={styles.actions}>
            <a href={site.phoneHref} className={styles.lightButton}>Call for enquiries</a>
            <Link href="/book/" className="park-button park-button-primary">Book tickets <Arrow /></Link>
          </div>
        </div>
        <div className={styles.groupLayout}>
          <div className={styles.groupPhotos}>
            <div><Photo pic={schoolPhotos.kids.pic} sizes="(min-width: 1000px) 35vw, 70vw" /></div>
            <div><Photo pic={schoolPhotos.wave.pic} sizes="(min-width: 1000px) 20vw, 45vw" /></div>
          </div>
          <ul className={styles.packageGrid}>
            {visits.map((visit) => (
              <li key={visit.href} className={styles.package}>
                <div className={styles.packageHeading}>
                  <span className={styles.ticketArt} aria-hidden="true">
                    <Image src={`/assets/tickets/${visit.ticket}.webp`} alt="" fill sizes="125px" />
                  </span>
                  {visit.ticket === "yellow-confetti" && (
                    <Image className={styles.confetti} src="/images/frames/offer-birthday-confetti.png" alt="" width={90} height={89} sizes="90px" />
                  )}
                  <h3>{visit.title}</h3>
                </div>
                <div className={styles.cardBody}>
                  <p>{visit.text}</p>
                  <Link href={visit.href} className={styles.link}>{visit.action} <Arrow /></Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
