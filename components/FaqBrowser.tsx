"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { faqGroups, faqs, type Faq } from "@/content/faq";
import { site } from "@/content/site";
import { Accordion } from "./Accordion";
import { Tabs } from "./Tabs";
import { Button } from "./Button";
import { Icon } from "./Slot";
import { CloseGlyph } from "./glyphs";

// Written out in full here: this is what keeps the code out of a build that has the switch off (lib/online.ts).
const LivePrice = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? dynamic(() => import("./LivePrices").then((m) => m.LivePrice)) : null;
const priceLine = (f: Faq) => (LivePrice && f.prices ? <p className="mt-2 font-extrabold"><LivePrice kinds={f.prices} named /></p> : null);
const toItems = (list: Faq[]) => list.map((f) => ({ id: f.id, title: f.q, body: <><p>{f.a}</p>{priceLine(f)}</> }));

/** Search filters every answer in the browser; with no search, three group tabs. */
export function FaqBrowser() {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const hits = useMemo(
    () => (query ? faqs.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(query)) : []),
    [query],
  );

  return (
    <div>
      <div role="search" className="mb-8 max-w-2xl">
        <label htmlFor="faq-search" className="mb-1.5 block text-[16px] font-extrabold">
          Search questions
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate">
            <Icon name="search" size={24} />
          </span>
          <input
            id="faq-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try: lockers, rain, height"
            className="block min-h-[52px] w-full rounded-full border-2 border-navy/15 bg-white pr-14 pl-12 text-[17px] placeholder:text-slate/70 focus:border-teal"
          />
          {q ? (
            <button
              type="button"
              onClick={() => setQ("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-1 grid size-12 -translate-y-1/2 place-items-center rounded-full hover:bg-ground"
            >
              <CloseGlyph />
            </button>
          ) : null}
        </div>
        <p aria-live="polite" className="mt-2 text-[15px] text-slate">
          {query ? `${hits.length} ${hits.length === 1 ? "answer" : "answers"} for "${q.trim()}"` : `${faqs.length} answers in three groups.`}
        </p>
      </div>

      {query ? (
        hits.length ? (
          <Accordion key={query} heading="h2" items={toItems(hits)} />
        ) : (
          <div className="rounded-card bg-white p-6 shadow-[0_12px_32px_rgb(11_31_77/0.08)] md:p-8">
            <p className="font-splash text-[30px] leading-none uppercase">No answer for that yet</p>
            <p className="mt-3 text-[17px]">Try a shorter word, or ask us. We reply on WhatsApp.</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button variant="outline" onClick={() => setQ("")}>
                Clear search
              </Button>
              <Button href={site.phoneHref} variant="outline">
                Call {site.phone}
              </Button>
            </div>
          </div>
        )
      ) : (
        <Tabs
          label="Question groups"
          syncHash
          tabs={faqGroups.map((g) => ({
            id: g.id,
            label: g.label,
            content: <Accordion heading="h2" items={toItems(faqs.filter((f) => f.group === g.id))} />,
          }))}
        />
      )}
    </div>
  );
}
