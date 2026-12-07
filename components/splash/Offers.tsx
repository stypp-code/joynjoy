"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { m, useInView, type Variants } from "motion/react";
import { useReducedAfterMount } from "./Motion";
import { offerCards } from "@/content/home";
import { Arrow } from "./icons";
import { EASE } from "./Motion";
import { SwipeDots } from "./SwipeDots";

const NAVY = "#0b1f4d";
const GROUND = "#f5f8fd";

// Timings (seconds from the moment 30% of the section is on screen)
const T_CARDS = 0.35;
const CARD_GAP = 0.15;

const drop: Variants = {
  hidden: { opacity: 0, y: -40 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 14, delay: d } }),
};
const popIn: Variants = {
  hidden: { scale: 0 },
  show: (d: number) => ({ scale: 1, transition: { type: "spring", stiffness: 420, damping: 16, delay: d } }),
};
const sticker: Variants = {
  hidden: { opacity: 0, y: -60, rotate: -6 },
  show: (d: number) => ({ opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 220, damping: 17, delay: d } }),
};
const draw: Variants = {
  hidden: { pathLength: 0 },
  show: { pathLength: 1, transition: { duration: 1.2, ease: "easeInOut" } },
};

const Doodle = ({ className, flip, d }: { className?: string; flip?: boolean; d: number }) => (
  <m.svg aria-hidden variants={popIn} custom={d} viewBox="0 0 80 90" className={className} style={flip ? { scaleX: -1 } : undefined} fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round">
    <path d="M30 8c-6 9-11 15-11 21a11 11 0 0 0 22 0c0-6-5-12-11-21z" />
    <path d="M58 40c-4 6-7 10-7 14a7 7 0 0 0 14 0c0-4-3-8-7-14z" />
    <path d="M14 58c8 4 13 10 10 18-6 2-12-2-14-8" />
  </m.svg>
);

const Bubbles = ({ className, flip, d }: { className?: string; flip?: boolean; d: number }) => (
  <m.svg aria-hidden variants={popIn} custom={d} viewBox="0 0 70 90" className={className} style={flip ? { scaleX: -1 } : undefined} fill="none" stroke={NAVY} strokeWidth="3">
    <circle cx="48" cy="14" r="7" />
    <circle cx="22" cy="48" r="14" />
    <circle cx="54" cy="70" r="7" />
    <path d="M15 42a8 8 0 0 1 6-4" strokeLinecap="round" />
  </m.svg>
);

/** Frame 2 (JoynJoyy-offers): "Splash-tastic offers!" with the three ticket cards, which drop in like stickers. */
export function Offers() {
  const reduce = useReducedAfterMount();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} aria-labelledby="offers-title" className="relative isolate overflow-hidden py-12 sm:py-14 lg:h-[598px] lg:py-0" style={{ background: GROUND }}>
      <m.div initial={reduce ? false : "hidden"} animate={reduce || inView ? "show" : "hidden"}>
        {/* faint line-art slides, drawn in */}
        <svg aria-hidden className="absolute top-0 -left-10 -z-10 h-full w-[520px] opacity-80" viewBox="0 0 520 600" fill="none" stroke="#cbe8f2" strokeWidth="2.5">
          <m.path variants={draw} d="M-40 120c120-60 260-40 330 40s40 190-60 220-200-20-190-110 130-130 230-80 150 170 90 290" />
          <m.path variants={draw} d="M-40 160c110-50 230-30 290 40s30 160-50 185-170-20-160-95 110-110 195-65 125 150 75 255" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <m.path variants={draw} key={i} d={`M${40 + i * 45} ${118 - i * 4 + (i > 2 ? i * 18 : 0)}l${8} ${36}`} />
          ))}
        </svg>
        <svg aria-hidden className="absolute top-0 -right-10 -z-10 h-full w-[520px] -scale-x-100 opacity-80" viewBox="0 0 520 600" fill="none" stroke="#cbe8f2" strokeWidth="2.5">
          <m.path variants={draw} d="M-40 80c140-40 280 0 320 90s-30 180-130 170-150-90-90-160 190-60 250 20 60 220-30 330" />
          <m.path variants={draw} d="M-40 120c120-30 240 5 275 82s-25 150-110 142-125-75-75-135 160-50 210 18 50 185-25 278" />
        </svg>

        <div className="mx-auto max-w-[1440px] px-4 lg:pt-[62px]">
          <h2 id="offers-title" className="relative mx-auto w-fit text-center font-splash leading-[0.96] uppercase">
            <m.span variants={drop} custom={0} className="relative block text-[44px] text-[#fe4853] [-webkit-text-stroke:1px_currentColor] sm:text-[56px] lg:pl-[0.078em] lg:text-[66px] lg:leading-[71px] lg:tracking-[0.078em] lg:[-webkit-text-stroke:1.5px_currentColor]">
              <Doodle d={0.2} className="absolute top-0 -left-[52px] w-[40px] lg:-left-[48px] lg:w-[42px]" />
              Splash-tastic
              <Doodle d={0.25} flip className="absolute top-0 -right-[52px] w-[40px] lg:-right-[60px] lg:w-[46px]" />
            </m.span>
            <m.span variants={drop} custom={0.12} className="relative mx-auto block w-fit text-[46px] text-navy lg:-top-[4px] [-webkit-text-stroke:1px_currentColor] sm:text-[58px] lg:pl-[0.056em] lg:text-[71px] lg:leading-[73px] lg:tracking-[0.056em] lg:[-webkit-text-stroke:1.5px_currentColor]">
              <Bubbles d={0.3} className="absolute top-1 -left-[64px] w-[42px] lg:-left-[55px]" />
              Offers!
              <Bubbles d={0.35} flip className="absolute top-1 -right-[64px] w-[42px] lg:-right-[56px]" />
            </m.span>
          </h2>

          {/* The three tickets are cut-outs of the frame, shown at the frame's size: 500, 259 and 249px wide.
              Phones: a swipe row of 85% wide cards. */}
          <ul
            id="offer-row"
            aria-label="Offers"
            className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto scroll-px-[7.5%] px-[7.5%] pt-2 pb-4 sm:mx-auto sm:max-w-[540px] sm:flex-wrap sm:justify-center sm:gap-x-[10px] sm:gap-y-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:relative lg:left-[2px] lg:mt-[26px] lg:w-[1030px] lg:max-w-none lg:flex-nowrap lg:gap-x-0 lg:pt-0"
          >
            {offerCards.map((c, i) => {
              const w = Math.round((c.w * 1440) / 2576);
              const land = T_CARDS + i * CARD_GAP;
              return (
                <li
                  key={c.id}
                  className={`w-[85%] shrink-0 snap-center sm:w-[min(100%,var(--w))] ${i === 1 ? "lg:ml-[11px]" : i === 2 ? "lg:ml-[10px]" : ""}`}
                  style={{ ["--w" as string]: `${w}px` }}
                >
                  <m.div variants={sticker} custom={land}>
                    <Link
                      href={c.href}
                      className="group relative block rounded-[22px] transition-[translate,rotate,filter] duration-200 ease-out hover:drop-shadow-[6px_6px_0_#0b1f4d] focus-visible:outline-offset-[2px] motion-safe:hover:-translate-y-[6px] motion-safe:hover:rotate-1"
                    >
                      <Image src={c.src} alt={c.alt} width={c.w} height={c.h} sizes={`(min-width: 640px) ${w}px, 85vw`} className="h-auto w-full" />
                      {c.layer?.kind === "sticker" ? (
                        <m.span
                          aria-hidden
                          className="absolute inset-0"
                          style={{ transformOrigin: c.layer.origin }}
                          variants={{
                            hidden: { rotate: 0 },
                            show: { rotate: [0, 7, 0], transition: { duration: 0.5, ease: "easeInOut", delay: land + 0.55 } },
                          }}
                        >
                          <Image src={c.layer.src} alt="" width={c.w} height={c.h} sizes={`(min-width: 640px) ${w}px, 85vw`} className="h-auto w-full" />
                        </m.span>
                      ) : c.layer ? (
                        <span aria-hidden className="confetti-drift absolute inset-0">
                          <Image src={c.layer.src} alt="" width={c.w} height={c.h} sizes={`(min-width: 640px) ${w}px, 85vw`} className="h-auto w-full" />
                        </span>
                      ) : null}
                    </Link>
                  </m.div>
                </li>
              );
            })}
          </ul>
          <SwipeDots target="offer-row" count={offerCards.length} className="mt-1 sm:hidden" />

          <m.div
            className="mt-10 flex justify-center sm:mt-12 lg:mt-[22px]"
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: T_CARDS + 3 * CARD_GAP + 0.45 } } }}
          >
            <Link
              href="/offers/"
              className="group lift inline-flex h-[55px] items-center gap-2 rounded-full bg-[#2b58fb] px-[34px] text-[22px] font-bold text-sun shadow-[0_8px_18px_rgb(43_88_251/0.3)]"
            >
              Explore All Offers <Arrow className="size-[22px] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </m.div>
        </div>
      </m.div>
    </section>
  );
}
