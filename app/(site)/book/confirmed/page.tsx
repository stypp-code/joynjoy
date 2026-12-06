import type { Metadata } from "next";
import { Container } from "@/components/Section";
import { Slot } from "@/components/Slot";
import { Badge, SampleTag } from "@/components/Chip";
import { Button } from "@/components/Button";
import { PreviewButton } from "@/components/Toast";
import { KnLine } from "@/components/LangProvider";
import { CheckGlyph } from "@/components/glyphs";
import { rs } from "@/content/prices";

export const metadata: Metadata = {
  title: "Booking confirmed",
  description: "Your Joy n Joyy QR ticket, ready to show at the gate.",
};

export default function ConfirmedPage() {
  return (
    <section className="bg-lime pt-10 pb-20">
      <Container className="grid gap-10 lg:grid-cols-[1fr_440px] lg:items-start">
        <div>
          <Badge tone="white">
            <CheckGlyph /> Payment received
          </Badge>
          <h1 className="mt-4 font-display text-[48px] leading-[0.95] tracking-wide uppercase md:text-[72px]">You are booked!</h1>
          <KnLine />
          <p className="mt-3 max-w-xl text-[19px] font-bold">
            Your QR ticket is below and on its way to your WhatsApp. Show it at the gate.
          </p>
          <div className="mt-6 max-w-md">
            <Slot id="ART-confirmed" alt="A QR ticket with sparkles and a wave" />
          </div>
          <ul className="mt-6 space-y-2 text-[17px] font-bold">
            <li className="flex gap-2"><CheckGlyph className="mt-1" /> Carry this ticket and a valid photo ID.</li>
            <li className="flex gap-2"><CheckGlyph className="mt-1" /> If it rains, reschedule free from My bookings.</li>
            <li className="flex gap-2"><CheckGlyph className="mt-1" /> Shop orders are collected at the park.</li>
          </ul>
        </div>

        <article aria-label="QR ticket" className="rounded-card border-2 border-navy bg-white shadow-hard">
          <div className="flex items-center justify-between rounded-t-[20px] bg-navy px-5 py-4 text-white">
            <p className="font-display text-[26px] tracking-wide text-sun uppercase">Joy n Joyy</p>
            <SampleTag dark />
          </div>
          <div className="p-5">
            <div className="mx-auto w-56">
              <Slot id="ART-qr-sample" alt="QR code for booking JNJ-SAMPLE-0001" />
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-[16px]">
              <div><dt className="text-[13px] font-extrabold text-muted">Booking</dt><dd className="font-extrabold">JNJ-SAMPLE-0001</dd></div>
              <div><dt className="text-[13px] font-extrabold text-muted">Date</dt><dd className="font-extrabold">Sat 12 Dec 2026</dd></div>
              <div><dt className="text-[13px] font-extrabold text-muted">Tickets</dt><dd className="font-extrabold">2 Adult, 1 Child</dd></div>
              <div><dt className="text-[13px] font-extrabold text-muted">Paid</dt><dd className="font-extrabold">{rs(2214)}</dd></div>
              <div className="col-span-2"><dt className="text-[13px] font-extrabold text-muted">Gate opens</dt><dd className="font-extrabold">10:30 AM</dd></div>
            </dl>
          </div>
          <div className="grid gap-3 border-t-2 border-dashed border-navy/40 p-5">
            <PreviewButton variant="whatsapp" message="Preview: the ticket is sent to WhatsApp once payment is live.">Send to WhatsApp</PreviewButton>
            <div className="grid grid-cols-2 gap-3">
              <PreviewButton message="Preview: adds the visit to your calendar once live.">Add to calendar</PreviewButton>
              <PreviewButton message="Preview: the PDF ticket downloads once payment is live.">Download PDF</PreviewButton>
            </div>
            <Button href="/account/bookings/" variant="ghost">Go to My bookings</Button>
          </div>
        </article>
      </Container>
    </section>
  );
}
