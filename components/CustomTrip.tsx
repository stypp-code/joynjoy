"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { destinations } from "@/content/destinations";
import { Stepper } from "./Stepper";
import { Button } from "./Button";
import { SampleTag } from "./Chip";
import { EnquiryForm } from "./forms";
import { CheckGlyph } from "./glyphs";
import { Icon } from "./Slot";

type Row = { label: string; price: string; icon?: string };

const steps: { name: string; title: string; line: string; rows?: Row[]; pick?: "one" | "many" }[] = [
  {
    name: "Who",
    title: "Who is coming?",
    line: "Pick the kind of group. We shape the day around it.",
    pick: "one",
    rows: [
      { label: "Family or friends", price: "Day tickets", icon: "family" },
      { label: "School or college group", price: "[YOUR PRICES]", icon: "graduation-cap" },
      { label: "Company team", price: "[YOUR PRICES]", icon: "briefcase" },
    ],
  },
  {
    name: "When",
    title: "When do you want to come?",
    line: "Pick a rough date. We confirm it on the call, and the park is open all year.",
  },
  {
    name: "Tickets",
    title: "Park tickets",
    line: "Day tickets at the gate price.",
    pick: "many",
    rows: [
      { label: "Adult day ticket", price: "Rs 789 each", icon: "ticket" },
      { label: "Child, senior citizen or disabled", price: "Rs 636 each", icon: "ticket" },
    ],
  },
  {
    name: "Food",
    title: "Meals in the park",
    line: "Outside food is not allowed, so add meals here.",
    pick: "many",
    rows: [
      { label: "Lunch: Vegetarian Delights", price: "[YOUR MEAL PRICES]", icon: "veg-plate" },
      { label: "Lunch: Non-Vegetarian Feasts", price: "[YOUR MEAL PRICES]", icon: "chicken-leg" },
      { label: "Snacks and cold drinks", price: "[YOUR MEAL PRICES]", icon: "cold-drink" },
    ],
  },
  {
    name: "Extras",
    title: "Lockers and extras",
    line: "Add what your group needs on the day.",
    pick: "many",
    rows: [
      { label: "Lockers", price: "[YOUR PRICES]", icon: "locker" },
      { label: "Wrist bands", price: "[YOUR PRICES]", icon: "wrist-band" },
      { label: "Photos of your day", price: "[YOUR PRICES]", icon: "camera" },
    ],
  },
  {
    name: "Stay and travel",
    title: "Stay, travel and nearby places",
    line: "Make it a trip. Pick what you want us to help with.",
    pick: "many",
    rows: [
      { label: "Stay for the night", price: "[YOUR PRICES]", icon: "palm-tree" },
      { label: "Bus for the group", price: "[YOUR PRICES]", icon: "bus" },
      ...destinations.slice(0, 4).map((d) => ({ label: `Visit ${d.name}`, price: "[YOUR PRICES]", icon: "map-pin" })),
    ],
  },
  { name: "Send", title: "Your details", line: "We call or WhatsApp you back with a plan and a price." },
];

/** Seven-step custom trip request. The priced rows are a visual sample; the form sends nothing. */
export function CustomTrip() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<Record<number, string[]>>({ 0: ["Family or friends"] });
  const s = steps[step];

  const toggle = (label: string) =>
    setPicked((p) => {
      const cur = p[step] ?? [];
      if (s.pick === "one") return { ...p, [step]: [label] };
      return { ...p, [step]: cur.includes(label) ? cur.filter((x) => x !== label) : [...cur, label] };
    });

  const summary = steps
    .map((st, i) => ({ name: st.name, items: picked[i] ?? [] }))
    .filter((x) => x.items.length);

  return (
    <div className="rounded-card border-2 border-navy bg-white p-5 shadow-hard md:p-8">
      <Stepper steps={steps.map((x) => x.name)} current={step} onSelect={setStep} />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <p className="text-[14px] font-extrabold tracking-[0.14em] text-muted uppercase">
            Step {step + 1} of {steps.length}
          </p>
          <h3 className="mt-1 font-display text-[32px] leading-none tracking-wide uppercase md:text-[40px]">{s.title}</h3>
          <p className="mt-2 text-[17px] text-muted">{s.line}</p>

          {s.rows ? (
            <fieldset className="mt-5">
              <legend className="sr-only">{s.title}</legend>
              <div className="mb-2 flex items-center gap-2">
                <SampleTag />
                <span className="text-[14px] text-muted">Prices shown as a preview. The park confirms them on the call.</span>
              </div>
              <ul role={s.pick === "one" ? "radiogroup" : "group"} aria-label={s.title} className="grid gap-3">
                {s.rows.map((r) => {
                  const on = (picked[step] ?? []).includes(r.label);
                  return (
                    <li key={r.label} role="none">
                      <button
                        type="button"
                        role={s.pick === "one" ? "radio" : "checkbox"}
                        aria-checked={on}
                        onClick={() => toggle(r.label)}
                        className={cn(
                          "flex min-h-16 w-full items-center gap-3 rounded-tile border-2 border-navy px-4 py-2 text-left transition",
                          on ? "bg-aqua shadow-hard-sm" : "bg-white hover:bg-ground",
                        )}
                      >
                        <span className={cn("grid size-7 shrink-0 place-items-center border-2 border-navy", s.pick === "one" ? "rounded-full" : "rounded-md", on ? "bg-navy text-white" : "bg-white")}>
                          {on ? <CheckGlyph className="size-4" /> : null}
                        </span>
                        {r.icon ? <Icon name={r.icon} size={32} /> : null}
                        <span className="flex-1 text-[17px] font-extrabold">{r.label}</span>
                        <span className={cn("text-right text-[15px] font-bold", r.price.startsWith("[") && "rounded bg-sun/45 px-1")}>{r.price}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          ) : null}

          {step === 1 ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[16px] font-extrabold">Preferred date</span>
                <input type="date" className="block min-h-14 w-full rounded-tile border-2 border-navy bg-white px-4 text-[17px]" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[16px] font-extrabold">Number of people</span>
                <input inputMode="numeric" placeholder="Roughly is fine" className="block min-h-14 w-full rounded-tile border-2 border-navy bg-white px-4 text-[17px] placeholder:text-muted/80" />
              </label>
            </div>
          ) : null}

          {step === steps.length - 1 ? (
            <div className="mt-5">
              <EnquiryForm subject="Custom trip" fields={["name", "phone", "email", "message"]} submitLabel="Request a call back" />
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-3">
            {step > 0 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            ) : null}
            {step < steps.length - 1 ? (
              <Button variant="dark" onClick={() => setStep(step + 1)} arrow>
                Next: {steps[step + 1].name}
              </Button>
            ) : null}
          </div>
        </div>

        <aside aria-label="Your trip so far" className="self-start rounded-card border-2 border-navy bg-ground p-4">
          <p className="flex items-center justify-between gap-2 text-[17px] font-extrabold">
            Your trip so far <SampleTag />
          </p>
          {summary.length ? (
            <dl className="mt-3 grid gap-3 text-[15px]">
              {summary.map((x) => (
                <div key={x.name}>
                  <dt className="font-extrabold">{x.name}</dt>
                  <dd>{x.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-3 text-[15px] text-muted">Nothing picked yet.</p>
          )}
          <p className="mt-4 border-t-2 border-navy/15 pt-3 text-[15px] font-bold">
            Total: <span className="rounded bg-sun/45 px-1">[YOUR PRICES]</span>
          </p>
        </aside>
      </div>
    </div>
  );
}
