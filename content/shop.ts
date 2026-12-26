// Park shop. Prices in rupees, exactly as the park gave them.

export type ShopItem = { name: string; price: number; note?: string };
export type ShopGroup = { id: string; name: string; items: ShopItem[] };

export const shopGroups: ShopGroup[] = [
  { id: "tshirts", name: "T-shirts", items: [{ name: "S – XXL", price: 140 }, { name: "2XL – 5XL", price: 200 }] },
  {
    id: "combos",
    name: "Combos and bottoms",
    items: [
      { name: "T-shirt + pant", price: 280 },
      { name: "T-shirt + three-fourth", price: 270 },
      { name: "T-shirt + bermuda", price: 250 },
      { name: "Pant", price: 160 },
      { name: "Three-fourth", price: 150 },
      { name: "Bermuda", price: 130 },
    ],
  },
  { id: "kids", name: "Kids", items: [{ name: "T-shirt + pant", price: 200 }, { name: "Shorts", price: 100 }, { name: "T-shirt", price: 110 }] },
  {
    id: "swimwear",
    name: "Swimwear",
    items: [
      { name: "Swimsuits", price: 100 },
      { name: "Shorts", price: 140 },
      { name: "T-shirts", price: 140 },
      { name: "Rash guards", price: 150 },
    ],
  },
  {
    id: "essentials",
    name: "Swim essentials",
    items: [
      { name: "Caps", price: 100, note: "Required for hygiene" },
      { name: "Goggles", price: 150 },
      { name: "Flip flops", price: 200 },
      { name: "Quick-dry towel", price: 100 },
      { name: "Beach towel", price: 150 },
    ],
  },
  { id: "care", name: "Care", items: [{ name: "Sunscreen & lip balm", price: 1800 }] },
  {
    id: "accessories",
    name: "Accessories",
    items: [
      { name: "Sunglasses", price: 200 },
      { name: "Caps & hats", price: 250 },
      { name: "Backpacks & tote bags", price: 250 },
      { name: "Water bottles", price: 120 },
    ],
  },
  {
    id: "souvenirs",
    name: "Souvenirs",
    items: [
      { name: "Branded T-shirts & hoodies", price: 350 },
      { name: "Keychains & magnets", price: 200 },
      { name: "Toy sets for kids", price: 300 },
    ],
  },
];

/** One price from the list above, for the booking form. A name that is not on the list stops the build. */
export function shopPrice(group: string, item: string) {
  const found = shopGroups.find((g) => g.id === group)?.items.find((i) => i.name === item);
  if (!found) throw new Error(`content/shop.ts has no price for ${item} in ${group}.`);
  return found.price;
}

/** The three shop cards at the top of the shop section (all use the park's shop photo). */
export const shopCards = [
  { id: "clothing", name: "Clothing", line: "T-shirts, combos, kids' wear and swimwear." },
  { id: "toys", name: "Toys", line: "Toy sets for kids and swim essentials." },
  { id: "souvenirs", name: "Souvenirs", line: "Branded T-shirts, hoodies, keychains and magnets." },
];
export const shopPhoto = "/images/photos/swim-shop.jpg";

export const pickupNote = "Pre-order online and collect at the park. There is no home delivery.";
