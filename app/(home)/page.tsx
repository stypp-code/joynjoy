import type { Metadata } from "next";
import { Hero } from "@/components/splash/Hero";
import { Offers } from "@/components/splash/Offers";
import { Rides } from "@/components/splash/Rides";
import { CoastalCravings, EatShop } from "@/components/splash/Food";
import { Schools } from "@/components/splash/Schools";
import { Resort } from "@/components/splash/Resort";
import { Nearby } from "@/components/splash/Nearby";

export const metadata: Metadata = {
  title: { absolute: "Joy n Joyy Water Park, Honnavar | Ride the wave of excitement" },
  description:
    "North Kanara's first water park on the Sharavati river, 2.5 km from Honnavar. Slides, a wave pool and a lazy river. Adult Rs 789, child Rs 636. Open all year.",
};

/** The homepage: design frames 1 to 8 in order. Frame 9 (signup and footer) comes from the layout. */
export default function HomePage() {
  return (
    <>
      <Hero />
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
