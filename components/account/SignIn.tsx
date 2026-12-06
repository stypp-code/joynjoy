"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../Button";
import { Field } from "../forms";
import { useToast } from "../Toast";
import { cn } from "@/lib/cn";

const phoneOk = (v: string) => /^(\+?91[\s-]?)?[6-9]\d{4}\s?\d{5}$/.test(v.trim());

/** Phone number, then a six-box code. Preview only: no SMS is sent and any six digits work. */
export function SignIn() {
  const router = useRouter();
  const toast = useToast();
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [phone, setPhone] = useState("");
  const [phoneErr, setPhoneErr] = useState<string>();
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [codeErr, setCodeErr] = useState<string>();
  const [busy, setBusy] = useState(false);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  const setDigit = (i: number, v: string) => {
    const digits = v.replace(/\D/g, "");
    if (digits.length > 1) {
      // Pasted code: spread it across the boxes.
      const next = [...code];
      digits.slice(0, 6 - i).split("").forEach((d, k) => (next[i + k] = d));
      setCode(next);
      boxes.current[Math.min(5, i + digits.length)]?.focus();
      return;
    }
    const next = [...code];
    next[i] = digits;
    setCode(next);
    if (digits && i < 5) boxes.current[i + 1]?.focus();
  };

  if (step === "phone")
    return (
      <form
        noValidate
        className="grid gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          const v = String(new FormData(e.currentTarget).get("phone") ?? "");
          if (!phoneOk(v)) {
            setPhoneErr("Enter a 10-digit Indian mobile number, like 98765 43210.");
            return;
          }
          setPhone(v.trim());
          setPhoneErr(undefined);
          setStep("code");
          window.setTimeout(() => boxes.current[0]?.focus(), 50);
        }}
      >
        <Field
          label="Mobile number"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          defaultValue={phone}
          hint="We send a 6-digit code to this number. Use the number you booked with."
          error={phoneErr}
        />
        <Button type="submit" variant="primary" size="lg" arrow className="w-full">
          Send code
        </Button>
        <div className="flex items-center gap-3 text-[15px] font-bold text-muted" aria-hidden>
          <span className="h-0.5 flex-1 bg-navy/15" /> or <span className="h-0.5 flex-1 bg-navy/15" />
        </div>
        <Button
          variant="outline"
          size="lg"
          className="w-full"
          onClick={() => toast("Preview: Google sign-in opens when the site goes live.")}
        >
          Continue with Google
        </Button>
      </form>
    );

  return (
    <form
      noValidate
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (code.some((d) => !d)) {
          setCodeErr("Enter all six digits of the code.");
          return;
        }
        setCodeErr(undefined);
        setBusy(true);
        window.setTimeout(() => router.push("/account/bookings/"), 700);
      }}
    >
      <fieldset>
        <legend className="text-[16px] font-extrabold">Enter the 6-digit code</legend>
        <p className="mt-1 text-[15px] text-muted">
          Sent to <span className="font-extrabold text-navy">{phone}</span>.{" "}
          <button type="button" className="inline-flex min-h-12 items-center font-extrabold text-navy underline underline-offset-4" onClick={() => setStep("phone")}>
            Change number
          </button>
        </p>
        <div className="mt-3 grid grid-cols-6 gap-1 sm:gap-3">
          {code.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                boxes.current[i] = el;
              }}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !code[i] && i > 0) boxes.current[i - 1]?.focus();
              }}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              maxLength={i === 0 ? 6 : 1}
              aria-label={`Digit ${i + 1} of 6`}
              aria-invalid={codeErr && !d ? true : undefined}
              className={cn(
                "h-16 w-full min-w-0 rounded-tile border-2 border-navy bg-white text-center font-display text-[30px] text-navy",
                "aria-[invalid=true]:border-coral aria-[invalid=true]:bg-coral/10",
              )}
            />
          ))}
        </div>
        {codeErr ? (
          <p role="alert" className="mt-2 border-l-4 border-coral pl-2 text-[15px] font-bold">
            {codeErr}
          </p>
        ) : null}
        <p className="mt-2 text-[14px] text-muted">Preview: no SMS is sent. Any six digits will do.</p>
      </fieldset>
      <Button type="submit" variant="primary" size="lg" arrow loading={busy} className="w-full">
        Verify and continue
      </Button>
      <Button variant="ghost" onClick={() => toast("Preview: no code was sent.")}>
        Send the code again
      </Button>
    </form>
  );
}
