import type { Metadata } from "next";
import { Container, PageHero, SectionHeading } from "@/components/Section";
import { Tabs } from "@/components/Tabs";
import { DiningCard, PickupNote, ShopCard, ShopPriceCard } from "@/components/Cards";
import { Icon } from "@/components/Slot";
import { dining, outsideFoodNote } from "@/content/dining";
import { shopCards, shopGroups, shopPhoto } from "@/content/shop";

export const metadata: Metadata = {
  title: "Food and shop",
  description:
    "Two restaurants (veg and non-veg) with local coastal food, Taste of China, and snacks, drinks and ice cream. Outside food is not allowed. Park shop price list: swimwear, essentials and souvenirs.",
};

export default function FoodShopPage() {
  return (
    <>
      <PageHero
        title="Food and shop"
        highlight="Food"
        line="Coastal meals, Chinese, snacks and ice cream inside the park, and a shop for everything you forgot to pack."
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
                  <div className="grid gap-6 md:grid-cols-3">
                    {shopCards.map((c) => (
                      <ShopCard key={c.id} name={c.name} line={c.line} photo={shopPhoto} />
                    ))}
                  </div>
                  <SectionHeading className="mt-12" title="Shop price list" line="Prices in rupees." />
                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {shopGroups.map((g) => (
                      <ShopPriceCard key={g.id} g={g} />
                    ))}
                  </div>
                </>
              ),
            },
          ]}
        />
      </Container>
    </>
  );
}
