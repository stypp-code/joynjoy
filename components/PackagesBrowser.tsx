"use client";

import { useState, type ReactNode } from "react";
import {
  associateBenefits,
  associatePlans,
  corporatePackages,
  packageTabs,
  schoolBenefits,
  schoolTiers,
  timePasses,
  timeShareBenefits,
  timeShareFootnote,
} from "@/content/packages";
import { inr } from "@/content/prices";
import { cn } from "@/lib/cn";
import { Tabs } from "./Tabs";
import { Badge } from "./Chip";
import { Button } from "./Button";
import { EnquiryForm } from "./forms";
import { Icon } from "./Slot";
import { CheckGlyph } from "./glyphs";

const shadow = "shadow-[0_12px_32px_rgb(11_31_77/0.08)]";

function PackageCard({
  name,
  price,
  sub,
  best,
  rows,
  onRequest,
  children,
}: {
  name: string;
  price: ReactNode;
  sub?: string;
  best?: boolean;
  rows?: { label: string; value: string }[];
  onRequest: () => void;
  children?: ReactNode;
}) {
  return (
    <article className={cn("package-option @container relative flex h-full flex-col rounded-card p-5 md:p-6", shadow, best ? "bg-navy text-white" : "bg-white text-navy")}>
      {best ? (
        // On the top edge, so that the name and price stay level with the cards beside it.
        <Badge tone="sun" size="sm" className="absolute -top-4 left-5 w-fit">
          Most chosen
        </Badge>
      ) : null}
      <h3 className="font-splash text-[22px] leading-none uppercase">{name}</h3>
      {sub ? <p className={cn("mt-1 text-[15px] font-bold", best ? "text-white/80" : "text-slate")}>{sub}</p> : null}
      {/* A price stays on one line: it gets smaller when the card is narrow. */}
      <p className={cn("mt-4 font-splash text-[clamp(1.5rem,17cqi,2.5rem)] leading-none", typeof price === "string" && "whitespace-nowrap", best && "text-sun")}>{price}</p>
      {rows ? (
        <dl className={cn("mt-5 divide-y border-y text-[16px]", best ? "divide-white/15 border-white/15" : "divide-navy/10 border-navy/10")}>
          {rows.map((r) => (
            <div key={r.label} className="flex justify-between gap-3 py-2.5">
              <dt className="font-bold">{r.label}</dt>
              <dd className="text-right font-extrabold">{r.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {children}
      <div className="mt-auto pt-5">
        <Button variant={best ? "primary" : "outline"} onClick={onRequest} arrow className="w-full">
          Enquire
        </Button>
      </div>
    </article>
  );
}

function Benefits({ title, items, tone = "teal" }: { title: string; items: string[]; tone?: "teal" | "sun" | "coral" }) {
  return (
    <div className={cn("mt-8 rounded-card p-5 md:p-6", tone === "teal" ? "bg-teal/20" : tone === "sun" ? "bg-sun/25" : "bg-sun/25")}>
      <h3 className="font-splash text-[24px] leading-none uppercase">{title}</h3>
      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {items.map((b) => (
          <li key={b} className="flex items-start gap-2 text-[16px]">
            <CheckGlyph className="mt-0.5 text-navy" /> <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PackagesBrowser() {
  const [subject, setSubject] = useState<Record<string, string>>({});
  const request = (tab: string, name: string) => {
    setSubject((s) => ({ ...s, [tab]: name }));
    window.setTimeout(() => {
      const el = document.getElementById(`enquiry-${tab}`);
      el?.scrollIntoView({ behavior: "auto", block: "start" });
      el?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
    }, 50);
  };

  const form = (tab: string, label: string) => (
    <section id={`enquiry-${tab}`} aria-label={`${label} enquiry`} className={cn("package-enquiry mt-10 grid scroll-mt-28 gap-5 rounded-card bg-white p-5 md:p-8", shadow)}>
      <div>
        <h3 className="font-splash text-[30px] leading-none uppercase">Ask about {label.toLowerCase()}</h3>
        <p className="mt-3 text-[17px] text-slate">Tell us a little about your group and we reply on WhatsApp.</p>
        <ul className="mt-4 space-y-2 text-[16px] font-bold">
          <li className="flex gap-2"><CheckGlyph className="mt-1 text-teal" /> No payment needed to ask</li>
          <li className="flex gap-2"><CheckGlyph className="mt-1 text-teal" /> Or call +91 97397 77566</li>
        </ul>
      </div>
      <EnquiryForm key={subject[tab] ?? "none"} title={`${label} enquiry`} subject={subject[tab] ?? undefined} />
    </section>
  );

  const tabs = [
    {
      id: "passes",
      label: packageTabs[0].label,
      content: (
        <>
          <p className="mb-6 max-w-2xl text-[17px] text-slate">
            Pay a one-time, non-refundable deposit and come back for years.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {timePasses.map((p) => (
              <PackageCard
                key={p.id}
                name={p.name}
                price={inr(p.price)}
                sub="One-time payment · non-refundable deposit"
                best={p.best}
                rows={[
                  { label: "Valid for", value: `${p.years} years` },
                  { label: "Free entries", value: p.entries },
                ]}
                onRequest={() => request("passes", p.name)}
              />
            ))}
          </div>
          <p className="mt-4 text-[15px] text-slate">{timeShareFootnote}</p>
          <Benefits title="Every time-sharing plan includes" items={timeShareBenefits} />
          {form("passes", "Time-sharing")}
        </>
      ),
    },
    {
      id: "corporate",
      label: packageTabs[1].label,
      content: (
        <>
          <p className="mb-6 max-w-2xl text-[17px] text-slate">For companies and teams. Each plan is a refundable deposit.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {corporatePackages.map((p) => (
              <PackageCard
                key={p.id}
                name={p.name}
                price={inr(p.price)}
                sub="Deposit amount · refundable"
                best={p.best}
                rows={[
                  { label: "Group size", value: p.people },
                  { label: "Valid for", value: `${p.years} years` },
                  { label: "Free entries", value: p.entries },
                ]}
                onRequest={() => request("corporate", p.name)}
              />
            ))}
          </div>
          <p className="mt-4 text-[15px] text-slate">{timeShareFootnote}</p>
          <Benefits title="Every corporate plan includes" items={timeShareBenefits} tone="sun" />
          {form("corporate", "Corporate")}
        </>
      ),
    },
    {
      id: "schools",
      label: packageTabs[2].label,
      content: (
        <>
          <p className="mb-6 max-w-2xl text-[17px] text-slate">Four plans by group size, for schools and colleges.</p>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {schoolTiers.map((t) => (
              <PackageCard
                key={t.id}
                name={t.name}
                price={<span className="font-body text-[20px] font-extrabold">Price on enquiry</span>}
                rows={[
                  { label: "Group size", value: t.size },
                  { label: "Valid for", value: t.validity },
                ]}
                onRequest={() => request("schools", t.name)}
              >
                <div className="mt-4 flex items-center gap-2 text-[15px] font-bold">
                  <Icon name="graduation-cap" size={26} /> School or college group
                </div>
              </PackageCard>
            ))}
          </div>
          <Benefits title="Every school and college plan includes" items={schoolBenefits} />
          {form("schools", "School and college")}
        </>
      ),
    },
    {
      id: "associates",
      label: packageTabs[3].label,
      content: (
        <>
          <p className="mb-6 max-w-2xl text-[17px] text-slate">Three plans for businesses that bring guests to the park.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {associatePlans.map((p) => (
              <PackageCard
                key={p.id}
                name={p.name}
                sub={p.for}
                price={<span className="font-body text-[22px] font-extrabold">{p.kind}</span>}
                onRequest={() => request("associates", p.name)}
              >
                <p className="mt-4 text-[16px] text-slate">{p.line}</p>
              </PackageCard>
            ))}
          </div>
          <Benefits title="Every partner gets" items={associateBenefits} tone="coral" />
          {form("associates", "Partner")}
        </>
      ),
    },
  ];

  return <Tabs tabs={tabs} label="Package types" syncHash />;
}
