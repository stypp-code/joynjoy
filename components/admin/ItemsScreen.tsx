"use client";

import { useState } from "react";
import { useToast } from "../Toast";
import { Button } from "../Button";
import { Dialog } from "../Dialog";
import { Toggle } from "../Stepper";
import { Slot } from "../Slot";
import { AdminHeader, ConfirmDialog, EmptyState, Ph, SampleCell, StatePreview, TableFrame, td, th, tr } from "./ui";
import { PlusGlyph } from "../glyphs";

const input = "block min-h-12 w-full rounded-tile border-2 border-navy/15 bg-white px-3 text-[16px]";

type Item = { name: string; group: string; price: string; on: boolean; sizes?: string; stock?: number };

/** Food items and shop items share one screen: table, add or edit side form, delete confirm. */
export function ItemsScreen({
  kind,
  title,
  icon,
  line,
  groups,
  items,
  photoSlot,
}: {
  kind: "food" | "shop";
  title: string;
  icon: string;
  line: string;
  groups: string[];
  items: Item[];
  photoSlot: string;
}) {
  const toast = useToast();
  const [rows, setRows] = useState<Item[]>(items);
  const [edit, setEdit] = useState<Item | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [del, setDel] = useState<string | null>(null);
  const [preview, setPreview] = useState<"normal" | "empty" | "error">("normal");
  const shown = preview === "empty" ? [] : rows;
  const shop = kind === "shop";
  const blank: Item = { name: "", group: groups[0], price: shop ? "[YOUR PRICES]" : "[YOUR MEAL PRICES]", on: true, ...(shop ? { sizes: "", stock: 0 } : {}) };

  return (
    <>
      <AdminHeader
        title={title}
        icon={icon}
        line={line}
        actions={
          <>
            <StatePreview value={preview} onChange={setPreview} />
            <Button variant="primary" onClick={() => { setEdit(blank); setIsNew(true); }}><PlusGlyph /> Add item</Button>
          </>
        }
      />
      {preview === "error" ? (
        <div className="rounded-tile border-2 border-navy/15 bg-coral/15 p-5" role="alert">
          <p className="text-[18px] font-extrabold">Could not load the items</p>
          <p className="text-[15px]">Check the connection and try again. Nothing was changed.</p>
          <Button variant="dark" size="sm" className="mt-3" onClick={() => setPreview("normal")}>Try again</Button>
        </div>
      ) : shown.length === 0 ? (
        <EmptyState title="No items yet" line={`Add the first ${shop ? "shop item" : "dish"}. It shows in booking step 3 when it is switched on.`} action={<Button variant="outline" onClick={() => { setEdit(blank); setIsNew(true); }}>Add item</Button>} />
      ) : (
        <TableFrame label={title} minWidth={shop ? 940 : 760}>
          <thead>
            <tr>
              <th scope="col" className={th}>Name</th>
              <th scope="col" className={th}>Group</th>
              {shop ? <th scope="col" className={th}>Sizes</th> : null}
              <th scope="col" className={th}>Price</th>
              {shop ? <th scope="col" className={th}>Stock</th> : null}
              <th scope="col" className={th}>Available</th>
              <th scope="col" className={th}><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {shown.map((it) => (
              <tr key={it.name} className={tr}>
                <td className={td}><SampleCell>{it.name}</SampleCell></td>
                <td className={td}>{it.group}</td>
                {shop ? <td className={td}>{it.sizes}</td> : null}
                <td className={td}><Ph>{it.price}</Ph></td>
                {shop ? <td className={`${td} tabular-nums`}>{it.stock === 0 ? "Out of stock" : it.stock}</td> : null}
                <td className={td}>
                  <Toggle
                    checked={it.on}
                    label={`${it.name} available`}
                    onChange={(v) => {
                      setRows((r) => r.map((x) => (x.name === it.name ? { ...x, on: v } : x)));
                      toast(`${it.name} ${v ? "available" : "hidden"}. Changes saved.`);
                    }}
                  />
                </td>
                <td className={`${td} whitespace-nowrap`}>
                  <Button size="sm" variant="outline" onClick={() => { setEdit(it); setIsNew(false); }}>Edit</Button>{" "}
                  <Button size="sm" variant="ghost" onClick={() => setDel(it.name)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </TableFrame>
      )}

      <Dialog side open={edit !== null} onClose={() => setEdit(null)} title={isNew ? "Add item" : `Edit ${edit?.name ?? "item"}`}>
        {edit ? (
          <form
            key={edit.name || "new"}
            className="grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              const next: Item = {
                name: String(d.get("name") || "Sample new item"),
                group: String(d.get("group")),
                price: String(d.get("price") || blank.price),
                on: edit.on,
                ...(shop ? { sizes: String(d.get("sizes") || "None"), stock: Number(d.get("stock") || 0) } : {}),
              };
              setRows((r) => (isNew ? [next, ...r] : r.map((x) => (x.name === edit.name ? next : x))));
              setEdit(null);
              toast("Changes saved");
            }}
          >
            <div className="w-40 overflow-hidden rounded-tile border-2 border-navy/15">
              <Slot id={photoSlot} alt="Item photo" />
            </div>
            <p className="-mt-2 text-[14px] text-muted">Photo upload opens when the panel is live.</p>
            <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Name</span>
              <input name="name" defaultValue={edit.name} className={input} /></label>
            <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Group</span>
              <select name="group" defaultValue={edit.group} className={input}>{groups.map((g) => <option key={g}>{g}</option>)}</select></label>
            {shop ? (
              <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Sizes</span>
                <input name="sizes" defaultValue={edit.sizes} placeholder="For example S, M, L" className={input} /></label>
            ) : null}
            <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Price</span>
              <input name="price" defaultValue={edit.price} className={input} /></label>
            {shop ? (
              <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Stock</span>
                <input name="stock" inputMode="numeric" defaultValue={edit.stock} className={input} /></label>
            ) : null}
            <div className="flex items-center gap-3">
              <span className="text-[16px] font-extrabold">Available</span>
              <Toggle checked={edit.on} label="Available" onChange={(v) => setEdit({ ...edit, on: v })} />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button type="submit" variant="primary">Save item</Button>
              <Button variant="outline" onClick={() => setEdit(null)}>Cancel</Button>
            </div>
          </form>
        ) : null}
      </Dialog>

      <ConfirmDialog
        open={del !== null}
        title={`Delete ${del ?? "item"}?`}
        confirmLabel="Yes, delete item"
        onClose={() => setDel(null)}
        onConfirm={() => {
          setRows((r) => r.filter((x) => x.name !== del));
          toast(`${del} deleted.`);
        }}
      >
        <p>{del} disappears from booking step 3 and the {shop ? "shop" : "food"} list. Orders already paid are not affected. This cannot be undone.</p>
      </ConfirmDialog>
    </>
  );
}
