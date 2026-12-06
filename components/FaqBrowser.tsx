"use client";

import { useMemo, useState } from "react";
import { faqGroups, faqs } from "@/content/faq";
import { site } from "@/content/site";
import { Accordion } from "./Accordion";
import { Tabs } from "./Tabs";
import { Button } from "./Button";
import { Icon } from "./Slot";
import { CloseGlyph } from "./glyphs";

const answer = (a: string) =>
  a.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") ? (
      <span key={i} className="rounded bg-sun/45 px-1 font-bold">
        {part}
      </span>
    ) : (
      part
    ),
  );

const toItems = (list: typeof faqs) => list.map((f) => ({ id: f.id, title: f.q, body: <p>{answer(f.a)}</p> }));

/** Search filters all twenty answers in the browser; with no search, three group tabs. */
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
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2">
            <Icon name="search" size={28} />
          </span>
          <input
            id="faq-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try: lockers, rain, height"
            className="block min-h-14 w-full rounded-tile border-2 border-navy bg-white pr-14 pl-14 text-[17px] placeholder:text-muted/80"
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
        <p aria-live="polite" className="mt-2 text-[15px] text-muted">
          {query ? `${hits.length} ${hits.length === 1 ? "answer" : "answers"} for "${q.trim()}"` : "20 answers in three groups."}
        </p>
      </div>

      {query ? (
        hits.length ? (
          <Accordion key={query} items={toItems(hits)} />
        ) : (
          <div className="rounded-card border-2 border-navy bg-white p-6 shadow-hard md:p-8">
            <p className="font-display text-[30px] leading-none tracking-wide uppercase">No answer for that yet</p>
            <p className="mt-3 text-[17px]">Try a shorter word, or ask us. We reply on WhatsApp.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="dark" onClick={() => setQ("")}>
                Clear search
              </Button>
              <Button href={site.whatsappHref} variant="whatsapp">
                WhatsApp us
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
            content: <Accordion items={toItems(faqs.filter((f) => f.group === g.id))} />,
          }))}
        />
      )}
    </div>
  );
}
