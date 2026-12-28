import { dryFeatures, dryGames } from "@/content/dry-games";
import { faqs } from "@/content/faq";
import { rides, type Ride } from "@/content/rides";
import { seasons } from "@/content/seasons";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { imageFor } from "@/lib/assets";
import { publicOrigin } from "@/lib/public-metadata";

const abs = (path: string) => new URL(path, publicOrigin).href;

// No coordinates: the pair used for the map links is a map view centre, not the park's pin.
export const park = {
  "@type": "AmusementPark",
  "@id": abs("/#park"),
  name: site.name,
  url: abs("/"),
  telephone: site.phone,
  email: site.email,
  // site.address, in the parts that search engines ask for.
  address: { "@type": "PostalAddress", streetAddress: "Door No 75, Angadihitlu, PO Mavinakurva", addressLocality: "Honnavar", addressRegion: "Karnataka", postalCode: "581335", addressCountry: "IN" },
  image: abs("/images/photos/01-castle-entrance-gate.jpg"),
  // The footer of every page shows both.
  sameAs: site.social.map(({ href }) => href),
  parentOrganization: { "@type": "Organization", name: site.company },
};

/** The fifteen guest services, for the page that lists them. */
export const parkWithServices = { ...park, amenityFeature: services.map(({ name }) => ({ "@type": "LocationFeatureSpecification", name, value: true })) };

/** The name that search engines show for the whole site. */
export const website = { "@type": "WebSite", "@id": abs("/#website"), name: site.name, alternateName: site.short, url: abs("/") };

const parkRef = { "@type": "AmusementPark", "@id": park["@id"], name: site.name, url: park.url };

/** Every visible answer except those about refunds or cancellation: the park's own rules still conflict. */
export function faqData() {
  return {
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((f) => !/refund|cancel/i.test(`${f.q} ${f.a}`))
      .map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function rideData(ride: Ride) {
  const photo = imageFor(ride.art) ?? imageFor(ride.photo);
  return {
    "@type": "TouristAttraction",
    "@id": abs(`/rides/${ride.slug}/#attraction`),
    name: ride.name,
    description: ride.promise,
    url: abs(`/rides/${ride.slug}/`),
    ...(photo ? { image: abs(photo) } : {}),
    containedInPlace: parkRef,
  };
}

/** Attractions that are open now; the "coming soon" ones and the ride groups are left out. */
export function openRidesData() {
  return {
    "@type": "ItemList",
    name: "Open rides and attractions",
    itemListElement: rides
      .filter((r) => !r.comingSoon && !r.askTeam)
      .map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, url: abs(`/rides/${r.slug}/`) })),
  };
}

/** The dry games have no pages of their own, so they are only named. */
export const dryGamesData = {
  "@type": "ItemList",
  name: "Dry games and adventures",
  itemListElement: [...dryFeatures, ...dryGames].map(({ name }, i) => ({ "@type": "ListItem", position: i + 1, name })),
};

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const weekend = ["Saturday", "Sunday", "PublicHolidays"];

/** "10:30 AM – 6:00 PM" as opens/closes in 24-hour time. */
function openClose(text: string) {
  const [opens, closes] = text.split("–").map((part) => {
    const [, h, m, half] = /(\d+):(\d+) (AM|PM)/.exec(part)!;
    return `${String((Number(h) % 12) + (half === "PM" ? 12 : 0)).padStart(2, "0")}:${m}`;
  });
  return { opens, closes };
}

/** The season table as dated opening hours: the season in progress at build time and those up to the end of next year. */
export function parkWithHours(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  const thisYear = now.getUTCFullYear();
  const days: Record<(typeof seasons)[number]["id"], (y: number) => [string, string]> = {
    summer: (y) => [`${y}-03-01`, `${y}-06-15`],
    monsoon: (y) => [`${y}-06-16`, `${y}-09-30`],
    winter: (y) => [`${y}-10-01`, new Date(Date.UTC(y + 1, 2, 0)).toISOString().slice(0, 10)],
  };
  return {
    ...park,
    openingHoursSpecification: [thisYear - 1, thisYear, thisYear + 1].flatMap((y) =>
      seasons.flatMap((s) => {
        const [validFrom, validThrough] = days[s.id](y);
        if (validThrough < today) return [];
        return [
          { "@type": "OpeningHoursSpecification", dayOfWeek: weekdays, ...openClose(s.weekday), validFrom, validThrough },
          { "@type": "OpeningHoursSpecification", dayOfWeek: weekend, ...openClose(s.weekend), validFrom, validThrough },
        ];
      }),
    ),
  };
}
