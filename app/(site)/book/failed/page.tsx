import type { Metadata } from "next";
import { Container } from "@/components/Section";
import { Slot } from "@/components/Slot";
import { Button } from "@/components/Button";
import { KnLine } from "@/components/LangProvider";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Payment did not go through",
  description: "Your tickets are held while you try again.",
};

export default function FailedPage() {
  return (
    <section className="bg-ground pt-10 pb-20">
      <Container className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-center">
        <div className="mx-auto w-full max-w-md md:order-2">
          <Slot id="ART-payment-failed" alt="A calm wallet with a gentle question mark" />
        </div>
        <div>
          <h1 className="font-display text-[44px] leading-[0.95] tracking-wide uppercase md:text-[64px]">Payment did not go through</h1>
          <KnLine />
          <p className="mt-4 max-w-lg text-[19px]">
            That happens sometimes. Nothing is lost: your tickets are held for{" "}
            <span className="rounded bg-sun/45 px-1 font-extrabold">[YOUR HOLD TIME]</span> while you try again.
          </p>
          <p className="mt-3 max-w-lg text-[17px] text-muted">
            If money left your account, it is handled under the refund rule:{" "}
            <span className="rounded bg-sun/45 px-1 font-bold text-navy">[YOUR REFUND RULE]</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/book/" size="lg" arrow>Try payment again</Button>
            <Button href={site.whatsappHref} variant="whatsapp" size="lg">Ask on WhatsApp</Button>
          </div>
          <p className="mt-4 text-[16px]">
            Or call <a href={site.phoneHref} className="font-extrabold underline underline-offset-4">{site.phone}</a>
          </p>
        </div>
      </Container>
    </section>
  );
}
