"use client";

import { m, useReducedMotion } from "motion/react";
import { directionsHref, footerContact, nearbyPlaces } from "@/content/home";
import { EASE, Reveal } from "./Motion";
import { Photo } from "./Photo";
import { Arrow, BusIcon, CarIcon, ClockIcon, PinIcon, TrainIcon } from "./icons";

// Desktop grid slots: two columns each side of the centre badge, two rows.
const slot = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-1 lg:row-start-2",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-4 lg:row-start-1",
  "lg:col-start-5 lg:row-start-1",
  "lg:col-start-4 lg:row-start-2",
  "lg:col-start-5 lg:row-start-2",
];

/** Section 10: "Explore around Honnavar". */
export function Nearby() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="nearby-title" className="relative isolate overflow-hidden bg-offwhite py-16 lg:h-[810px] lg:py-0">
      {/* faint roads, and the dashed lines from the park to the nearest cards (desktop) */}
      <svg aria-hidden className="absolute inset-0 -z-10 hidden h-full w-full lg:block" viewBox="0 0 1440 810" preserveAspectRatio="none" fill="none">
        <defs>
          <mask id="nearby-draw">
            {["M720 587 L612 525", "M720 587 L828 525"].map((d) => (
              <m.path
                key={d}
                d={d}
                stroke="#fff"
                strokeWidth="8"
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EASE, delay: 0.6 }}
              />
            ))}
          </mask>
        </defs>
        <m.path
          d="M688 200 C 676 300, 672 380, 704 470 S 650 700, 657 810"
          stroke="#5ccccc"
          strokeOpacity="0.4"
          strokeWidth="2"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: EASE }}
        />
        <m.path
          d="M0 668 C 300 640, 520 640, 640 620 S 900 600, 1100 585 S 1330 568, 1440 559"
          stroke="#5ccccc"
          strokeOpacity="0.4"
          strokeWidth="2"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
        />
        <g mask="url(#nearby-draw)">
          <path d="M720 587 L612 525 M720 587 L828 525" stroke="#5ccccc" strokeWidth="2.5" strokeDasharray="8 8" />
        </g>
      </svg>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <header className="text-center lg:pt-[40px]">
          <Reveal as="p" className="text-[15px] font-black tracking-[0.3em] text-coral-ink uppercase">
            Make a weekend of it
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="nearby-title" className="mt-3 font-splash text-[40px] leading-none text-navy uppercase sm:text-[56px] lg:mt-[12px] lg:text-[68px]">
              Explore around Honnavar
            </h2>
          </Reveal>
          <Reveal as="p" delay={0.16} className="mt-4 text-[18px] text-slate lg:mt-[6px] lg:text-[20px]">
            Beaches, waterfalls and temples, a short drive from the park.
          </Reveal>
        </header>

        <div className="mt-10 grid gap-[17px] sm:grid-cols-2 lg:mt-[42px] lg:grid-cols-[271px_271px_188px_271px_272px] lg:grid-rows-[188px_188px] lg:gap-x-[17px] lg:gap-y-[18px]">
          {/* Centre badge */}
          <div className="relative grid place-items-center py-8 sm:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:py-0">
            <span aria-hidden className="anim-ripple absolute size-[204px] rounded-full bg-[#dfe4ee]" />
            <span aria-hidden className="anim-ripple-late absolute size-[204px] rounded-full bg-[#dfe4ee]" />
            <span aria-hidden className="absolute size-[204px] rounded-full bg-[#e2e5ed]" />
            <m.p
              className="relative grid size-[182px] shrink-0 place-content-center justify-items-center rounded-full bg-navy px-6 text-center text-[16px] leading-[1.3] font-extrabold text-white"
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ type: "spring", stiffness: 200, damping: 14 }}
            >
              <PinIcon className="mb-2 h-[30px] w-[22px]" />
              Joy n Joyy Water Park, Mavinakurva
            </m.p>
          </div>

          <ul role="list" className="contents">
            {nearbyPlaces.map((p, i) => {
              const right = i >= 4;
              return (
                <m.li
                  key={p.name}
                  className={`flex gap-[12px] rounded-[22px] bg-white p-[10px] shadow-[0_12px_30px_rgb(11_31_77/0.08)] ${slot[i]}`}
                  initial={{ opacity: 0, x: right ? -70 : 70, rotate: right ? -6 : 6, scale: 0.85 }}
                  whileInView={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.1 + (i % 4) * 0.08 }}
                >
                  <div className="relative h-[168px] w-[128px] shrink-0 overflow-hidden rounded-[14px]">
                    <Photo photo={p.photo} alt={p.name} sizes="128px" />
                  </div>
                  <div className="flex flex-col justify-center pr-1">
                    <h3 className="text-[19px] leading-[1.2] font-extrabold text-navy">{p.name}</h3>
                    <p className="mt-[12px] inline-flex w-fit items-center gap-[6px] rounded-full bg-sun px-[12px] py-[3px] text-[17px] font-extrabold text-navy">
                      <CarIcon className="size-[22px]" />
                      {p.minutes} min<span className="sr-only"> drive</span>
                    </p>
                  </div>
                </m.li>
              );
            })}
          </ul>
        </div>

        <Reveal
          className="mt-8 flex flex-col gap-4 rounded-[28px] bg-navy px-6 py-6 text-white lg:mt-[57px] lg:h-[84px] lg:flex-row lg:items-center lg:justify-between lg:rounded-full lg:py-0 lg:pr-[12px] lg:pl-[36px]"
          amount={0.5}
        >
          <ul className="flex flex-col gap-3 text-[17px] font-semibold lg:flex-row lg:gap-[84px] lg:text-[19px]">
            <li className="flex items-center gap-[10px]">
              <BusIcon className="size-[24px] shrink-0" />3 km from Honnavar bus stand
            </li>
            <li className="flex items-center gap-[10px]">
              <TrainIcon className="size-[24px] shrink-0" />7 km from the railway station
            </li>
            <li className="flex items-center gap-[10px]">
              <ClockIcon className="size-[24px] shrink-0" />
              {footerContact.hours}
            </li>
          </ul>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[50px] w-fit items-center gap-2 rounded-full bg-sun px-[19px] text-[17px] font-black tracking-[0.04em] text-navy uppercase transition hover:-translate-y-0.5"
          >
            Get directions <Arrow className="size-[16px]" />
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
