import Link from "next/link";
import { footerColumns, site } from "@/content/site";
import { seasons } from "@/content/seasons";
import { Logo } from "./Logo";
import { Wave } from "./glyphs";
import { NewsletterForm } from "./forms";

export function Footer() {
  return (
    <footer className="relative mt-0 bg-navy text-white">
      <Wave className="absolute -top-6 left-0 text-navy md:-top-10" />
      <div className="mx-auto max-w-content px-4 pt-12 pb-10 md:px-6 lg:px-8">
        <div className="grid gap-8 border-b-2 border-white/20 pb-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-md text-[17px]">
              North Kanara&apos;s first water park, on the Sharavati river at Mavinakurva near Honnavar. Open all year.
            </p>
          </div>
          <div>
            <p id="news-heading" className="font-display text-[28px] leading-none tracking-wide text-sun uppercase">
              News and updates
            </p>
            <p className="mt-2 mb-3 text-[16px]">New offers, events and closed days, sent to your inbox.</p>
            <NewsletterForm dark labelledBy="news-heading" />
          </div>
        </div>

        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mb-3 font-display text-[22px] tracking-wide text-aqua uppercase">{col.title}</p>
              <ul className="space-y-0.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-[16px] font-bold hover:text-aqua hover:underline hover:underline-offset-4"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="grid gap-8 border-t-2 border-white/20 pt-10 md:grid-cols-3">
          <div>
            <p className="mb-2 font-extrabold text-aqua">Find us</p>
            <address className="text-[16px] not-italic">{site.address}</address>
          </div>
          <div>
            <p className="mb-2 font-extrabold text-aqua">Talk to us</p>
            <p>
              <a className="inline-flex min-h-11 items-center font-bold underline underline-offset-4 hover:text-aqua" href={site.phoneHref}>
                Phone and WhatsApp {site.phone}
              </a>
            </p>
            <p>
              <a className="inline-flex min-h-11 items-center font-bold break-all underline underline-offset-4 hover:text-aqua" href={site.emailHref}>
                {site.email}
              </a>
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {site.social.map((s) => (
                <li key={s.label}>
                  {s.href ? (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center rounded-full border-2 border-white px-4 font-extrabold hover:bg-white hover:text-navy"
                    >
                      {s.label}
                    </a>
                  ) : (
                    <span
                      title={s.handle}
                      className="inline-flex min-h-12 items-center rounded-full border-2 border-dashed border-white/70 px-4 font-extrabold"
                    >
                      {s.label} <span className="ml-1 text-[12px] text-sun">{s.handle}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-2 font-extrabold text-aqua">Hours by season</p>
            <ul className="space-y-2 text-[15px]">
              {seasons.map((s) => (
                <li key={s.id}>
                  <span className="font-extrabold">{s.name}</span> ({s.months}): weekdays {s.weekday}, weekends {s.weekend}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t-2 border-white/20 pt-6 text-[14px]">
          {site.venture} <span className="text-white/80">Preview build: every price, offer and picture marked in square brackets or &quot;Sample&quot; is a placeholder.</span>
        </p>
      </div>
      <div aria-hidden className="h-[84px] md:hidden" />
    </footer>
  );
}
