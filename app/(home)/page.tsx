import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { online } from "@/lib/online";
import { park, website } from "@/lib/structured-data";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/splash/Hero";
import { PickYourSplash } from "@/components/splash/PickYourSplash";
import { Offers } from "@/components/splash/Offers";
import { Rides } from "@/components/splash/Rides";
import { CoastalCravings, EatShop } from "@/components/splash/Food";
import { Schools } from "@/components/splash/Schools";
import { Resort } from "@/components/splash/Resort";
import { Nearby } from "@/components/splash/Nearby";

export const metadata: Metadata = publicMetadata("/", {
  title: { absolute: "Joy n Joyy Water Park, Honnavar | Ride the wave of excitement" },
  description:
    `North Kanara's first water park on the Sharavati river, 2.5 km from Honnavar. Slides, a wave pool and a lazy river. ${online ? "" : "Adult ₹789, child ₹636. "}Open all year.`,
});

/** The homepage: design frames 1 to 8 in order. Frame 9 (signup and footer) comes from the layout. */
export default function HomePage() {
  return (
    <>
      <JsonLd data={{ ...park, sameAs: site.social.map(({ href }) => href) }} />
      <JsonLd data={website} />
      <Hero />
      <PickYourSplash />
      <Offers />
      <Rides />
      <CoastalCravings />
      <EatShop />
      <Schools />
      <Resort />
      <Nearby />
    </>
  );
}
