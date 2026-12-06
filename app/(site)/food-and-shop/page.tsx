import type { Metadata } from "next";
import { BookCTA, Container, PageHero } from "@/components/Section";
import { Tabs } from "@/components/Tabs";
import { DiningCard, PickupNote, ShopCard } from "@/components/Cards";
import { Icon } from "@/components/Slot";
import { dining, outsideFoodNote } from "@/content/dining";
import { shopGroups } from "@/content/shop";

export const metadata: Metadata = {
  title: "Food and shop",
  description:
    "Four ways to eat at Joy n Joyy (outside food is not allowed) and a park shop for swimwear, toys and souvenirs. Order online, collect at the park.",
};

export default function FoodShopPage() {
  return (
    <>
      <PageHero
        title="Food and shop"
        line="Four kitchens inside the park, and a shop for everything you forgot to pack."
        crumbs={[{ label: "Food and shop" }]}
        band="coral"
      />
      <Container className="py-10 pb-20 md:py-14 md:pb-24">
        <Tabs
          label="Food or shop"
          syncHash
          tabs={[
            {
              id: "dining",
              label: "Dining",
              content: (
                <>
                  <p className="mb-6 flex items-center gap-3 rounded-tile border-2 border-navy bg-white p-4 text-[17px] font-extrabold">
                    <Icon name="veg-plate" size={32} /> {outsideFoodNote} Menus and prices: [YOUR MEAL PRICES].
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
                  <PickupNote className="mb-6" href="/book/" />
                  <div className="grid gap-6 md:grid-cols-3">
                    {shopGroups.map((g) => (
                      <ShopCard key={g.id} g={g} />
                    ))}
                  </div>
                  <p className="mt-6 text-[16px] text-muted">
                    About 35 items in all. The full list and prices go live with the online shop: [YOUR PRICES].
                  </p>
                </>
              ),
            },
          ]}
        />
      </Container>
      <BookCTA />
    </>
  );
}
