import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/Section";
import { FaqBrowser } from "@/components/FaqBrowser";
import { Button } from "@/components/Button";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { faqData } from "@/lib/structured-data";

export const metadata: Metadata = publicMetadata("/faq/", {
  title: "FAQ",
  description: "Answers on tickets, hours, rain, rescheduling and refunds, height rules, what to wear, lockers, the wrist band and food at Joy n Joyy Water Park.",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqData()} />
      <PageHero edition="guide"
        title="Your questions"
        highlight="questions"
        line="Answers on tickets, kids, lockers and what to bring. Search, or pick a group."
        crumbs={[{ label: "Plan your visit", href: "/plan-your-visit/" }, { label: "FAQ" }]}
      />
      <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_320px]">
        <FaqBrowser />
        <aside aria-label="Still need help" className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-card bg-navy p-6 text-white">
            <p className="font-splash text-[28px] leading-none uppercase">
              Still <span className="text-sun">stuck?</span>
            </p>
            <p className="mt-2 text-[16px] text-white/85">Call or email the park team.</p>
            <div className="mt-5 grid gap-3">
              <Button href={site.phoneHref} variant="light">
                Call {site.phone}
              </Button>
              <a href={site.emailHref} className="inline-flex min-h-11 items-center justify-center font-extrabold break-all text-sun underline underline-offset-4">
                {site.email}
              </a>
            </div>
          </div>
        </aside>
      </Container>
    </>
  );
}
