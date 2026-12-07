"use client";

import Link from "next/link";
import { m, useReducedMotion } from "motion/react";
import { amenities, resortRooms } from "@/content/home";
import { cn } from "@/lib/cn";
import { EASE, Reveal } from "./Motion";
import { Photo } from "./Photo";
import { Arrow, BellIcon, BroomIcon, ParkingIcon, PlateIcon, SnowIcon, WifiIcon } from "./icons";

const amenityIcon = { snow: SnowIcon, plate: PlateIcon, parking: ParkingIcon, wifi: WifiIcon, bell: BellIcon, broom: BroomIcon };

/** Section 7: Joy n Joyy Adventure Resort. */
export function Resort() {
  const reduce = useReducedMotion();
  return (
    <section id="resort" aria-labelledby="resort-title" className="bg-white py-16 lg:h-[810px] lg:py-0">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[60px]">
        <header className="text-center lg:pt-[48px]">
          <Reveal as="p" className="text-[15px] font-black tracking-[0.28em] text-teal-ink uppercase">
            Stay at the park
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="resort-title" className="mt-3 font-splash text-[40px] leading-none text-navy uppercase sm:text-[56px] lg:mt-[14px] lg:text-[72px]">
              Joy n Joyy Adventure Resort
            </h2>
          </Reveal>
          <Reveal as="p" delay={0.16} className="mt-4 text-[18px] text-slate lg:mt-[6px] lg:text-[20px]">
            Stay over and make it a full adventure. Perfect for families and school trips.
          </Reveal>
        </header>

        <ul className="mt-10 grid gap-[31px] md:grid-cols-2 lg:mt-[30px]">
          {resortRooms.map((r, i) => (
            <li key={r.title} className="group overflow-hidden rounded-[22px] bg-white shadow-[0_14px_40px_rgb(11_31_77/0.12)]">
              <m.div
                className="relative h-[220px] overflow-hidden sm:h-[280px]"
                initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
                whileInView={{ clipPath: "inset(0% 0 0 0)" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
              >
                <Photo photo={r.photo} alt={r.alt} sizes="(min-width: 768px) 645px, 100vw" className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
              </m.div>
              <div className="px-6 pt-[22px] pb-[22px] lg:px-[43px]">
                <h3 className="flex flex-wrap items-center gap-x-[13px] gap-y-2 text-[30px] leading-none font-extrabold text-navy">
                  {r.title}
                  <span
                    className={cn(
                      "rounded-full px-[12px] py-[5px] text-[13px] font-extrabold tracking-[0.02em] text-white uppercase",
                      r.tone === "coral" ? "bg-coral-ink" : "bg-teal-ink",
                    )}
                  >
                    {r.badge}
                  </span>
                </h3>
                <p className="mt-[11px] text-[17px] text-slate">{r.line}</p>
                <Link
                  href={r.href}
                  className="mt-[13px] inline-flex h-[42px] items-center gap-2 rounded-full bg-sun px-[22px] text-[15px] font-black tracking-[0.04em] text-navy uppercase transition hover:-translate-y-0.5"
                >
                  {r.cta} <Arrow className="size-[16px]" />
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <ul aria-label="Resort amenities" className="mt-6 grid grid-cols-2 gap-y-6 rounded-[32px] bg-navy px-4 py-6 text-white sm:grid-cols-3 lg:mt-[25px] lg:h-[95px] lg:grid-cols-6 lg:rounded-full lg:px-[40px] lg:py-0">
          {amenities.map((a, i) => {
            const Icon = amenityIcon[a.icon];
            return (
              <li key={a.label} className="flex flex-col items-center justify-center gap-[8px] text-center">
                <m.span
                  className="grid size-[36px] place-items-center rounded-full bg-teal"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ type: "spring", stiffness: 380, damping: 14, delay: 0.1 + i * 0.08 }}
                >
                  <Icon className="size-[22px]" />
                </m.span>
                <span className="text-[15px] leading-tight font-bold lg:text-[16px]">{a.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
