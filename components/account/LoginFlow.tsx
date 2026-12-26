"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { accountExists, BackendError, codeNotSent, enterCode, explain, forgotPassword, logIn, logInWithGoogle, resetPassword, sendCodeAgain, signUp, type LoginResult } from "@/lib/backend";
import { emailHelp, isEmail, mobileDigits, mobileHelp } from "@/lib/contact-details";
import { googleClientId } from "@/lib/online";
import { startSession, useSession } from "@/lib/session";
import { Button } from "../Button";
import { Field } from "../forms";
import { GoogleButton } from "./GoogleButton";

export type LoginStart = "login" | "signup" | "forgot" | "reset";
type Stage = LoginStart | "code";
type Values = Record<string, string>;
type Input = { name: string; label: string; type?: string; inputMode?: "numeric" | "tel" | "email"; autoComplete: string; hint?: string; check: (v: Values) => string | false };

const codeTries = 5;

const email: Input = { name: "email", label: "Email", type: "email", inputMode: "email", autoComplete: "email", check: (v) => !isEmail(v.email) && emailHelp };
const newPassword: Input[] = [
  {
    name: "password", label: "New password", type: "password", autoComplete: "new-password", hint: "At least 8 characters.",
    check: (v) => (v.password.length < 8 ? "Use at least 8 characters." : new TextEncoder().encode(v.password).length > 72 && "Use a shorter password."),
  },
  { name: "again", label: "New password again", type: "password", autoComplete: "new-password", check: (v) => v.again !== v.password && "The two passwords are not the same." },
];

const stages: Record<Stage, { title: string; line: string; submit: string; inputs: Input[] }> = {
  login: {
    title: "Log in", line: "Use the email and password of your park account.", submit: "Log in",
    inputs: [
      { ...email, autoComplete: "username" },
      { name: "password", label: "Password", type: "password", autoComplete: "current-password", check: (v) => !v.password && "Enter your password." },
    ],
  },
  signup: {
    title: "Create an account", line: "We send a code to your mobile number to check it.", submit: "Create account",
    inputs: [
      { name: "name", label: "Your name", autoComplete: "name", check: (v) => !v.name && "Enter your name." },
      { ...email, hint: "Your bookings are found by this email and your mobile number." },
      { name: "phone", label: "Mobile number", type: "tel", inputMode: "tel", autoComplete: "tel", hint: "We send the code to this number on WhatsApp.", check: (v) => !mobileDigits(v.phone) && mobileHelp },
      ...newPassword.map((i) => ({ ...i, label: i.label.replace("New password", "Password") })),
    ],
  },
  code: {
    title: "Enter your code", line: "We sent a 6-digit code to your mobile number on WhatsApp. It works for 15 minutes.", submit: "Check code",
    inputs: [{ name: "code", label: "6-digit code", inputMode: "numeric", autoComplete: "one-time-code", check: (v) => !/^\d{6}$/.test(v.code) && "Enter the 6 digits from the message." }],
  },
  forgot: {
    title: "Get a reset code", line: "Tell us your account's email. We send a code to its mobile number on WhatsApp, or to the email.", submit: "Send code",
    inputs: [email],
  },
  reset: {
    title: "Choose a new password", line: "Enter the code we sent you. It works for 10 minutes.", submit: "Change password",
    inputs: [
      email,
      { name: "code", label: "Reset code", autoComplete: "one-time-code", hint: "The 6 digits from WhatsApp, or the full code from the email.", check: (v) => !/^(\d{6}|[0-9a-f]{32}\.[\w-]{43})$/.test(v.code) && "Enter the whole code, just as you received it." },
      ...newPassword,
    ],
  },
};

const linkClass = "inline-flex min-h-11 items-center font-extrabold underline underline-offset-4";

/** Waits a minute between codes, as the server does. */
function SendAgain({ account, onSent }: { account: string; onSent: (error?: unknown) => void }) {
  const [wait, setWait] = useState(60);
  useEffect(() => {
    if (!wait) return;
    const timer = window.setTimeout(() => setWait(wait - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [wait]);
  return (
    <button
      type="button"
      disabled={wait > 0}
      className={`${linkClass} disabled:text-slate disabled:no-underline`}
      onClick={() => {
        setWait(60);
        sendCodeAgain(account).then(() => onSent(), onSent);
      }}
    >
      {wait ? `Send the code again in ${wait} s` : "Send the code again"}
    </button>
  );
}

/** Login, sign-up, the code step and password recovery, on the backend's existing customer accounts. */
export function LoginFlow({ start }: { start: LoginStart }) {
  const router = useRouter();
  const session = useSession();
  const heading = useRef<HTMLHeadingElement>(null);
  const working = useRef(false);
  const wrongCodes = useRef(0);
  const [stage, setStage] = useState<Stage>(start);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Values>({});
  const [problem, setProblem] = useState("");
  const [notice, setNotice] = useState("");
  const [knownEmail, setKnownEmail] = useState("");
  /** The account that is waiting for its code. It stays in this page's memory. */
  const [account, setAccount] = useState("");

  // Also for someone who is already logged in and opens a login link.
  useEffect(() => {
    if (session) router.replace("/account/");
  }, [session, router]);

  const go = (next: Stage, message: { notice?: string; problem?: string } = {}) => {
    setStage(next);
    setErrors({});
    setNotice(message.notice ?? "");
    setProblem(message.problem ?? "");
    requestAnimationFrame(() => heading.current?.focus());
  };

  const enter = (result: LoginResult, withGoogle = false) => {
    if ("token" in result) return startSession(result.token, withGoogle);
    wrongCodes.current = 0;
    setAccount(result.codeFor);
    go("code");
  };

  const actions: Record<Stage, (v: Values) => Promise<void>> = {
    login: async (v) => enter(await logIn(v.email, v.password)),
    signup: async (v) => enter(await signUp({ name: v.name, email: v.email, phone: mobileDigits(v.phone), password: v.password })),
    code: async (v) => enter(await enterCode(account, v.code)),
    forgot: async (v) => {
      await forgotPassword(v.email);
      go("reset", { notice: "If this email has an account, a code is on its way on WhatsApp or by email." });
    },
    reset: async (v) => {
      await resetPassword({ email: v.email, code: v.code, password: v.password });
      go("login", { notice: "Your password is changed. Log in with the new one." });
    },
  };

  const failed = (error: unknown) => {
    const trouble = error instanceof BackendError ? error.trouble : "unavailable";
    if (stage === "login" && codeNotSent(error)) return setProblem("We could not send your code. Try again in a few minutes, or call the park.");
    if (stage === "login" && trouble === "signed-out") return setProblem("That email and password do not match an account.");
    if (stage === "signup") {
      if (accountExists(error)) return setErrors({ email: "This email already has an account. Log in instead." });
      if (codeNotSent(error)) return go("login", { problem: "Your account is saved, but we could not send the code. Log in to get a new one." });
      if (error instanceof BackendError && error.uncertain) return go("login", { problem: "We could not confirm your new account. Try logging in before you sign up again." });
    }
    if (stage === "code" && trouble === "signed-out") {
      wrongCodes.current += 1;
      if (wrongCodes.current >= codeTries) return go("login", { problem: "Too many wrong codes. Log in to get a new one." });
      return setErrors({ code: "That code is not right, or it has ended." });
    }
    if (stage === "reset" && trouble === "refused") return setErrors({ code: "That code is not right, or it has ended. You can ask for a new one below." });
    setProblem(explain(error));
  };

  const submit = async (form: HTMLFormElement) => {
    if (working.current) return;
    const data = new FormData(form);
    const values: Values = {};
    for (const { name, type } of stages[stage].inputs) {
      const value = String(data.get(name) ?? "");
      values[name] = type === "password" ? value : value.trim();
    }
    const found: Values = {};
    for (const { name, check } of stages[stage].inputs) {
      const message = check(values);
      if (message) found[name] = message;
    }
    setErrors(found);
    setProblem("");
    setNotice("");
    const first = Object.keys(found)[0];
    if (first) return form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();

    working.current = true;
    setBusy(true);
    if (values.email) setKnownEmail(values.email);
    try {
      await actions[stage](values);
    } catch (error) {
      failed(error);
    } finally {
      working.current = false;
      setBusy(false);
    }
  };

  const withGoogle = async (credential: string) => {
    if (working.current) return;
    working.current = true;
    setBusy(true);
    setErrors({});
    setProblem("");
    setNotice("");
    try {
      enter(await logInWithGoogle(credential), true);
    } catch (error) {
      const refused = error instanceof BackendError && (error.trouble === "refused" || error.trouble === "signed-out");
      setProblem(refused ? "The Google login did not work. Try again, or use your email and password." : explain(error));
    } finally {
      working.current = false;
      setBusy(false);
    }
  };

  const { title, line, submit: label, inputs } = stages[stage];
  return (
    <section aria-labelledby="login-h" className="max-w-xl rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)] sm:p-8">
      <h2 id="login-h" ref={heading} tabIndex={-1} className="font-splash text-[28px] leading-none uppercase outline-none sm:text-[32px]">
        {title}
      </h2>
      <p className="mt-2 text-[16px] text-slate">{line}</p>
      <div aria-live="polite">
        {notice ? <p className="mt-4 rounded-tile bg-teal/20 p-3 text-[16px] font-bold">{notice}</p> : null}
        {problem ? <p className="mt-4 border-l-4 border-coral pl-3 text-[16px] font-bold text-coral-ink">{problem}</p> : null}
      </div>
      <form
        key={stage}
        // Never lets a browser without scripts put the fields in the address.
        method="post"
        noValidate
        className="mt-5 grid gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          void submit(e.currentTarget);
        }}
      >
        {inputs.map((i) => (
          <Field
            key={i.name} name={i.name} label={i.label} type={i.type} inputMode={i.inputMode} autoComplete={i.autoComplete} hint={i.hint} required
            defaultValue={i.name === "email" ? knownEmail : undefined} error={errors[i.name]}
          />
        ))}
        <Button type="submit" arrow loading={busy} className="w-full sm:w-auto sm:justify-self-start">
          {label}
        </Button>
      </form>
      <div className="mt-4 flex flex-wrap gap-x-6 text-[16px]">
        {stage === "login" ? <Link href="/signup/" onClick={() => go("signup")} className={linkClass}>Create an account</Link> : null}
        {stage === "login" ? <Link href="/forgot-password/" onClick={() => go("forgot")} className={linkClass}>Forgot your password?</Link> : null}
        {stage === "code" ? <SendAgain account={account} onSent={(error) => (error ? setProblem(explain(error)) : setNotice("If your account is still waiting, the code is on its way again."))} /> : null}
        {stage === "forgot" ? <button type="button" onClick={() => go("reset")} className={linkClass}>I already have a code</button> : null}
        {stage === "reset" ? <button type="button" onClick={() => go("forgot")} className={linkClass}>Ask for a new code</button> : null}
        {stage === "code" ? <button type="button" onClick={() => go("login")} className={linkClass}>Back to log in</button> : null}
        {stage === "signup" || stage === "forgot" || stage === "reset" ? <Link href="/login/" onClick={() => go("login")} className={linkClass}>Log in</Link> : null}
      </div>
      {googleClientId && (stage === "login" || stage === "signup") ? <GoogleButton signUp={stage === "signup"} onCredential={(credential) => void withGoogle(credential)} /> : null}
      <p className="mt-4 text-[15px] text-slate">
        Need help? Call{" "}
        <a href={site.phoneHref} className="font-extrabold whitespace-nowrap underline underline-offset-4">
          {site.phone}
        </a>
      </p>
    </section>
  );
}
