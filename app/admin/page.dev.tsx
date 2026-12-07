import type { Metadata } from "next";
import { SignInForm } from "@/components/admin/SignInForm";

export const metadata: Metadata = {
  title: "Staff sign-in",
  description: "Staff sign-in for the Joy n Joyy panel. Preview only.",
};

export default function AdminSignIn() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-white px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <p className="font-display text-[34px] leading-none tracking-wide uppercase">
            Joy <span className="text-coral">n</span> Joyy
          </p>
          <p className="text-[13px] font-extrabold tracking-[0.2em] text-muted uppercase">Staff panel</p>
        </div>
        <section aria-labelledby="signin-h" className="rounded-card border-2 border-navy bg-white p-5 shadow-hard sm:p-8">
          <h1 id="signin-h" className="mb-5 font-display text-[36px] leading-none tracking-wide uppercase">Staff sign-in</h1>
          <SignInForm />
        </section>
        <p className="mt-4 text-center text-[14px] text-muted">Preview: screens only. No account is checked and nothing is stored.</p>
      </div>
    </main>
  );
}
