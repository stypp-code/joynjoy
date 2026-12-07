import Link from "next/link";
import { footerContact, footerExplore, footerLegal, footerPlan, footerSocial } from "@/content/home";
import { site } from "@/content/site";
import { BrandLogo } from "./splash/BrandLogo";
import { Signup } from "./splash/Signup";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, PlayIcon } from "./splash/icons";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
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
 * `dock` keeps room for the mobile phone dock, which the homepage does not show.
 */
export function Footer({ dock = true, className }: { dock?: boolean; className?: string }) {
  return (
    <footer className={`relative isolate px-4 pt-10 text-white sm:px-6 md:pt-[40px] ${className ?? ""}`}>
      {/* navy from just under the middle of the signup card down */}
      <div aria-hidden className="absolute inset-x-0 top-[260px] bottom-0 -z-10 bg-navy md:top-[250px]" />

      <Signup />

      <div className="mx-auto max-w-[1140px] pt-14 md:pt-[61px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[282px_257px_259px_1fr] lg:gap-0">
          <div>
            <BrandLogo className="relative h-[120px] w-[115px]" />
            <p className="mt-[15px] text-[15.3px] font-semibold text-[#b8c4e4]">North Kanara&apos;s first water park</p>
            <ul className="mt-[18px] flex gap-[10px]" aria-label="Follow us">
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

          <Column title="Explore" links={footerExplore} />
          <Column title="Plan your visit" links={footerPlan} />

          <div>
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

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-5 pb-9 text-[13px] lg:pb-[27px] lg:text-[13.2px] text-[#9cb0d4] md:flex-row md:items-center md:justify-between lg:mt-[128px] lg:pt-[14px]">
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
      {dock ? <div aria-hidden className="h-[84px] md:hidden" /> : null}
    </footer>
  );
}
