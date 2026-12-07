"use client";

import { offers, offerTabs } from "@/content/offers";
import { OfferCard } from "./OfferCard";
import { Tabs } from "./Tabs";

/** Offers page: the offer cards, with tabs by audience. */
export function OffersBrowser() {
  return (
    <Tabs
      label="Offers by audience"
      syncHash
      tabs={offerTabs.map((t) => {
        const list = t.id === "all" ? offers : offers.filter((o) => o.tab === t.id);
        return {
          id: t.id,
          label: t.label,
          content: (
            <>
              <h2 className="sr-only">{t.label} offers</h2>
              <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((o) => (
                  <li key={o.id}>
                    <OfferCard offer={o} index={offers.indexOf(o)} />
                  </li>
                ))}
              </ul>
            </>
          ),
        };
      })}
    />
  );
}
