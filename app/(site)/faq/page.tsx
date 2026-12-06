import type { Metadata } from "next";
import { BookCTA, Container, PageHero } from "@/components/Section";
import { FaqBrowser } from "@/components/FaqBrowser";
import { Button } from "@/components/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers on tickets, hours, rain, height limits, what to wear, lockers and food at Joy n Joyy Water Park.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Questions"
        line="Twenty answers on tickets, kids, lockers and what to bring. Search, or pick a group."
        crumbs={[{ label: "FAQ" }]}
        band="aqua"
      />
      <Container className="grid gap-10 py-10 pb-20 md:py-14 md:pb-24 lg:grid-cols-[1fr_320px]">
        <FaqBrowser />
        <aside aria-label="Still need help" className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-card border-2 border-navy bg-lime p-5 shadow-hard">
            <p className="font-display text-[28px] leading-none tracking-wide uppercase">Still stuck?</p>
            <p className="mt-2 text-[16px]">Ask us directly on WhatsApp, by phone or by email.</p>
            <div className="mt-4 grid gap-3">
              <Button href={site.whatsappHref} variant="outline">WhatsApp us</Button>
              <Button href={site.phoneHref} variant="outline">Call {site.phone}</Button>
              <Button href={`mailto:${site.email}`} variant="ghost">{site.email}</Button>
            </div>
          </div>
        </aside>
      </Container>
      <BookCTA />
    </>
  );
}
