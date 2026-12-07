"use client";

import { useState } from "react";
import { priceLog } from "@/content/admin-sample";
import { ADULT_PRICE, CONCESSION_PRICE } from "@/content/prices";
import { useToast } from "../Toast";
import { Button } from "../Button";
import { SampleTag } from "../Chip";
import { AdminHeader, Ph, TableFrame, td, th, tr } from "./ui";

const fields = [
  { id: "adult", label: "Adult", value: ADULT_PRICE },
  { id: "child", label: "Child", value: CONCESSION_PRICE },
  { id: "senior", label: "Senior citizen", value: CONCESSION_PRICE },
  { id: "disabled", label: "Disabled", value: CONCESSION_PRICE },
];

export function Prices() {
  const toast = useToast();
  const [values, setValues] = useState<Record<string, string>>(Object.fromEntries(fields.map((f) => [f.id, String(f.value)])));
  const [errors, setErrors] = useState<Record<string, string>>({});
  return (
    <>
      <AdminHeader title="Ticket prices" icon="admin-price-tag" line="The same prices show online and at the gate. Changes go live for new bookings only." />
      <form
        noValidate
        className="max-w-3xl rounded-card border-2 border-navy/15 bg-white p-5 md:p-6"
        onSubmit={(e) => {
          e.preventDefault();
          const next: Record<string, string> = {};
          for (const f of fields) if (!/^\d{1,5}$/.test(values[f.id].trim())) next[f.id] = "Enter a whole number of rupees, like 789.";
          setErrors(next);
          if (!Object.keys(next).length) toast("Changes saved");
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.id}>
              <label htmlFor={`price-${f.id}`} className="mb-1.5 block text-[16px] font-extrabold">{f.label}</label>
              <div className="flex items-center rounded-tile border-2 border-navy/15 bg-white has-[input[aria-invalid=true]]:border-coral">
                <span className="pl-4 text-[17px] font-extrabold">Rs</span>
                <input
                  id={`price-${f.id}`}
                  inputMode="numeric"
                  value={values[f.id]}
                  onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}
                  aria-invalid={errors[f.id] ? true : undefined}
                  aria-describedby={errors[f.id] ? `price-${f.id}-err` : undefined}
                  className="min-h-14 w-full rounded-tile bg-transparent px-3 text-[18px] font-extrabold tabular-nums outline-offset-0"
                />
              </div>
              {errors[f.id] ? <p id={`price-${f.id}-err`} className="mt-1.5 border-l-4 border-coral pl-2 text-[15px] font-bold">{errors[f.id]}</p> : null}
            </div>
          ))}
        </div>
        <p className="mt-5 rounded-tile border-2 border-navy/15 bg-ground p-4 text-[16px]">
          Tax: <Ph>[YOUR TAX RULE]</Ph>
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button type="submit" variant="primary">Save changes</Button>
          <Button variant="ghost" onClick={() => { setValues(Object.fromEntries(fields.map((f) => [f.id, String(f.value)]))); setErrors({}); }}>
            Undo edits
          </Button>
        </div>
      </form>

      <section aria-labelledby="log-h" className="mt-8 max-w-3xl">
        <h2 id="log-h" className="mb-3 flex items-center gap-2 text-[18px] font-extrabold">Change log <SampleTag /></h2>
        <TableFrame label="Price change log" minWidth={560}>
          <thead>
            <tr>
              <th scope="col" className={th}>When</th>
              <th scope="col" className={th}>Who</th>
              <th scope="col" className={th}>What changed</th>
            </tr>
          </thead>
          <tbody>
            {priceLog.map((l) => (
              <tr key={l.what} className={tr}>
                <td className={td}>{l.when}</td>
                <td className={td}>{l.who}</td>
                <td className={td}>{l.what}</td>
              </tr>
            ))}
          </tbody>
        </TableFrame>
      </section>
    </>
  );
}
