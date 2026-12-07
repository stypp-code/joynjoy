"use client";

import { useState } from "react";
import { staffList, staffRoles } from "@/content/admin-sample";
import { useToast } from "../Toast";
import { Button } from "../Button";
import { Badge } from "../Chip";
import { Dialog } from "../Dialog";
import { AdminHeader, ConfirmDialog, SampleCell, TableFrame, td, th, tr } from "./ui";
import { PlusGlyph } from "../glyphs";

const input = "block min-h-12 w-full rounded-tile border-2 border-navy/15 bg-white px-3 text-[16px]";

export function Settings() {
  const toast = useToast();
  const [rows, setRows] = useState(staffList);
  const [adding, setAdding] = useState(false);
  const [del, setDel] = useState<string | null>(null);

  return (
    <>
      <AdminHeader
        title="Settings"
        icon="admin-gear"
        line="Who can sign in to the staff panel, and what each person can do."
        actions={<Button variant="primary" onClick={() => setAdding(true)}><PlusGlyph /> Add staff</Button>}
      />
      <h2 className="mb-3 text-[18px] font-extrabold">Staff</h2>
      <TableFrame label="Staff" minWidth={640}>
        <thead>
          <tr>
            <th scope="col" className={th}>Name</th>
            <th scope="col" className={th}>Email</th>
            <th scope="col" className={th}>Role</th>
            <th scope="col" className={th}><span className="sr-only">Remove</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.email} className={tr}>
              <td className={td}><SampleCell>{s.name}</SampleCell></td>
              <td className={td}>{s.email}</td>
              <td className={td}><Badge tone={s.role === "Manager" ? "navy" : "ground"} size="sm" className="py-1 text-[13px]">{s.role}</Badge></td>
              <td className={td}>
                {s.role === "Manager" ? <span className="text-[14px] text-muted">You</span> : <Button size="sm" variant="ghost" onClick={() => setDel(s.email)}>Remove</Button>}
              </td>
            </tr>
          ))}
        </tbody>
      </TableFrame>
      <p className="mt-3 text-[14px] text-muted">Passwords and keys are never shown here. Staff set their own password from the sign-in email.</p>

      <Dialog side open={adding} onClose={() => setAdding(false)} title="Add staff">
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            setRows((r) => [...r, { name: String(d.get("name") || "Sample Staff new"), email: String(d.get("email") || `staff${r.length + 1}@example.com`), role: String(d.get("role")) }]);
            setAdding(false);
            toast("Staff member added. Changes saved.");
          }}
        >
          <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Name</span><input name="name" className={input} /></label>
          <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Work email</span><input name="email" type="email" className={input} /></label>
          <label className="block"><span className="mb-1 block text-[14px] font-extrabold">Role</span>
            <select name="role" className={input}>{staffRoles.map((r) => <option key={r}>{r}</option>)}</select></label>
          <p className="text-[14px] text-muted">They get an email to set their own password. Preview: no email is sent.</p>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" variant="primary">Add staff</Button>
            <Button variant="outline" onClick={() => setAdding(false)}>Cancel</Button>
          </div>
        </form>
      </Dialog>

      <ConfirmDialog
        open={del !== null}
        title="Remove this staff member?"
        confirmLabel="Yes, remove"
        onClose={() => setDel(null)}
        onConfirm={() => {
          setRows((r) => r.filter((x) => x.email !== del));
          toast("Staff member removed.");
        }}
      >
        <p>{rows.find((x) => x.email === del)?.name} can no longer sign in to the staff panel. Their past actions stay in the logs.</p>
      </ConfirmDialog>
    </>
  );
}
