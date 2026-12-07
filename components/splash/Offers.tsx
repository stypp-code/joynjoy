"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { m } from "motion/react";
import { offerTickets } from "@/content/home";
import { cn } from "@/lib/cn";
import { Arrow } from "./icons";
import { Reveal } from "./Motion";
import { outline } from "./outline";

const NAVY = "#0b1f4d";
const GROUND = "#f5f8fd";

// Confetti on the birthday ticket: fixed positions so server and browser draw the same thing.
const confetti = [
  [8, 6, "#f45b8f", 20], [22, 12, "#2b58fb", -30], [38, 4, "#5ccccc", 45], [55, 9, "#f45b5b", 10], [70, 5, "#8b5cf6", -20],
  [86, 10, "#2b58fb", 35], [93, 22, "#f45b5b", -40], [6, 30, "#22c55e", 60], [90, 40, "#f45b8f", 15], [4, 55, "#2b58fb", -15],
  [94, 58, "#22c55e", 30], [10, 78, "#f45b5b", -35], [88, 76, "#5ccccc", 50], [18, 92, "#8b5cf6", 20], [36, 95, "#22c55e", -25],
  [62, 94, "#2b58fb", 40], [80, 90, "#f45b8f", -10], [47, 16, "#22c55e", -50], [30, 24, "#f45b8f", 25], [76, 20, "#5ccccc", -30],
] as const;

function Ticket({
  href,
  label,
  className,
  background,
  delay,
  children,
}: {
  href: string;
  label: string;
  className?: string;
  background: string;
  delay: number;
  children: ReactNode;
}) {
  return (
    <m.li
      className={cn("relative", className)}
      initial={{ opacity: 0, y: -30, rotate: -3 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 230, damping: 11, delay, opacity: { duration: 0.3, delay } }}
    >
      <m.div className="relative h-full" initial="rest" animate="rest" whileHover="hover" whileFocus="hover">
        {/* navy offset shadow: 10px, growing to 14px on hover */}
        <m.span
          aria-hidden
          className="absolute inset-0 rounded-[20px] bg-[#081a4a]"
          variants={{ rest: { x: 10, y: 10 }, hover: { x: 12, y: 12 } }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
        />
        <m.div
          className="relative h-full"
          variants={{ rest: { x: 0, y: 0 }, hover: { x: -2, y: -2 } }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
        >
          <Link
            href={href}
            aria-label={label}
            className="relative block h-full overflow-hidden rounded-[20px] focus-visible:outline-offset-[6px]"
            style={{ background }}
          >
            {children}
            <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[20px] border-[3px] border-navy" />
            {/* ticket notches */}
            <span aria-hidden className="absolute top-1/2 -left-[17px] size-[34px] -translate-y-1/2 rounded-full border-[3px] border-navy" style={{ background: GROUND }} />
            <span aria-hidden className="absolute top-1/2 -right-[17px] size-[34px] -translate-y-1/2 rounded-full border-[3px] border-navy" style={{ background: GROUND }} />
          </Link>
        </m.div>
      </m.div>
    </m.li>
  );
}

/** Gradient word with a white inner rim and a navy outer outline, like the frame's "WEEKDAY". */
function GradientWord({ children, className, gradient }: { children: string; className?: string; gradient: string }) {
  return (
    <span className={cn("relative inline-block", className)}>
      <span aria-hidden className="absolute inset-0 text-white" style={{ textShadow: outline(5, NAVY, [3, 5], { width: 2.5, color: "#fff" }) }}>
        {children}
      </span>
      <span className="relative bg-clip-text text-transparent" style={{ backgroundImage: gradient }}>
        {children}
      </span>
    </span>
  );
}

const Drop = ({ className, fill = "#36c2ee" }: { className?: string; fill?: string }) => (
  <svg aria-hidden viewBox="0 0 20 28" className={className}>
    <path d="M10 2C6 9 3 13 3 18a7 7 0 0 0 14 0c0-5-3-9-7-16z" fill={fill} stroke={NAVY} strokeWidth="2" />
    <path d="M7 17a3 3 0 0 0 2 4" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
  </svg>
);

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

const Plate = ({ className }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 120 76" className={className}>
    <g stroke={NAVY} strokeWidth="3" strokeLinejoin="round">
      <path d="M8 6v20a6 6 0 0 0 4 6v38h8V32a6 6 0 0 0 4-6V6h-4v18h-2V6h-4v18h-2V6z" fill="#fff" />
      <circle cx="60" cy="38" r="33" fill="#fff" />
      <circle cx="60" cy="38" r="22" fill="#e9eef6" />
      <path d="M100 6c-8 6-8 22-8 30h6v34h8V6z" fill="#fff" />
    </g>
  </svg>
);

/** Section 5: "Splash-tastic offers!" ticket cards. */
export function Offers() {
  const t = offerTickets;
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

      <div className="mx-auto max-w-[1440px] px-4 lg:pt-[62px]">
        <h2 id="offers-title" className="relative mx-auto w-fit text-center font-splash leading-[0.96] uppercase">
          <span className="relative block text-[44px] text-[#fe4853] sm:text-[56px] lg:text-[74px]">
            <Doodle className="absolute top-0 -left-[52px] w-[40px] lg:-left-[56px] lg:w-[42px]" />
            Splash-tastic
            <Doodle flip className="absolute top-0 -right-[52px] w-[40px] lg:-right-[60px] lg:w-[46px]" />
          </span>
          <span className="relative mx-auto block w-fit text-[46px] text-navy sm:text-[58px] lg:text-[76px]">
            <Bubbles className="absolute top-1 -left-[64px] w-[42px] lg:-left-[66px]" />
            Offers!
            <Bubbles className="absolute top-1 -right-[64px] w-[42px] -scale-x-100 lg:-right-[66px]" />
          </span>
        </h2>

        <ul className="mx-auto mt-10 grid max-w-[520px] gap-9 pr-3 lg:mt-[32px] lg:max-w-none lg:grid-cols-[474px_232px_226px] lg:justify-center lg:gap-[37px] lg:pr-0">
          <Ticket
            href={t.weekday.href}
            label={`${t.weekday.title.join(" ")}: ${t.weekday.line}. ${t.weekday.sticker}`}
            delay={0}
            className="h-[234px]"
            background="linear-gradient(115deg,#72ebdf 0%,#61d3ea 45%,#50b2f6 100%)"
          >
            <span aria-hidden className="absolute inset-0">
              <Drop className="absolute top-[22px] left-[48px] w-[22px] rotate-[-20deg]" />
              <Drop className="absolute top-[48px] left-[30px] w-[16px] rotate-[-40deg]" fill="#7ff0e6" />
              <Drop className="absolute top-[130px] left-[42px] w-[18px] rotate-[200deg]" fill="#7ff0e6" />
              <Drop className="absolute top-[18px] right-[70px] w-[22px] rotate-[25deg]" />
              <Drop className="absolute top-[80px] right-[52px] w-[18px] rotate-[60deg]" fill="#7ff0e6" />
            </span>
            <span className="absolute top-[50px] left-1/2 block w-max -translate-x-[52%] -rotate-[4deg] text-center font-splash text-[64px] leading-[0.8] uppercase sm:text-[80px]">
              <GradientWord gradient="linear-gradient(180deg,#9af7ee 0%,#4fd3ea 55%,#2aa6ef 100%)">{t.weekday.title[0]}</GradientWord>
              <span className="block text-white" style={{ textShadow: outline(5, NAVY, [4, 6]) }}>
                {t.weekday.title[1]}
              </span>
            </span>
            <span className="absolute bottom-[17px] left-[36%] -translate-x-1/2 text-[18px] font-semibold whitespace-nowrap text-navy">{t.weekday.line}</span>
            <m.span
              aria-hidden
              className="absolute right-[22px] bottom-[16px] grid h-[62px] w-[112px] place-items-center rounded-[10px] bg-[#ffc519] font-splash text-[30px] text-navy uppercase shadow-[3px_4px_0_rgb(11_31_77/0.25)]"
              initial={{ rotate: -12 }}
              whileInView={{ rotate: [-12, -18, -8, -14, -12] }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {t.weekday.sticker}
            </m.span>
          </Ticket>

          <Ticket
            href={t.birthday.href}
            label={`${t.birthday.title.join(" ")} ${t.birthday.line} ${t.birthday.fine.join(" ")}`}
            delay={0.12}
            className="h-[234px]"
            background="#fec513"
          >
            <span aria-hidden className="absolute inset-0">
              {confetti.map(([x, y, c, r], i) => (
                <span key={i} className="absolute h-[9px] w-[4px] rounded-[1px]" style={{ left: `${x}%`, top: `${y}%`, background: c, transform: `rotate(${r}deg)` }} />
              ))}
            </span>
            <span className="absolute inset-x-0 top-[54px] block text-center font-splash leading-[0.9] uppercase">
              <span className="block text-[72px] text-[#fe4853]" style={{ textShadow: outline(4, NAVY, [3, 5]) }}>
                {t.birthday.title[0]}
              </span>
              <span className="block text-[54px] text-navy" style={{ textShadow: "2px 3px 0 rgb(255 255 255 / 0.55)" }}>
                {t.birthday.title[1]}
              </span>
            </span>
            <span className="absolute inset-x-2 top-[168px] text-center text-[17px] leading-tight font-semibold text-navy">{t.birthday.line}</span>
            <span className="absolute inset-x-2 top-[192px] text-center text-[12px] leading-[1.3] font-semibold text-navy">
              {t.birthday.fine[0]}
              <br />
              {t.birthday.fine[1]}
            </span>
          </Ticket>

          <Ticket href={t.meals.href} label={`${t.meals.title.join(" ")}: ${t.meals.line}`} delay={0.24} className="h-[234px]" background="#fe5e66">
            <Plate className="absolute top-[26px] left-1/2 w-[118px] -translate-x-1/2" />
            <span className="absolute inset-x-0 top-[108px] block text-center font-splash leading-[0.95] text-white uppercase">
              <span className="block text-[40px]" style={{ textShadow: outline(3.5, NAVY, [2, 4]) }}>
                {t.meals.title[0]}
              </span>
              <span className="block text-[57px]" style={{ textShadow: outline(4, NAVY, [3, 5]) }}>
                {t.meals.title[1]}
              </span>
            </span>
            <span className="absolute inset-x-2 bottom-[17px] text-center text-[15px] font-extrabold text-white" style={{ textShadow: outline(1.5, NAVY) }}>
              {t.meals.line}
            </span>
          </Ticket>
        </ul>

        <Reveal className="mt-12 flex justify-center lg:mt-[29px]" amount={0.5}>
          <Link
            href="/offers/"
            className="inline-flex h-[55px] items-center gap-2 rounded-full bg-[#2b58fb] px-[31px] text-[22px] font-bold text-sun shadow-[0_8px_18px_rgb(43_88_251/0.3)] transition hover:-translate-y-1"
          >
            Explore All Offers <Arrow className="size-[22px]" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
