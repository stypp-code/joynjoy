"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field } from "../forms";
import { Button } from "../Button";
import { CloseGlyph } from "../glyphs";

/** Staff sign-in. Preview only: no account is checked, nothing is sent. */
export function SignInForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const next: Record<string, string> = {};
        if (!/^\S+@\S+\.\S+$/.test(String(data.get("email") ?? ""))) next.email = "Enter your work email, like name@example.com.";
        if (!String(data.get("password") ?? "")) next.password = "Enter your password.";
        setErrors(next);
        if (Object.keys(next).length || failed) return;
        setBusy(true);
        window.setTimeout(() => router.push("/admin/dashboard/"), 600);
      }}
    >
      {failed ? (
        <div role="alert" className="flex gap-3 rounded-tile border-2 border-navy/15 bg-coral/15 p-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-navy/15 bg-coral">
            <CloseGlyph />
          </span>
          <div>
            <p className="font-extrabold">That email and password do not match</p>
            <p className="text-[15px]">Check both and try again. A manager can reset your password from Settings.</p>
          </div>
        </div>
      ) : null}
      <Field label="Work email" name="email" type="email" inputMode="email" autoComplete="username" required error={errors.email} />
      <Field label="Password" name="password" type="password" autoComplete="current-password" required error={errors.password} />
      <Button type="submit" variant="primary" size="lg" loading={busy} className="w-full" arrow>
        Sign in
      </Button>
      <label className="flex min-h-12 items-center gap-3 rounded-tile border-2 border-dashed border-navy px-3 text-[14px] font-bold">
        <input type="checkbox" checked={failed} onChange={(e) => setFailed(e.target.checked)} className="size-5 accent-navy" />
        Preview: show the sign-in error state
      </label>
    </form>
  );
}
