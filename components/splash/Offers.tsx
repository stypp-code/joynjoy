import Image from "next/image";
import Link from "next/link";
import { offerCards } from "@/content/home";
import { Arrow } from "./icons";
import { Reveal } from "./Motion";

const NAVY = "#0b1f4d";
const GROUND = "#f5f8fd";

const Doodle = ({ className, flip }: { className?: string; flip?: boolean }) => (
  <svg aria-hidden viewBox="0 0 80 90" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined} fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round">
    <path d="M30 8c-6 9-11 15-11 21a11 11 0 0 0 22 0c0-6-5-12-11-21z" />
    <path d="M58 40c-4 6-7 10-7 14a7 7 0 0 0 14 0c0-4-3-8-7-14z" />
    <path d="M14 58c8 4 13 10 10 18-6 2-12-2-14-8" />
  </svg>
);

const Bubbles = ({ className }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 70 90" className={className} fill="none" stroke={NAVY} strokeWidth="3">
    <circle cx="48" cy="14" r="7" />
    <circle cx="22" cy="48" r="14" />
    <circle cx="54" cy="70" r="7" />
    <path d="M15 42a8 8 0 0 1 6-4" strokeLinecap="round" />
  </svg>
);

/** Frame 2 (JoynJoyy-offers): "Splash-tastic offers!" with the three ticket cards. */
export function Offers() {
  return (
    <section aria-labelledby="offers-title" className="relative isolate overflow-hidden py-14 lg:h-[598px] lg:py-0" style={{ background: GROUND }}>
      {/* faint line-art slides */}
      <svg aria-hidden className="absolute top-0 -left-10 -z-10 h-full w-[520px] opacity-80" viewBox="0 0 520 600" fill="none" stroke="#cbe8f2" strokeWidth="2.5">
        <path d="M-40 120c120-60 260-40 330 40s40 190-60 220-200-20-190-110 130-130 230-80 150 170 90 290" />
        <path d="M-40 160c110-50 230-30 290 40s30 160-50 185-170-20-160-95 110-110 195-65 125 150 75 255" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${40 + i * 45} ${118 - i * 4 + (i > 2 ? i * 18 : 0)}l${8} ${36}`} />
        ))}
      </svg>
      <svg aria-hidden className="absolute top-0 -right-10 -z-10 h-full w-[520px] -scale-x-100 opacity-80" viewBox="0 0 520 600" fill="none" stroke="#cbe8f2" strokeWidth="2.5">
        <path d="M-40 80c140-40 280 0 320 90s-30 180-130 170-150-90-90-160 190-60 250 20 60 220-30 330" />
        <path d="M-40 120c120-30 240 5 275 82s-25 150-110 142-125-75-75-135 160-50 210 18 50 185-25 278" />
      </svg>

      <Reveal className="mx-auto max-w-[1440px] px-4 lg:pt-[62px]">
        <h2 id="offers-title" className="relative mx-auto w-fit text-center font-splash leading-[0.96] uppercase">
          <span className="relative block text-[44px] text-[#fe4853] [-webkit-text-stroke:1px_currentColor] sm:text-[56px] lg:pl-[0.078em] lg:text-[66px] lg:leading-[71px] lg:tracking-[0.078em] lg:[-webkit-text-stroke:1.5px_currentColor]">
            <Doodle className="absolute top-0 -left-[52px] w-[40px] lg:-left-[48px] lg:w-[42px]" />
            Splash-tastic
            <Doodle flip className="absolute top-0 -right-[52px] w-[40px] lg:-right-[60px] lg:w-[46px]" />
          </span>
          <span className="relative mx-auto block w-fit text-[46px] text-navy lg:-top-[4px] [-webkit-text-stroke:1px_currentColor] sm:text-[58px] lg:pl-[0.056em] lg:text-[71px] lg:leading-[73px] lg:tracking-[0.056em] lg:[-webkit-text-stroke:1.5px_currentColor]">
            <Bubbles className="absolute top-1 -left-[64px] w-[42px] lg:-left-[55px]" />
            Offers!
            <Bubbles className="absolute top-1 -right-[64px] w-[42px] -scale-x-100 lg:-right-[56px]" />
          </span>
        </h2>

        {/* The three tickets are cut-outs of the frame, shown at the frame's size: 500, 259 and 249px wide. */}
        <ul className="mx-auto mt-10 flex max-w-[500px] flex-col items-center gap-6 sm:max-w-[540px] sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-[10px] lg:relative lg:left-[2px] lg:mt-[26px] lg:w-[1030px] lg:max-w-none lg:flex-nowrap lg:items-start lg:gap-x-0">
          {offerCards.map((c, i) => {
            const w = Math.round((c.w * 1440) / 2576);
            return (
              <li key={c.src} className={i === 1 ? "lg:ml-[11px]" : i === 2 ? "lg:ml-[10px]" : undefined} style={{ width: `min(100%, ${w}px)` }}>
                <Link href={c.href} className="lift block rounded-[22px] focus-visible:outline-offset-[2px]">
                  <Image src={c.src} alt={c.alt} width={c.w} height={c.h} sizes={`(min-width: 1024px) ${w}px, 92vw`} className="h-auto w-full" />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex justify-center lg:mt-[22px]">
          <Link
            href="/offers/"
            className="lift inline-flex h-[55px] items-center gap-2 rounded-full bg-[#2b58fb] px-[34px] text-[22px] font-bold text-sun shadow-[0_8px_18px_rgb(43_88_251/0.3)]"
          >
            Explore All Offers <Arrow className="size-[22px]" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
