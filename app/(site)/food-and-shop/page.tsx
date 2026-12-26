import { publicMetadata } from "@/lib/public-metadata";
import Image from "next/image";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Container, PageHero, SectionHeading } from "@/components/Section";
import { Tabs } from "@/components/Tabs";
import { DiningCard, PickupNote, ShopPriceCard } from "@/components/Cards";
import { Icon } from "@/components/Slot";
import { dining, outsideFoodNote } from "@/content/dining";
import { shopCards, shopGroups, shopPhoto } from "@/content/shop";

// Written out in full here: this is what keeps the code out of a build that has the switch off (lib/online.ts).
const LiveShop = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? dynamic(() => import("@/components/LiveShop").then((m) => m.LiveShop)) : null;

export const metadata: Metadata = publicMetadata("/food-and-shop/", {
  title: "Food and shop",
  description:
    "Two restaurants, veg and non-veg, with local coastal food, plus Taste of China, snacks and ice cream. See the park shop's price list too.",
});

export default function FoodShopPage() {
  return (
    <>
      <PageHero edition="dining" band="white" photo="/images/food/f_meal.jpg"
        title="Food and shop"
        highlight="Food"
        line="Coastal meals, cool drinks and poolside essentials."
        crumbs={[{ label: "Food and shop" }]}
      />
      <Container className="py-12 md:py-16">
        <Tabs
          label="Food or shop"
          syncHash
          tabs={[
            {
              id: "dining",
              label: "Dining",
              content: (
                <>
                  <h2 className="sr-only">Park dining</h2>
                  <p className="mb-6 flex items-center gap-3 rounded-card bg-coral/15 p-4 text-[16px] font-extrabold md:text-[17px]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-coral text-white">
                      <Icon name="veg-plate" size={22} />
                    </span>
                    {outsideFoodNote}
                  </p>
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                    {dining.map((d) => (
                      <DiningCard key={d.id} d={d} />
                    ))}
                  </div>
                </>
              ),
            },
            {
              id: "shop",
              label: "Shop",
              content: (
                <>
                  <PickupNote className="mb-6" />
                  <section className="grid overflow-hidden rounded-card bg-white md:grid-cols-2" aria-labelledby="shop-intro">
                    <div className="relative min-h-48">
                      <Image src={shopPhoto} alt="Swimwear on display in the park shop" fill sizes="(min-width: 1472px) 670px, (min-width: 768px) 46vw, 92vw" className="object-cover" />
                    </div>
                    <div className="p-5 md:p-8">
                      <h2 id="shop-intro" className="font-splash text-3xl">Swim &amp; souvenir shop</h2>
                      <dl className="mt-4 grid gap-3">
                        {shopCards.map((c) => <div key={c.id}><dt className="font-extrabold">{c.name}</dt><dd className="text-slate">{c.line}</dd></div>)}
                      </dl>
                    </div>
                  </section>
                  <SectionHeading className="mt-12" title="Shop price list" line="Prices in rupees." />
                  {LiveShop ? (
                    <LiveShop />
                  ) : (
                    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                      {shopGroups.map((g) => (
                        <ShopPriceCard key={g.id} g={g} />
                      ))}
                    </div>
                  )}
                </>
              ),
            },
          ]}
        />
      </Container>
    </>
  );
}
