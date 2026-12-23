import type { Metadata } from "next";
import { privateRobots } from "@/lib/public-metadata";
import { Container, PageHero } from "@/components/Section";
import { Button } from "@/components/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  robots: privateRobots,
  title: "Payment did not go through",
  description: "Try again, or ask the park on WhatsApp.",
};

export default function FailedPage() {
  return (
    <>
      <PageHero edition="checkout" title="Payment did not go through" highlight="through" line="That happens sometimes. Try again, or ask our team." crumbs={[{ label: "Book", href: "/book/" }, { label: "Payment" }]} />
      <Container className="py-12 md:py-16">
        <div className="max-w-2xl rounded-card bg-white p-6 shadow-[0_12px_32px_rgb(11_31_77/0.08)] md:p-8">
          <p className="text-[17px] leading-relaxed">
            If money left your account, refunds go back to the original payment method in 4–7 working days.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="/book/" size="lg" arrow>
              Try again
            </Button>
            <Button href="/contact/" variant="outline" size="lg">
              Contact the park
            </Button>
          </div>
          <p className="mt-4 text-[16px]">
            Or call{" "}
            <a href={site.phoneHref} className="font-extrabold underline underline-offset-4">
              {site.phone}
            </a>
          </p>
        </div>
      </Container>
    </>
  );
}
