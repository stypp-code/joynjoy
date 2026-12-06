import type { Metadata } from "next";
import { BookCTA, Container, PageHero, SectionHeading } from "@/components/Section";
import { Tabs } from "@/components/Tabs";
import { EnquiryForm } from "@/components/forms";
import { CustomTrip } from "@/components/CustomTrip";
import { Slot, Icon } from "@/components/Slot";
import { Button } from "@/components/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact and custom trip",
  description:
    "Call, WhatsApp or email Joy n Joyy Water Park, send a general or bulk booking enquiry, or ask for a custom trip in seven steps.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact"
        line="Call, WhatsApp or write to us. For groups and trips, send a request and we call you back."
        crumbs={[{ label: "Contact" }]}
        band="sun"
      />
      <Container className="py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="grid content-start gap-4">
            <address className="rounded-card border-2 border-navy bg-white p-5 not-italic shadow-hard">
              <p className="flex items-center gap-2 text-[18px] font-extrabold">
                <Icon name="map-pin" size={28} /> Address
              </p>
              <p className="mt-2 text-[17px]">{site.address}</p>
              <dl className="mt-4 grid gap-3 border-t-2 border-navy/15 pt-4 text-[17px]">
                <div>
                  <dt className="text-[14px] font-extrabold tracking-wide text-muted uppercase">Phone and WhatsApp</dt>
                  <dd>
                    <a href={site.phoneHref} className="inline-flex min-h-12 items-center font-extrabold underline underline-offset-4">
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[14px] font-extrabold tracking-wide text-muted uppercase">Email</dt>
                  <dd>
                    <a href={site.emailHref} className="inline-flex min-h-12 items-center font-extrabold break-all underline underline-offset-4">
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button href={site.whatsappHref} variant="whatsapp">WhatsApp us</Button>
                <Button href={site.phoneHref} variant="outline">Call now</Button>
              </div>
            </address>
            <div className="rounded-card border-2 border-navy bg-white p-5">
              <p className="text-[18px] font-extrabold">Follow the park</p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {site.social.map((s) => (
                  <li key={s.label}>
                    {s.href ? (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center rounded-full border-2 border-navy bg-white px-4 font-extrabold hover:bg-aqua"
                      >
                        {s.label}
                      </a>
                    ) : (
                      <span className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-dashed border-navy px-4 font-extrabold">
                        {s.label} <span className="rounded bg-sun/45 px-1 text-[14px]">{s.handle}</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="overflow-hidden rounded-card border-2 border-navy shadow-hard lg:self-start">
            <Slot id="ART-route-map" alt="Map showing the park near Honnavar" caption="Use a real map export with the park marked." />
          </div>
        </div>

        <section aria-labelledby="write" className="mt-14">
          <SectionHeading id="write" title="Write to us" line="General questions, or a booking for a big group." />
          <div className="rounded-card border-2 border-navy bg-white p-5 shadow-hard md:p-8">
            <Tabs
              label="Enquiry type"
              tabs={[
                {
                  id: "general",
                  label: "General",
                  content: <EnquiryForm fields={["name", "phone", "email", "message"]} submitLabel="Send message" />,
                },
                {
                  id: "bulk",
                  label: "Bulk booking",
                  content: (
                    <EnquiryForm subject="Bulk booking" fields={["name", "phone", "email", "group", "date", "message"]} submitLabel="Send bulk enquiry" />
                  ),
                },
              ]}
            />
          </div>
        </section>

        <section id="custom-trip" aria-labelledby="custom-trip-h" className="mt-14 pb-10">
          <SectionHeading
            id="custom-trip-h"
            eyebrow="Tailor your joy"
            title="Plan a custom trip"
            line="Seven quick steps. Pick what you want, and we call you back with a plan and a price."
          />
          <CustomTrip />
        </section>
      </Container>
      <BookCTA />
    </>
  );
}
