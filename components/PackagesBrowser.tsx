"use client";

import { useState, type ReactNode } from "react";
import {
  associateBenefits,
  associatePlans,
  corporatePackages,
  packageTabs,
  passRows,
  schoolTiers,
  timePasses,
} from "@/content/packages";
import { rs } from "@/content/prices";
import { cn } from "@/lib/cn";
import { Tabs } from "./Tabs";
import { Badge } from "./Chip";
import { Button } from "./Button";
import { EnquiryForm } from "./forms";
import { Icon } from "./Slot";
import { CheckGlyph } from "./glyphs";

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
    <article className={cn("relative flex h-full flex-col rounded-card border-2 border-navy p-5 shadow-hard md:p-6", best ? "bg-aqua" : "bg-white")}>
      {best ? (
        <Badge tone="lime" size="sm" className="absolute -top-3 right-5">
          Best value
        </Badge>
      ) : null}
      <h3 className="font-display text-[30px] leading-none tracking-wide uppercase">{name}</h3>
      <p className="mt-3 font-display text-[44px] leading-none">{price}</p>
      {sub ? <p className="mt-1 text-[15px] font-extrabold">{sub}</p> : null}
      {rows ? (
        <dl className="mt-5 divide-y-2 divide-navy/10 border-y-2 border-navy/10 text-[16px]">
          {rows.map((r) => (
            <div key={r.label} className="flex justify-between gap-3 py-2.5">
              <dt className="font-bold">{r.label}</dt>
              <dd className="text-right font-extrabold">
                {r.value.startsWith("[") ? <span className="rounded bg-sun/55 px-1">{r.value}</span> : r.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      {children}
      <div className="mt-auto pt-5">
        <Button variant="outline" onClick={onRequest} arrow className="w-full">
          Request this package
        </Button>
      </div>
    </article>
  );
}

export function PackagesBrowser() {
  const [subject, setSubject] = useState<Record<string, string>>({});
  const request = (tab: string, name: string) => {
    setSubject((s) => ({ ...s, [tab]: name }));
    window.setTimeout(() => {
      const el = document.getElementById(`enquiry-${tab}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      el?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
    }, 50);
  };

  const form = (tab: string, label: string) => (
    <section id={`enquiry-${tab}`} aria-label={`${label} enquiry`} className="mt-10 grid gap-6 rounded-card border-2 border-navy bg-white p-5 shadow-hard md:grid-cols-[1fr_1.4fr] md:p-8">
      <div>
        <h3 className="font-display text-[32px] leading-none tracking-wide uppercase">Ask about {label.toLowerCase()}</h3>
        <p className="mt-3 text-[17px] text-muted">Tell us a little about your group. We call or WhatsApp you back.</p>
        <ul className="mt-4 space-y-2 text-[16px] font-bold">
          <li className="flex gap-2"><CheckGlyph className="mt-1" /> No payment needed to ask</li>
          <li className="flex gap-2"><CheckGlyph className="mt-1" /> Prices confirmed on the call</li>
        </ul>
      </div>
      <EnquiryForm key={subject[tab] ?? "none"} subject={subject[tab] ?? undefined} submitLabel="Send enquiry" />
    </section>
  );

  const tabs = [
    {
      id: "passes",
      label: packageTabs[0].label,
      content: (
        <>
          <p className="mb-6 max-w-2xl text-[17px] text-muted">
            Pay once and come back for years. Instalments and fast-track entry are not confirmed yet, so they are not shown as prices.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {timePasses.map((p) => (
              <PackageCard
                key={p.id}
                name={p.name}
                price={rs(p.price)}
                sub={`${p.years} years`}
                best={p.best}
                rows={[{ label: "Valid for", value: `${p.years} years` }, ...passRows]}
                onRequest={() => request("passes", p.name)}
              />
            ))}
          </div>
          {form("passes", "Time passes")}
        </>
      ),
    },
    {
      id: "schools",
      label: packageTabs[1].label,
      content: (
        <>
          <p className="mb-6 max-w-2xl text-[17px] text-muted">Four tiers by group size, for schools and colleges. Prices are confirmed on the call.</p>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {schoolTiers.map((t) => (
              <PackageCard key={t.id} name={t.size} price={<span className="font-body text-[18px] font-extrabold"><span className="rounded bg-sun/55 px-1">[YOUR PRICES]</span></span>} sub={t.name} onRequest={() => request("schools", t.name)}>
                <div className="mt-4 flex items-center gap-2 text-[15px] font-bold">
                  <Icon name="graduation-cap" size={28} /> School or college group
                </div>
              </PackageCard>
            ))}
          </div>
          {form("schools", "School and college groups")}
        </>
      ),
    },
    {
      id: "corporate",
      label: packageTabs[2].label,
      content: (
        <>
          <p className="mb-6 max-w-2xl text-[17px] text-muted">Team days out for companies. What each package includes is confirmed on the call.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {corporatePackages.map((p) => (
              <PackageCard
                key={p.id}
                name={p.name}
                price={rs(p.price)}
                best={p.best}
                rows={[{ label: "Group size", value: "[GROUP SIZE]" }, { label: "Includes", value: "[PACKAGE DETAILS]" }]}
                onRequest={() => request("corporate", p.name)}
              />
            ))}
          </div>
          {form("corporate", "Corporate packages")}
        </>
      ),
    },
    {
      id: "associates",
      label: packageTabs[3].label,
      content: (
        <>
          <p className="mb-6 max-w-2xl text-[17px] text-muted">Three partner plans. Details are shared on the call.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {associatePlans.map((p) => (
              <PackageCard key={p.id} name={p.name} price={<span className="font-body text-[18px] font-extrabold"><span className="rounded bg-sun/55 px-1">[YOUR PRICES]</span></span>} onRequest={() => request("associates", p.name)} />
            ))}
          </div>
          <div className="mt-8 rounded-card border-2 border-navy bg-lime p-5 md:p-6">
            <h3 className="font-display text-[26px] tracking-wide uppercase">Every associate gets</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {associateBenefits.map((b) => (
                <li key={b} className="flex items-center gap-2 font-bold">
                  <CheckGlyph /> <span className="rounded bg-white/70 px-1">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          {form("associates", "Associate plans")}
        </>
      ),
    },
  ];

  return <Tabs tabs={tabs} label="Package types" syncHash />;
}
