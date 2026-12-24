import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Fragment } from "react";
import { privateRobots } from "@/lib/public-metadata";
import { Container, PageHero } from "@/components/Section";
import { Button } from "@/components/Button";
import { site } from "@/content/site";

// Written out in full here: this is what keeps the code out of a build that has the switch off (lib/online.ts).
const PaymentResult = process.env.NEXT_PUBLIC_ONLINE_BOOKING === "on" ? dynamic(() => import("@/components/booking/PaymentResult").then((m) => m.PaymentResult)) : null;

export const metadata: Metadata = {
  robots: privateRobots,
  // The address holds a booking ID, so it is never passed on to another website.
  referrer: "no-referrer",
  title: PaymentResult ? "Your payment" : "Checking your payment",
  description: "Your payment is being checked. Please do not pay again.",
};

const steps = [
  "Do not pay again, even if you are not sure it worked.",
  "Keep the message from your bank or payment app.",
  `Call the park on ${site.phone.replaceAll(" ", "\u00a0")}. Our team can look up your booking.`,
];

/**
 * Shown at /paymentsuccess/:id and /paymentfailed/:id (see lib/old-addresses.ts). Anyone can type either
 * address, so the page itself says the same at both. While online booking is on, it also asks the server for the
 * stored result and shows only that.
 */
export default function PaymentCheckPage() {
  const Result = PaymentResult ?? Fragment;
  return (
    <>
      <PageHero edition="checkout" title={PaymentResult ? "Your payment" : "Checking your payment"} highlight="payment" line={PaymentResult ? "Read this before you pay again." : "Please do not pay again."} crumbs={[{ label: "Payment" }]} />
      <Container className="py-12 md:py-16">
        <div className="max-w-2xl rounded-card bg-white p-6 shadow-[0_12px_32px_rgb(11_31_77/0.08)] md:p-8">
          <Result>
            <h2 className="font-splash text-[28px] leading-none uppercase">Your payment is being checked</h2>
            <p className="mt-3 text-[17px] leading-relaxed">This page cannot show the result yet. Until the park confirms it:</p>
            <ol className="mt-5 grid gap-4">
              {steps.map((s, i) => (
                <li key={s} className="flex items-start gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sun font-splash text-[20px]">{i + 1}</span>
                  <p className="pt-1 text-[17px] leading-relaxed font-bold">{s}</p>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={site.phoneHref} size="lg">
                Call {site.phone}
              </Button>
              <Button href="/contact/" variant="outline" size="lg">
                Contact the park
              </Button>
            </div>
          </Result>
        </div>
      </Container>
    </>
  );
}
