"use client";

import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion } from "motion/react";
import { eatShopCards } from "@/content/home";
import { packAll } from "@/lib/assets";
import { cn } from "@/lib/cn";
import { EASE, Reveal } from "./Motion";
import { Photo } from "./Photo";

// Dish tiles: photos/40 to 43-food-*.jpg and everything in food/. File names beyond that
// pattern are not in the brief, so the rows take whatever the pack holds, in name order.
const dishFiles = [...packAll(/^photos\/4[0-3]-food-/i), ...packAll(/^food\//i)];
const placeholderRows = [
  ["photos/40-food-…", "photos/41-food-…", "photos/42-food-…", "photos/43-food-…"],
  ["food/… 1", "food/… 2", "food/… 3", "food/… 4", "food/… 5"],
];
const rows: { src?: string; label: string }[][] = dishFiles.length
  ? [
      dishFiles.filter((_, i) => i % 2 === 0).map((src) => ({ src, label: src })),
      dishFiles.filter((_, i) => i % 2 === 1).map((src) => ({ src, label: src })),
    ].map((r, i) => (r.length ? r : placeholderRows[i].map((label) => ({ label }))))
  : placeholderRows.map((r) => r.map((label) => ({ label })));

function Tile({ src, label }: { src?: string; label: string }) {
  return (
    <span className="relative block size-[150px] shrink-0 overflow-hidden rounded-[18px] border-[5px] border-white bg-white shadow-[0_10px_26px_rgb(11_31_77/0.12)] sm:size-[180px]">
      <span className="relative block size-full overflow-hidden rounded-[13px]">
        {src ? (
          <Image src={src} alt="" fill sizes="180px" className="object-cover" />
        ) : (
          <span className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,#25488f,#0b1f4d)] px-2 text-center text-[12px] font-bold text-white/80">
            Photo: {label}
          </span>
        )}
      </span>
    </span>
  );
}

function MarqueeRow({ items, reverse, offset }: { items: { src?: string; label: string }[]; reverse?: boolean; offset?: boolean }) {
  // Repeat the set until one copy is wider than a big screen, then render two copies for a seamless loop.
  const set = Array.from({ length: Math.max(1, Math.ceil(10 / items.length)) }, () => items).flat();
  return (
    <div className={cn("flex w-max gap-[27px] pr-[27px]", reverse ? "anim-marquee-reverse" : "anim-marquee", offset && "-ml-[103px]")}>
      {[0, 1].map((copy) => (
        <div key={copy} className="flex gap-[27px]">
          {set.map((t, i) => (
            <Tile key={`${copy}-${i}`} {...t} />
          ))}
        </div>
      ))}
    </div>
  );
}

function DrawnWave({ d, className, delay = 0 }: { d: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <svg aria-hidden className={className} viewBox="0 0 1440 140" preserveAspectRatio="none" fill="none">
      <m.path
        d={d}
        stroke="#5ccccc"
        strokeWidth="3"
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.6, ease: EASE, delay }}
      />
    </svg>
  );
}

/** Section 9a: "Coastal cravings" with two dish rows sliding in opposite directions. */
export function FoodMarquee() {
  return (
    <section aria-labelledby="food-title" className="relative overflow-hidden bg-white py-16 lg:h-[810px] lg:py-0">
      <DrawnWave className="absolute top-[56px] left-0 h-[90px] w-[560px] lg:top-[60px]" d="M0 60 C 240 30, 520 70, 760 66 S 1240 40, 1440 20" />
      <DrawnWave className="absolute bottom-[50px] left-0 h-[100px] w-full" d="M0 120 C 200 60, 420 60, 700 90 S 1150 40, 1440 60" delay={0.2} />

      <div className="relative mx-auto grid max-w-[1440px] items-start gap-10 lg:grid-cols-[604px_1fr] lg:gap-0">
        <div className="px-4 sm:px-6 lg:pt-[200px] lg:pl-[110px]">
          <Reveal as="p" className="text-[15px] font-black tracking-[0.3em] text-coral-ink uppercase">
            Hungry after the splash?
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="food-title" className="mt-4 font-splash text-[56px] leading-[0.94] text-navy uppercase sm:text-[72px] lg:mt-[18px] lg:text-[80px]">
              Coastal
              <br />
              cravings
            </h2>
          </Reveal>
          <Reveal as="p" delay={0.16} className="mt-6 max-w-[400px] text-[20px] leading-[1.4] text-slate lg:mt-[14px]">
            Two restaurants, pure veg and non-veg, plus Chinese, snacks, ice cream and fresh juices.
          </Reveal>
          <Reveal as="p" delay={0.22} className="mt-4 text-[15px] font-bold text-[#6b7590] lg:mt-[16px]">
            Outside food isn&apos;t allowed inside the park.
          </Reveal>
          <Reveal delay={0.28} className="mt-7 lg:mt-[26px]">
            <Link
              href="/food-and-shop/#dining"
              className="inline-flex h-[54px] items-center gap-2 rounded-full bg-sun px-[30px] text-[18px] font-extrabold text-navy transition hover:-translate-y-1"
            >
              See Dining <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>

        <div
          aria-hidden
          className="marquee-pause flex flex-col gap-[25px] overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent_0,#000_90px)] lg:mt-[190px]"
        >
          <MarqueeRow items={rows[0]} />
          <MarqueeRow items={rows[1]} reverse offset />
        </div>
      </div>
    </section>
  );
}

/** Section 9b: "Eat, shop & chill" on the aqua band. */
export function EatShop() {
  return (
    <section aria-labelledby="eat-title" className="relative isolate overflow-hidden bg-aqua py-16 lg:h-[810px] lg:py-0">
      {/* drifting white wave texture */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <svg className="anim-drift absolute top-0 left-0 h-full w-[200%]" viewBox="0 0 2880 810" preserveAspectRatio="none" fill="none">
          {Array.from({ length: 20 }, (_, i) => (
            <path
              key={i}
              d={`M0 ${20 + i * 42} ${Array.from({ length: 24 }, (_, k) => `q 30 ${k % 2 ? 8 : -8} 60 0 t 60 0`).join(" ")}`}
              stroke="#fff"
              strokeOpacity="0.16"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        <header className="text-center lg:pt-[59px]">
          <Reveal as="p" className="text-[15px] font-black tracking-[0.3em] text-navy uppercase">
            Inside the park
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="eat-title" className="mt-3 font-splash text-[48px] leading-none text-navy uppercase sm:text-[64px] lg:mt-[14px] lg:text-[84px]">
              Eat, shop &amp; chill
            </h2>
          </Reveal>
          <Reveal as="p" delay={0.16} className="mt-4 text-[20px] font-bold text-white [text-shadow:0_1px_2px_rgb(11_31_77/0.55)] lg:mt-[10px]">
            Everything you need between splashes.
          </Reveal>
        </header>

        <ul className="mt-10 grid gap-[24px] sm:grid-cols-2 lg:mt-[30px] lg:grid-cols-4">
          {eatShopCards.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.08} className="flex flex-col rounded-[20px] bg-white p-[12px] shadow-[0_16px_34px_rgb(11_31_77/0.18)] lg:h-[419px]">
              <div className="relative h-[200px] overflow-hidden rounded-[14px]">
                <Photo photo={c.photo} alt={c.title} sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw" />
                <ul className="absolute top-[10px] left-[10px] flex flex-wrap gap-[6px]">
                  {c.chips.map((chip) => (
                    <li key={chip} className="rounded-full bg-[#0c2c58]/80 px-[11px] py-[3px] text-[14px] font-semibold text-white backdrop-blur-sm">
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
              <h3 className="mt-[20px] px-[8px] text-[24px] leading-tight font-extrabold text-navy lg:text-[25px]">{c.title}</h3>
              <p className="mt-[10px] px-[8px] text-[17px] leading-[1.35] text-slate">{c.line}</p>
              <Link
                href={c.href}
                className="mt-6 flex h-[48px] items-center justify-center rounded-full bg-sun text-[18px] font-black tracking-[0.04em] text-navy uppercase transition hover:-translate-y-0.5 lg:mt-auto"
              >
                {c.cta}
                <span className="sr-only">: {c.title}</span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 flex justify-center lg:mt-[56px]" amount={0.5}>
          <Link
            href="/food-and-shop/"
            className="inline-flex h-[53px] items-center gap-2 rounded-full bg-navy px-[30px] text-[19px] font-extrabold text-sun transition hover:-translate-y-1"
          >
            Explore Dining &amp; Shopping <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
