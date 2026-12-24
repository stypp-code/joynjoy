"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { destinations } from "@/content/destinations";
import { Stepper } from "./Stepper";
import { Button } from "./Button";
import { EnquiryForm } from "./forms";
import { CheckGlyph } from "./glyphs";
import { Icon } from "./Slot";

type Row = { label: string; price: ReactNode; icon?: string };

// Written out in full here: this is what keeps the code out of a build that has the switch off (lib/online.ts).
const LivePrice = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? dynamic(() => import("./LivePrices").then((m) => m.LivePrice)) : null;


const ASK = "Ask our team";

const steps: { name: string; title: string; line: string; rows?: Row[]; pick?: "one" | "many" }[] = [
  {
    name: "Who",
    title: "Who is coming?",
    line: "Pick the kind of group. We shape the day around it.",
    pick: "one",
    rows: [
      { label: "Family or friends", price: "Day tickets", icon: "family" },
      { label: "School or college group", price: "Price on enquiry", icon: "graduation-cap" },
      { label: "Company team", price: "See corporate plans", icon: "briefcase" },
    ],
  },
  {
    name: "When",
    title: "When do you want to come?",
    line: "Pick a rough date. We confirm it with you, and the park is open all year.",
  },
  {
    name: "Tickets",
    title: "Park tickets",
    line: LivePrice ? "Pick who is coming." : "The same price online and at the gate.",
    pick: "many",
    rows: [
      { label: "Adult day ticket", price: LivePrice ? <LivePrice kinds={["adult"]} after=" each" /> : "₹789 each", icon: "ticket" },
      { label: "Child, senior citizen or disabled", price: LivePrice ? <LivePrice kinds={["child", "senior", "disabled"]} after=" each" /> : "₹636 each", icon: "ticket" },
    ],
  },
  {
    name: "Food",
    title: "Meals in the park",
    line: "Outside food is not allowed, so tell us what your group would like.",
    pick: "many",
    rows: [
      { label: "Vegetarian meals", price: ASK, icon: "veg-plate" },
      { label: "Non-vegetarian meals", price: ASK, icon: "chicken-leg" },
      { label: "Taste of China", price: ASK, icon: "noodle-bowl" },
      { label: "Snacks, drinks and ice cream", price: ASK, icon: "ice-cream" },
    ],
  },
  {
    name: "Extras",
    title: "Lockers and wrist bands",
    line: "Add what your group needs on the day.",
    pick: "many",
    rows: [
      { label: "Lockers", price: "For rent", icon: "locker" },
      { label: "Prepaid wrist bands", price: "Refundable deposit", icon: "wrist-band" },
    ],
  },
  {
    name: "Stay and travel",
    title: "Stay, travel and nearby places",
    line: "Make it a trip. Pick what you want us to help with.",
    pick: "many",
    rows: [
      { label: "Stay for the night", price: ASK, icon: "palm-tree" },
      { label: "Shuttle from Honnavar station", price: ASK, icon: "bus" },
      ...destinations.slice(0, 4).map((d) => ({ label: `Visit ${d.name}`, price: `${d.km} km`, icon: "map-pin" })),
    ],
  },
  { name: "Send", title: "Your details", line: "Send your plan on WhatsApp and our team replies with the details." },
];

/** Seven-step custom trip request. The last step sends the choices to the park on WhatsApp. */
export function CustomTrip() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<Record<number, string[]>>({ 0: ["Family or friends"] });
  const [when, setWhen] = useState("");
  const [people, setPeople] = useState("");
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
  const all = [
    ...summary,
    ...(when ? [{ name: "Date", items: [when] }] : []),
    ...(people ? [{ name: "People", items: [people] }] : []),
  ];

  return (
    <div className="rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)] md:p-8">
      <Stepper steps={steps.map((x) => x.name)} current={step} onSelect={setStep} />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <p className="text-[14px] font-extrabold tracking-[0.14em] text-slate uppercase">
            Step {step + 1} of {steps.length}
          </p>
          <h3 className="mt-1 font-splash text-[30px] leading-none uppercase md:text-[38px]">{s.title}</h3>
          <p className="mt-2 text-[17px] text-slate">{s.line}</p>

          {s.rows ? (
            <fieldset className="mt-5">
              <legend className="sr-only">{s.title}</legend>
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
                          "flex min-h-16 w-full items-center gap-3 rounded-tile border-2 px-4 py-2 text-left transition max-[359px]:flex-wrap max-[359px]:gap-y-0",
                          on ? "border-teal bg-teal/20" : "border-navy/15 bg-white hover:bg-ground",
                        )}
                      >
                        <span className={cn("grid size-7 shrink-0 place-items-center border-2", s.pick === "one" ? "rounded-full" : "rounded-md", on ? "border-navy bg-navy text-white" : "border-navy/25 bg-white")}>
                          {on ? <CheckGlyph className="size-4" /> : null}
                        </span>
                        {r.icon ? <Icon name={r.icon} size={26} className="hidden sm:block" /> : null}
                        <span className="flex-1 text-[17px] font-extrabold">{r.label}</span>
                        <span className="text-right text-[14px] font-bold text-slate max-[359px]:basis-full max-[359px]:pl-10 max-[359px]:text-left">{r.price}</span>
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
                <input type="date" value={when} onChange={(e) => setWhen(e.target.value)} className="block min-h-[52px] w-full rounded-tile border-2 border-navy/15 bg-white px-4 text-[17px]" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[16px] font-extrabold">Number of people</span>
                <input inputMode="numeric" value={people} onChange={(e) => setPeople(e.target.value)} placeholder="Roughly is fine" className="block min-h-[52px] w-full rounded-tile border-2 border-navy/15 bg-white px-4 text-[17px] placeholder:text-slate/70" />
              </label>
            </div>
          ) : null}

          {step === steps.length - 1 ? (
            <div className="mt-5">
              <EnquiryForm
                title="Custom trip request"
                fields={["name", "phone", "email", "message"]}
                extra={all.map((x) => (
                  <input key={x.name} type="hidden" name={x.name} value={x.items.join(", ")} />
                ))}
              />
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-3">
            {step > 0 ? (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            ) : null}
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep(step + 1)} arrow>
                Next: {steps[step + 1].name}
              </Button>
            ) : null}
          </div>
        </div>

        <aside aria-label="Your trip so far" className="self-start rounded-card bg-ground p-4">
          <p className="text-[17px] font-extrabold">Your trip so far</p>
          {all.length ? (
            <dl className="mt-3 grid gap-3 text-[15px]">
              {all.map((x) => (
                <div key={x.name}>
                  <dt className="font-extrabold">{x.name}</dt>
                  <dd>{x.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-3 text-[15px] text-slate">Nothing picked yet.</p>
          )}
          <p className="mt-4 border-t border-navy/15 pt-3 text-[15px] font-bold">Our team replies with the total on WhatsApp.</p>
        </aside>
      </div>
    </div>
  );
}
