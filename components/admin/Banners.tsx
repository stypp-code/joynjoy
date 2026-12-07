"use client";

import { useState } from "react";
import { banners as sample } from "@/content/admin-sample";
import { useToast } from "../Toast";
import { Button } from "../Button";
import { Dialog } from "../Dialog";
import { Toggle } from "../Stepper";
import { SampleTag } from "../Chip";
import { AdminHeader, ConfirmDialog, Ph } from "./ui";
import { CloseGlyph, PlusGlyph } from "../glyphs";

const input = "block min-h-12 w-full rounded-tile border-2 border-navy/15 bg-white px-3 text-[16px]";
const places = ["Announcement bar", "Home strip"];

function BannerPreview({ text, where }: { text: string; where: string }) {
  return where === "Announcement bar" ? (
    <div className="flex min-h-11 items-center justify-between gap-3 rounded-md bg-navy px-3 py-2 text-[14px] font-bold text-white">
      <span className="min-w-0 break-words">{text || "Banner text"}</span>
      <CloseGlyph className="size-4 shrink-0" />
    </div>
  ) : (
    <div className="rounded-md border-2 border-navy/15 bg-sun px-4 py-3">
      <p className="font-display text-[22px] leading-tight tracking-wide break-words uppercase">{text || "Banner text"}</p>
    </div>
  );
}

export function Banners() {
  const toast = useToast();
  const [rows, setRows] = useState(sample);
  const [adding, setAdding] = useState(false);
  const [del, setDel] = useState<string | null>(null);
  const [draft, setDraft] = useState({ text: "Park closed on [DATE]", where: places[0], from: "", to: "" });

  return (
    <>
      <AdminHeader
        title="Banners"
        icon="admin-megaphone"
        line="Short notices for the announcement bar above the top strip, or the strip on the home page."
        actions={<Button variant="primary" onClick={() => setAdding(true)}><PlusGlyph /> Add banner</Button>}
      />
      <ul className="grid gap-4">
        {rows.map((b) => (
          <li key={b.id} className="grid gap-4 rounded-card border-2 border-navy/15 bg-white p-4 md:grid-cols-[1.4fr_1fr_auto] md:items-center">
            <div className="min-w-0">
              <BannerPreview text={b.text} where={b.where} />
            </div>
            <div className="text-[15px]">
              <p className="flex items-center gap-2 font-extrabold">{b.where} <SampleTag /></p>
              <p className="text-muted">Shows <Ph>{b.from}</Ph> to <Ph>{b.to}</Ph></p>
            </div>
            <div className="flex items-center gap-2">
              <Toggle
                checked={b.on}
                label={`Banner: ${b.text}`}
                onChange={(v) => {
                  setRows((r) => r.map((x) => (x.id === b.id ? { ...x, on: v } : x)));
                  toast(`Banner switched ${v ? "on" : "off"}. Changes saved.`);
                }}
              />
              <Button size="sm" variant="ghost" onClick={() => setDel(b.id)}>Delete</Button>
            </div>
          </li>
        ))}
      </ul>

      <Dialog side open={adding} onClose={() => setAdding(false)} title="Add banner">
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            setRows((r) => [...r, { id: `b${r.length + 1}-${Date.now()}`, text: draft.text, where: draft.where, from: draft.from || "[DATE]", to: draft.to || "[DATE]", on: false }]);
            setAdding(false);
            toast("Banner added, switched off. Changes saved.");
          }}
        >
          <div>
            <p className="mb-2 text-[13px] font-extrabold tracking-wide text-muted uppercase">Live preview</p>
            <BannerPreview text={draft.text} where={draft.where} />
          </div>
          <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Text</span>
            <input value={draft.text} maxLength={90} onChange={(e) => setDraft({ ...draft, text: e.target.value })} className={input} />
            <span className="mt-1 block text-[13px] text-muted">{draft.text.length} of 90 characters. Keep it to one line.</span></label>
          <fieldset>
            <legend className="mb-1 text-[14px] font-extrabold">Where it shows</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {places.map((p) => (
                <label key={p} className="flex min-h-12 items-center gap-3 rounded-tile border-2 border-navy/15 bg-white px-3 font-bold">
                  <input type="radio" name="where" checked={draft.where === p} onChange={() => setDraft({ ...draft, where: p })} className="size-5 accent-navy" />
                  {p}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid grid-cols-2 gap-3">
            <label className="block"><span className="mb-1 block text-[14px] font-extrabold">From</span>
              <input type="date" value={draft.from} onChange={(e) => setDraft({ ...draft, from: e.target.value })} className={input} /></label>
            <label className="block"><span className="mb-1 block text-[14px] font-extrabold">To</span>
              <input type="date" value={draft.to} onChange={(e) => setDraft({ ...draft, to: e.target.value })} className={input} /></label>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" variant="primary">Save banner</Button>
            <Button variant="outline" onClick={() => setAdding(false)}>Cancel</Button>
          </div>
        </form>
      </Dialog>

      <ConfirmDialog
        open={del !== null}
        title="Delete this banner?"
        confirmLabel="Yes, delete banner"
        onClose={() => setDel(null)}
        onConfirm={() => {
          setRows((r) => r.filter((x) => x.id !== del));
          toast("Banner deleted.");
        }}
      >
        <p>&ldquo;{rows.find((x) => x.id === del)?.text}&rdquo; stops showing on the site at once. This cannot be undone.</p>
      </ConfirmDialog>
    </>
  );
}
