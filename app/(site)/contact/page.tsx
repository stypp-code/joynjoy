import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { Container, PageHero, SectionHeading } from "@/components/Section";
import { Tabs } from "@/components/Tabs";
import { EnquiryForm } from "@/components/forms";
import { CustomTrip } from "@/components/CustomTrip";
import { Icon } from "@/components/Slot";
import { MapEmbed } from "@/components/MapEmbed";
import { Button } from "@/components/Button";
import { OtherWhatsApp, ParkLink, WhatsAppNote } from "@/components/ParkLink";
import { site } from "@/content/site";
import { JsonLd } from "@/components/JsonLd";
import { park } from "@/lib/structured-data";

export const metadata: Metadata = publicMetadata("/contact/", {
  title: "Contact and custom trip",
  description:
    "Call or WhatsApp +91 97397 77566, email joynjoyy2024@gmail.com, send a general or bulk booking enquiry, or plan a custom trip.",
});

const shadow = "shadow-[0_12px_32px_rgb(11_31_77/0.08)]";
const socialIcon: Record<string, string> = { Instagram: "instagram", YouTube: "youtube", Facebook: "facebook" };

export default function ContactPage() {
  return (
    <>
      <JsonLd data={park} />
      <PageHero edition="guide"
        title="Contact us"
        highlight="us"
        line="Call, WhatsApp or write to us. For groups and trips, send a request and we reply on WhatsApp."
        crumbs={[{ label: "Contact" }]}
      />
      <Container className="py-12 md:py-16">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="grid content-start gap-5">
            <address className={`rounded-card bg-white p-5 not-italic md:p-6 ${shadow}`}>
              <p className="flex items-center gap-3 text-[18px] font-extrabold">
                <span className="grid size-10 place-items-center rounded-full bg-coral/15 text-coral"><Icon name="map-pin" size={22} /></span>
                Address
              </p>
              <p className="mt-2 text-[17px] leading-relaxed">{site.address}</p>
              <dl className="mt-4 grid gap-3 border-t border-navy/10 pt-4 text-[17px]">
                <div>
                  <dt className="text-[14px] font-extrabold tracking-wide text-slate uppercase">Phone</dt>
                  {site.phones.map((p) => (
                    <dd key={p.href}>
                      <a href={p.href} className="inline-flex min-h-11 flex-wrap items-center gap-x-2 font-extrabold whitespace-nowrap underline underline-offset-4">
                        {p.label}
                        <WhatsAppNote phone={p.href} />
                      </a>
                    </dd>
                  ))}
                  <OtherWhatsApp phones={site.phones.map((p) => p.href)} />
                </div>
                <div>
                  <dt className="text-[14px] font-extrabold tracking-wide text-slate uppercase">Email</dt>
                  <dd>
                    <a href={site.emailHref} className="inline-flex min-h-11 items-center font-extrabold break-all underline underline-offset-4">
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button href={site.phoneHref} variant="outline">
                  Call now
                </Button>
              </div>
            </address>
            <div className={`rounded-card bg-white p-5 md:p-6 ${shadow}`}>
              <p className="text-[18px] font-extrabold">Follow the park</p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <ParkLink
                      href={s.href}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-navy/15 bg-white px-4 font-extrabold hover:border-teal hover:bg-teal/15"
                    >
                      <Icon name={socialIcon[s.label]} size={20} /> {s.label}
                    </ParkLink>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[15px] text-slate">{site.venture}</p>
            </div>
          </div>
          <MapEmbed className="contact-map lg:self-stretch" />
        </div>

        <section aria-labelledby="write" className="mt-14">
          <SectionHeading id="write" title="Write to us" line="General questions, or a booking for a big group. Your message opens in WhatsApp, ready to send." />
          <div className={`rounded-card bg-white p-5 md:p-8 ${shadow}`}>
            <Tabs
              label="Enquiry type"
              tabs={[
                {
                  id: "general",
                  label: "General",
                  content: <EnquiryForm title="General enquiry" fields={["name", "phone", "email", "message"]} />,
                },
                {
                  id: "bulk",
                  label: "Bulk booking",
                  content: <EnquiryForm title="Bulk booking enquiry" fields={["name", "phone", "email", "group", "date", "message"]} />,
                },
              ]}
            />
          </div>
        </section>

        <section id="custom-trip" aria-labelledby="custom-trip-h" className="mt-14 scroll-mt-28">
          <SectionHeading
            id="custom-trip-h"
            eyebrow="Tailor your joy"
            title="Plan a custom trip"
            line="Seven quick steps. Pick what you want and send it to our team on WhatsApp."
          />
          <CustomTrip />
        </section>
      </Container>
    </>
  );
}
