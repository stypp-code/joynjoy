import Link from "next/link";
import { footerContact, footerExplore, footerLegal, footerPlan, footerSocial } from "@/content/home";
import { site } from "@/content/site";
import { BrandLogo } from "./splash/BrandLogo";
import { Item, Stage } from "./splash/Motion";
import { Signup } from "./splash/Signup";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, PlayIcon } from "./splash/icons";

/** Phones: a closed accordion (+ / −). From 640px: the frame's open column. */
function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <>
      <details className="group border-b border-white/15 sm:hidden">
        <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between text-[18px] font-extrabold text-sun [&::-webkit-details-marker]:hidden">
          {title}
          <span aria-hidden className="grid size-8 place-items-center text-[24px] leading-none font-bold">
            <span className="group-open:hidden">+</span>
            <span className="hidden group-open:inline">−</span>
          </span>
        </summary>
        <ul className="pb-3">
          {links.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="flex min-h-11 items-center text-[16px] text-[#e4ecf8] hover:text-sun">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
      <ColumnOpen title={title} links={links} />
    </>
  );
}

function ColumnOpen({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title} className="hidden sm:block">
      <h2 className="text-[20px] font-extrabold text-sun">{title}</h2>
      <ul className="mt-[7px] space-y-[3px]">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="inline-flex min-h-[28px] items-center text-[16.2px] text-[#e4ecf8] transition-colors hover:text-sun">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Signup band and footer, as drawn in frame 9 (s8-footer). Shared by every visitor page.
 * Below 768px it keeps room at the bottom for the sticky Book Tickets / WhatsApp bar.
 */
export function Footer({ className }: { className?: string }) {
  return (
    <Stage as="footer" amount={0.15} className={`relative isolate px-4 pt-10 text-white sm:px-6 md:pt-[40px] ${className ?? ""}`}>
      {/* navy from just under the middle of the signup card down */}
      <div aria-hidden className="absolute inset-x-0 top-[300px] bottom-0 -z-10 bg-navy md:top-[250px]" />

      <Item v="rise" duration={0.6}>
        <Signup />
      </Item>

      <div className="mx-auto max-w-[1140px] pt-10 md:pt-[61px]">
        <div className="grid sm:grid-cols-2 sm:gap-10 lg:grid-cols-[282px_257px_259px_1fr] lg:gap-0">
          <div className="mb-5 flex items-center gap-4 sm:mb-0 sm:block">
            <BrandLogo className="relative h-[80px] w-[76px] sm:h-[120px] sm:w-[115px]" />
            <div>
            <p className="text-[15.3px] font-semibold text-[#b8c4e4] sm:mt-[15px]">North Kanara&apos;s first water park</p>
            <ul className="mt-3 flex gap-[10px] sm:mt-[18px]" aria-label="Follow us">
              {footerSocial.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="grid size-[40px] place-items-center rounded-full border-2 border-sun text-[14px] font-black text-sun transition hover:bg-sun hover:text-navy"
                  >
                    {s.short === "play" ? <PlayIcon className="ml-0.5 size-[18px]" /> : <span aria-hidden>{s.short}</span>}
                  </a>
                </li>
              ))}
            </ul>
            </div>
          </div>

          <Column title="Explore" links={footerExplore} />
          <Column title="Plan your visit" links={footerPlan} />

          {/* Phones: phone and email as big tap buttons */}
          <div className="mt-6 grid gap-3 sm:hidden">
            <a href={footerContact.phones[0].href} className="flex h-[52px] items-center justify-center gap-2 rounded-full bg-sun text-[17px] font-extrabold text-navy">
              <PhoneIcon className="size-5" /> Call {footerContact.phones[0].label}
            </a>
            <a href={`mailto:${footerContact.email}`} className="flex h-[52px] items-center justify-center gap-2 rounded-full border-2 border-white/70 text-[16px] font-extrabold">
              <MailIcon className="size-5" /> {footerContact.email}
            </a>
            <p className="mt-2 flex gap-3 text-[15px] leading-[21px] text-[#e4ecf8]">
              <PinIcon className="h-[21px] w-[16px] shrink-0" />
              {footerContact.address}
            </p>
          </div>

          <div className="hidden sm:block">
            <h2 className="text-[20px] font-extrabold text-sun">Get in touch</h2>
            <ul className="mt-[9px] space-y-[7px] text-[15px] leading-[20.5px] text-[#e4ecf8]">
              <li className="flex gap-[12px]">
                <PhoneIcon className="mt-[2px] size-[16px] shrink-0" />
                <span className="flex flex-col">
                  {footerContact.phones.map((p) => (
                    <a key={p.href} href={p.href} className="transition hover:text-sun">
                      {p.label}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-[12px]">
                <MailIcon className="mt-[2px] size-[16px] shrink-0" />
                <a href={`mailto:${footerContact.email}`} className="break-all transition hover:text-sun">
                  {footerContact.email}
                </a>
              </li>
              <li className="flex gap-[12px]">
                <PinIcon className="h-[21px] w-[16px] shrink-0" />
                <address className="not-italic">{footerContact.address}</address>
              </li>
              <li className="flex gap-[12px]">
                <ClockIcon className="mt-[2px] size-[16px] shrink-0" />
                {footerContact.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-5 pb-6 text-[13px] sm:mt-12 sm:pb-9 lg:pb-[27px] lg:text-[13.2px] text-[#9cb0d4] md:flex-row md:items-center md:justify-between lg:mt-[128px] lg:pt-[14px]">
          <p>© 2026 Joy n Joyy Water Park · {site.venture}</p>
          <ul className="flex flex-wrap items-center">
            {footerLegal.map((l, i) => (
              <li key={l.href} className="flex items-center">
                {i > 0 ? <span aria-hidden className="px-[4px]">·</span> : null}
                <Link href={l.href} className="transition hover:text-sun">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div aria-hidden className="h-[calc(68px+env(safe-area-inset-bottom))] md:hidden" />
    </Stage>
  );
}
