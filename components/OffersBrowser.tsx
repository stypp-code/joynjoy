"use client";

import { useState } from "react";
import { offers, offerTabs } from "@/content/offers";
import { OfferCard, OffersEmpty } from "./OfferCard";
import { Tabs } from "./Tabs";
import { Toggle } from "./Stepper";

/** Offers page: tabs by audience, plus a preview switch for the "no offers live" state. */
export function OffersBrowser() {
  const [live, setLive] = useState(true);
  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-card border-2 border-dashed border-navy bg-white p-4">
        <p className="text-[15px] font-bold">
          Preview control: switch offers off to see the empty state visitors get when nothing is live.
        </p>
        <div className="flex items-center gap-2">
          <span className="text-[15px] font-extrabold">Offers live</span>
          <Toggle checked={live} onChange={setLive} label="Offers live" />
        </div>
      </div>
      {live ? (
        <Tabs
          label="Offers by audience"
          syncHash
          tabs={offerTabs.map((t) => {
            const list = t.id === "all" ? offers : offers.filter((o) => o.tab === t.id);
            return {
              id: t.id,
              label: t.label,
              content: (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {list.map((o) => (
                    <OfferCard key={o.id} offer={o} />
                  ))}
                </div>
              ),
            };
          })}
        />
      ) : (
        <OffersEmpty />
      )}
    </>
  );
}
