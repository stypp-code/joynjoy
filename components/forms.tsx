"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { CheckGlyph } from "./glyphs";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppNumber } from "./ParkLink";

const inputCls =
  "block w-full min-h-[52px] rounded-tile border-2 border-navy/15 bg-white px-4 text-[17px] text-navy placeholder:text-slate/70 focus:border-teal aria-[invalid=true]:border-coral aria-[invalid=true]:bg-coral/10 disabled:bg-slot";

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
        {required ? <span className={cn("font-bold", dark ? "text-white/75" : "text-slate")}> (required)</span> : null}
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
        <p id={`${id}-err`} role="alert" className={cn("mt-1.5 border-l-4 border-coral pl-2 text-[15px] font-bold", dark ? "text-white" : "text-coral-ink")}>
          {error}
        </p>
      ) : null}
      {hint ? (
        <p id={`${id}-hint`} className={cn("mt-1.5 text-[14px]", dark ? "text-white/85" : "text-slate")}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** Shown after a form opens WhatsApp with the visitor's message. */
export function WhatsAppSent({ href, onReset }: { href: string; onReset?: () => void }) {
  return (
    <div role="status" className="rounded-card bg-teal/25 p-5">
      <p className="flex items-center gap-2 text-[18px] font-extrabold">
        <CheckGlyph /> WhatsApp is opening with your message
      </p>
      <p className="mt-1 text-[16px] leading-relaxed">
        Press send in WhatsApp and our team replies there. If it did not open,{" "}
        <a href={href} target="_blank" rel="noopener noreferrer" className="font-extrabold underline underline-offset-4">
          open WhatsApp
        </a>{" "}
        or call <a href="tel:+919739777566" className="font-extrabold underline underline-offset-4">+91 97397 77566</a>.
      </p>
      {onReset ? (
        <button type="button" onClick={onReset} className="mt-3 min-h-11 font-extrabold underline underline-offset-4">
          Write another message
        </button>
      ) : null}
    </div>
  );
}

const phoneOk = (v: string) => /^(\+?91[\s-]?)?[6-9]\d{4}\s?\d{5}$/.test(v.trim());

const labels: Record<string, string> = {
  name: "Name",
  phone: "Phone",
  email: "Email",
  group: "Group size",
  date: "Preferred date",
  role: "Role",
  message: "Message",
};

/**
 * Enquiry form used by Packages, Contact, Careers and Custom trip. Checks the fields in the
 * browser, then opens WhatsApp with them, ready to send to the park.
 */
export function EnquiryForm({
  subject,
  title = "Enquiry",
  fields = ["name", "phone", "group", "date", "message"],
  submitLabel = "Send enquiry",
  extra,
}: {
  subject?: string;
  title?: string;
  fields?: ("name" | "phone" | "email" | "group" | "date" | "message" | "role")[];
  submitLabel?: string;
  extra?: ReactNode;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<string>();
  if (sent) return <WhatsAppSent href={sent} onReset={() => setSent(undefined)} />;
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const get = (k: string) => String(data.get(k) ?? "").trim();
        const next: Record<string, string> = {};
        if (fields.includes("name") && !get("name")) next.name = "Please enter your name.";
        if (fields.includes("phone") && !phoneOk(get("phone"))) next.phone = "Enter a 10-digit Indian mobile number, like 98765 43210.";
        if (fields.includes("email") && get("email") && !/^\S+@\S+\.\S+$/.test(get("email")))
          next.email = "Enter an email address, like name@example.com.";
        setErrors(next);
        if (Object.keys(next).length) {
          const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
          first?.focus();
          return;
        }
        const payload: Record<string, string> = {};
        if (subject) payload.About = subject;
        for (const k of fields) payload[labels[k]] = get(k);
        for (const [k, v] of data.entries()) if (!fields.includes(k as never) && typeof v === "string") payload[k] = v.trim();
        const href = whatsappLink(subject ? `${title}: ${subject}` : title, payload);
        window.open(href, "_blank", "noopener");
        setSent(href);
      }}
      className="grid gap-5"
    >
      {subject ? (
        <p className="rounded-tile bg-teal/25 px-4 py-3 font-extrabold">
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
      {fields.includes("email") && <Field label="Email" name="email" type="email" inputMode="email" autoComplete="email" error={errors.email} />}
      {fields.includes("role") && <Field label="Role you are applying for" name="role" />}
      {fields.includes("group") && <Field label="Group size" name="group" inputMode="numeric" hint="Roughly is fine." />}
      {fields.includes("date") && <Field label="Preferred date" name="date" type="date" />}
      {extra}
      {fields.includes("message") && <Field label="Message" name="message" as="textarea" placeholder="Anything we should know?" />}
      <div>
        <Button type="submit" variant="primary" arrow className="w-full sm:w-auto">
          {submitLabel}
        </Button>
        <p className="mt-2 text-[14px] text-slate">Opens WhatsApp with your message, ready to send to <WhatsAppNumber />.</p>
      </div>
    </form>
  );
}
