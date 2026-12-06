import type { Metadata } from "next";
import { Container, PageHero } from "@/components/Section";
import { SignIn } from "@/components/account/SignIn";
import { CheckGlyph } from "@/components/glyphs";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in with your mobile number to see your Joy n Joyy bookings, reschedule or cancel, and check free entries on your time pass.",
};

export default function AccountPage() {
  return (
    <>
      <PageHero
        title="My account"
        line="Sign in with your mobile number to see your tickets."
        crumbs={[{ label: "My account" }]}
        band="aqua"
      />
      <Container className="grid gap-10 py-10 pb-24 md:py-14 lg:grid-cols-[1fr_1fr] lg:items-start">
        <section aria-labelledby="signin-h" className="rounded-card border-2 border-navy bg-white p-4 shadow-hard sm:p-8">
          <h2 id="signin-h" className="mb-5 font-display text-[32px] leading-none tracking-wide uppercase">Sign in</h2>
          <SignIn />
        </section>
        <div className="rounded-card border-2 border-navy bg-lime p-5 md:p-6">
          <p className="font-display text-[28px] leading-none tracking-wide uppercase">After you sign in</p>
          <ul className="mt-4 grid gap-3 text-[17px] font-bold">
            <li className="flex gap-2"><CheckGlyph className="mt-1 shrink-0" /> See upcoming and past bookings with the QR ticket.</li>
            <li className="flex gap-2"><CheckGlyph className="mt-1 shrink-0" /> Reschedule a visit. Online tickets can be rescheduled free.</li>
            <li className="flex gap-2"><CheckGlyph className="mt-1 shrink-0" /> Cancel a booking. Refund: <span className="rounded bg-white/70 px-1">[YOUR REFUND RULE]</span></li>
            <li className="flex gap-2"><CheckGlyph className="mt-1 shrink-0" /> Time pass holders see free entries left.</li>
          </ul>
        </div>
      </Container>
    </>
  );
}
