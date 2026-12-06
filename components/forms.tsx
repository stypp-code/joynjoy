"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { CheckGlyph } from "./glyphs";

const inputCls =
  "block w-full min-h-14 rounded-tile border-2 border-navy bg-white px-4 text-[17px] text-navy placeholder:text-muted/80 aria-[invalid=true]:border-coral aria-[invalid=true]:bg-coral/10 disabled:bg-slot";

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  inputMode?: "text" | "numeric" | "tel" | "email";
  autoComplete?: string;
  placeholder?: string;
  as?: "input" | "textarea" | "select";
  options?: string[];
  defaultValue?: string;
  dark?: boolean;
  className?: string;
};

/** One column, label above, large input, helper text under, error in plain words. */
export function Field({
  label,
  name,
  type = "text",
  hint,
  error,
  required,
  inputMode,
  autoComplete,
  placeholder,
  as = "input",
  options,
  defaultValue,
  dark,
  className,
}: FieldProps) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: cn(inputCls, as === "textarea" && "min-h-28 py-3"),
    defaultValue,
  };
  return (
    <div className={className}>
      <label htmlFor={id} className={cn("mb-1.5 block text-[16px] font-extrabold", dark && "text-white")}>
        {label}
        {required ? <span className="font-bold text-muted"> (required)</span> : null}
      </label>
      {as === "textarea" ? (
        <textarea rows={4} placeholder={placeholder} {...common} />
      ) : as === "select" ? (
        <select {...common}>
          {options?.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input type={type} inputMode={inputMode} autoComplete={autoComplete} placeholder={placeholder} {...common} />
      )}
      {error ? (
        <p id={`${id}-err`} className={cn("mt-1.5 border-l-4 border-coral pl-2 text-[15px] font-bold", dark ? "text-white" : "text-navy")}>
          {error}
        </p>
      ) : null}
      {hint ? (
        <p id={`${id}-hint`} className={cn("mt-1.5 text-[14px]", dark ? "text-white/85" : "text-muted")}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** Shown after any form "submits": this preview never sends data. */
export function PreviewSent({ children, onReset }: { children?: ReactNode; onReset?: () => void }) {
  return (
    <div role="status" className="rounded-card border-2 border-navy bg-lime p-5 shadow-hard">
      <p className="flex items-center gap-2 text-[18px] font-extrabold">
        <CheckGlyph /> Looks good
      </p>
      <p className="mt-1 text-[16px]">
        {children ?? "This is a preview, so nothing was sent. The form goes live when the site launches."}
      </p>
      {onReset ? (
        <button type="button" onClick={onReset} className="mt-3 min-h-12 font-extrabold underline underline-offset-4">
          Start again
        </button>
      ) : null}
    </div>
  );
}

const phoneOk = (v: string) => /^(\+?91[\s-]?)?[6-9]\d{4}\s?\d{5}$/.test(v.trim());

export function NewsletterForm({ dark, labelledBy }: { dark?: boolean; labelledBy?: string }) {
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <p role="status" className={cn("rounded-tile border-2 p-4 font-bold", dark ? "border-white" : "border-navy bg-white")}>
        Preview only: nothing was sent. Sign-up opens when the site goes live.
      </p>
    );
  return (
    <form
      noValidate
      aria-labelledby={labelledBy}
      onSubmit={(e) => {
        e.preventDefault();
        const email = String(new FormData(e.currentTarget).get("email") ?? "");
        if (!/^\S+@\S+\.\S+$/.test(email)) setError("Enter an email address, like name@example.com.");
        else setSent(true);
      }}
      className="flex flex-col gap-3 sm:flex-row sm:items-start"
    >
      <Field
        label="Email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        error={error}
        dark={dark}
        className="flex-1"
      />
      <Button type="submit" variant={dark ? "primary" : "dark"} className="sm:mt-8">
        Subscribe
      </Button>
    </form>
  );
}

/** Enquiry form used by Packages, Contact and Careers. Validates in the browser, sends nothing. */
export function EnquiryForm({
  subject,
  fields = ["name", "phone", "group", "date", "message"],
  submitLabel = "Send enquiry",
  extra,
}: {
  subject?: string;
  fields?: ("name" | "phone" | "email" | "group" | "date" | "message" | "role" | "file")[];
  submitLabel?: string;
  extra?: ReactNode;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  if (sent) return <PreviewSent onReset={() => setSent(false)} />;
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const next: Record<string, string> = {};
        if (fields.includes("name") && !String(data.get("name") ?? "").trim()) next.name = "Please enter your name.";
        if (fields.includes("phone") && !phoneOk(String(data.get("phone") ?? "")))
          next.phone = "Enter a 10-digit Indian mobile number, like 98765 43210.";
        if (fields.includes("email") && !/^\S+@\S+\.\S+$/.test(String(data.get("email") ?? "")))
          next.email = "Enter an email address, like name@example.com.";
        setErrors(next);
        if (Object.keys(next).length === 0) setSent(true);
      }}
      className="grid gap-5"
    >
      {subject ? (
        <p className="rounded-tile border-2 border-navy bg-aqua px-4 py-3 font-extrabold">
          About: <span className="font-bold">{subject}</span>
        </p>
      ) : null}
      {fields.includes("name") && <Field label="Your name" name="name" autoComplete="name" required error={errors.name} />}
      {fields.includes("phone") && (
        <Field
          label="Phone number"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          hint="We call or WhatsApp you on this number."
          error={errors.phone}
        />
      )}
      {fields.includes("email") && (
        <Field label="Email" name="email" type="email" inputMode="email" autoComplete="email" required error={errors.email} />
      )}
      {fields.includes("group") && <Field label="Group size" name="group" inputMode="numeric" hint="Roughly is fine." />}
      {fields.includes("date") && <Field label="Preferred date" name="date" type="date" />}
      {fields.includes("file") && (
        <Field label="Resume (PDF)" name="file" type="file" hint="Upload opens when the site goes live." />
      )}
      {extra}
      {fields.includes("message") && <Field label="Message" name="message" as="textarea" placeholder="Anything we should know?" />}
      <div>
        <Button type="submit" variant="dark" arrow>
          {submitLabel}
        </Button>
        <p className="mt-2 text-[14px] text-muted">Preview: nothing is sent from this form yet.</p>
      </div>
    </form>
  );
}
