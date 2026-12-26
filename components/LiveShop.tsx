"use client";

import { useEffect, useState } from "react";
import type { ShopGroup } from "@/content/shop";
import { site } from "@/content/site";
import { getShopItems, type Extra } from "@/lib/backend";
import { Button } from "./Button";
import { ShopPriceCard } from "./Cards";

/** The admin's kinds of shop items, spelled as the server stores them, in the order of the page. */
const kinds = new Map([["outfit", "Outfits"], ["swimwear", "Swimwear"], ["caps", "Caps"], ["goggles", "Goggles"], ["footwear", "Footwear"], ["towels", "Towels"], ["souveniors", "Souvenirs"]]);
const others = "More items";

function groupsOf(items: Extra[]): ShopGroup[] {
  const kindOf = (item: Extra) => kinds.get(item.type.toLowerCase()) ?? others;
  return [...kinds.values(), others]
    .map((name) => ({
      id: name.toLowerCase().replace(" ", "-"),
      name,
      items: items.filter((item) => kindOf(item) === name).map(({ name, price, sizes }) => ({ name, price, note: sizes.length > 1 ? `Sizes: ${sizes.join(", ")}` : sizes[0] })),
    }))
    .filter((group) => group.items.length);
}

/**
 * The shop price list from the park's backend, used in place of content/shop.ts while online booking is on. The booking
 * form sells from the same list. It is asked for again on every visit, so both show the prices of the moment. When the
 * server does not answer, the page says so and never falls back to the website's own prices.
 */
export function LiveShop() {
  const [shop, setShop] = useState<{ groups?: ShopGroup[]; failed?: boolean }>({});
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let left = false;
    getShopItems().then((items) => { if (!left) setShop({ groups: groupsOf(items) }); }, () => { if (!left) setShop({ failed: true }); });
    return () => { left = true; };
  }, [attempt]);

  const call = <>call the park on <a href={site.phoneHref} className="font-extrabold whitespace-nowrap underline underline-offset-4">{site.phone}</a></>;
  if (shop.groups?.length) {
    return <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{shop.groups.map((g) => <ShopPriceCard key={g.id} g={g} />)}</div>;
  }
  return (
    <div role="status" className="max-w-2xl rounded-card bg-white p-5 text-[17px] leading-relaxed shadow-[0_12px_32px_rgb(11_31_77/0.08)] md:p-6">
      {shop.failed ? (
        <>
          <p className="font-extrabold">Shop prices are unavailable right now.</p>
          <p className="mt-2">Please try again in a few minutes, or {call}.</p>
          <Button className="mt-5" onClick={() => { setShop({}); setAttempt((n) => n + 1); }}>Try again</Button>
        </>
      ) : shop.groups ? (
        <p>No shop items are on sale online right now. Ask at the park shop, or {call}.</p>
      ) : (
        <p>Checking today&rsquo;s shop prices…</p>
      )}
    </div>
  );
}
