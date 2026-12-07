"use client";

import { useState } from "react";
import { coupons as sampleCoupons } from "@/content/admin-sample";
import { useToast } from "../Toast";
import { Button } from "../Button";
import { Dialog } from "../Dialog";
import { Toggle } from "../Stepper";
import { AdminHeader, ConfirmDialog, EmptyState, Ph, SampleCell, TableFrame, td, th, tr } from "./ui";
import { PlusGlyph } from "../glyphs";

const input = "block min-h-12 w-full rounded-tile border-2 border-navy/15 bg-white px-3 text-[16px]";
const audiences = ["Inaugural", "Regional visitors", "School", "College", "Weekday", "Bulk booking", "Corporates"];

export function Coupons() {
  const toast = useToast();
  const [rows, setRows] = useState(sampleCoupons);
  const [adding, setAdding] = useState(false);
  const [del, setDel] = useState<string | null>(null);
  const [draft, setDraft] = useState({ code: "SAMPLE-NEW", discount: "[XX]", audience: audiences[0], from: "", to: "", term: "[YOUR OFFER DETAILS]" });

  return (
    <>
      <AdminHeader
        title="Coupons"
        icon="admin-coupon"
        line="Codes guests type at booking step 2. Switch one off to stop it at once."
        actions={<Button variant="primary" onClick={() => setAdding(true)}><PlusGlyph /> Add coupon</Button>}
      />
      {rows.length === 0 ? (
        <EmptyState title="No coupons yet" line="Add a coupon to give a group or season a discount." action={<Button variant="outline" onClick={() => setAdding(true)}>Add coupon</Button>} />
      ) : (
        <TableFrame label="Coupons" minWidth={920}>
          <thead>
            <tr>
              <th scope="col" className={th}>Code</th>
              <th scope="col" className={th}>Discount</th>
              <th scope="col" className={th}>Valid from</th>
              <th scope="col" className={th}>Valid to</th>
              <th scope="col" className={th}>Audience</th>
              <th scope="col" className={th}>Times used</th>
              <th scope="col" className={th}>On or off</th>
              <th scope="col" className={th}><span className="sr-only">Delete</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.code} className={tr}>
                <td className={td}><SampleCell>{c.code}</SampleCell></td>
                <td className={td}><Ph>{c.discount}</Ph></td>
                <td className={td}><Ph>{c.from}</Ph></td>
                <td className={td}><Ph>{c.to}</Ph></td>
                <td className={td}>{c.audience}</td>
                <td className={`${td} tabular-nums`}>{c.used}</td>
                <td className={td}>
                  <Toggle
                    checked={c.on}
                    label={`Coupon ${c.code}`}
                    onChange={(v) => {
                      setRows((r) => r.map((x) => (x.code === c.code ? { ...x, on: v } : x)));
                      toast(`${c.code} switched ${v ? "on" : "off"}. Changes saved.`);
                    }}
                  />
                </td>
                <td className={td}>
                  <Button size="sm" variant="ghost" onClick={() => setDel(c.code)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </TableFrame>
      )}

      <Dialog side open={adding} onClose={() => setAdding(false)} title="Add coupon">
        <form
          noValidate
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            setRows((r) => [{ code: draft.code.toUpperCase() || "SAMPLE-NEW", audience: draft.audience, discount: `${draft.discount}%`, from: draft.from || "[DATE]", to: draft.to || "[DATE]", used: 0, on: false }, ...r]);
            setAdding(false);
            toast("Coupon added, switched off. Changes saved.");
          }}
        >
          <div className="rounded-tile border-2 border-navy/15 bg-white p-3">
            <p className="mb-2 text-[13px] font-extrabold tracking-wide text-muted uppercase">Live preview</p>
            <article className="overflow-hidden rounded-tile border-2 border-navy/15">
              <div className="bg-coral px-4 py-3">
                <p className="font-display text-[40px] leading-none">{draft.discount || "[XX]"}% OFF</p>
                <p className="text-[14px] font-extrabold">{draft.audience}</p>
              </div>
              <div className="border-t-2 border-dashed border-navy bg-white px-4 py-3 text-[15px]">
                <p className="font-bold">{draft.term}</p>
                <p className="mt-1 text-muted">Code {draft.code.toUpperCase() || "SAMPLE-NEW"} · {draft.from || "[DATE]"} to {draft.to || "[DATE]"}</p>
              </div>
            </article>
          </div>
          <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Code</span>
            <input value={draft.code} onChange={(e) => setDraft({ ...draft, code: e.target.value })} className={`${input} uppercase`} /></label>
          <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Discount (%)</span>
            <input value={draft.discount} onChange={(e) => setDraft({ ...draft, discount: e.target.value })} inputMode="numeric" className={input} /></label>
          <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Audience</span>
            <select value={draft.audience} onChange={(e) => setDraft({ ...draft, audience: e.target.value })} className={input}>
              {audiences.map((a) => <option key={a}>{a}</option>)}
            </select></label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Valid from</span>
              <input type="date" value={draft.from} onChange={(e) => setDraft({ ...draft, from: e.target.value })} className={input} /></label>
            <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Valid to</span>
              <input type="date" value={draft.to} onChange={(e) => setDraft({ ...draft, to: e.target.value })} className={input} /></label>
          </div>
          <label className="block"><span className="mb-1 block text-[14px] font-extrabold">One-line term</span>
            <input value={draft.term} onChange={(e) => setDraft({ ...draft, term: e.target.value })} className={input} /></label>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" variant="primary">Save coupon</Button>
            <Button variant="outline" onClick={() => setAdding(false)}>Cancel</Button>
          </div>
        </form>
      </Dialog>

      <ConfirmDialog
        open={del !== null}
        title={`Delete coupon ${del ?? ""}?`}
        confirmLabel="Yes, delete coupon"
        onClose={() => setDel(null)}
        onConfirm={() => {
          setRows((r) => r.filter((x) => x.code !== del));
          toast(`Coupon ${del} deleted.`);
        }}
      >
        <p>Guests can no longer use {del}. Bookings that already used it keep their discount. This cannot be undone.</p>
      </ConfirmDialog>
    </>
  );
}
