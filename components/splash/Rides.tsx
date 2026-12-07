"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { rideCards, rideWheel, ridesNav } from "@/content/home";
import { cn } from "@/lib/cn";
import { Photo } from "./Photo";
import { Reveal } from "./Motion";
import { Arrow, Chevron } from "./icons";

const BG = "#0d2253"; // the frame's navy, which the lifebuoy cut-out is drawn on

/** The "Book Now" sunburst: a sun-yellow pill with short spikes all round it. */
function Burst({ className }: { className?: string }) {
  const spikes: string[] = [];
  const cx = 85, cy = 36, rx = 80, ry = 31;
  const n = 26;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const b = ((i + 0.5) / n) * Math.PI * 2;
    const c = ((i + 1) / n) * Math.PI * 2;
    const p = (t: number, k: number) => `${(cx + Math.cos(t) * rx * k).toFixed(1)},${(cy + Math.sin(t) * ry * k).toFixed(1)}`;
    spikes.push(`${p(a, 0.92)} ${p(b, 1.13)} ${p(c, 0.92)}`);
  }
  return (
    <svg aria-hidden viewBox="0 0 170 72" className={className}>
      {spikes.map((pts) => (
        <polygon key={pts} points={pts} fill="#e9a213" />
      ))}
      <rect x="9" y="8" width="152" height="56" rx="28" fill="#fcb424" />
    </svg>
  );
}

/** Frame 3 (JoynJoyy-rides): nav strip, lifebuoy, heading, ride carousel and "Explore All Rides". */
export function Rides() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  // Carousel: arrows move one card; mouse drag with snap (touch and trackpad scroll natively).
  const step = () => {
    const card = track.current?.querySelector<HTMLElement>("[data-slug]");
    return card ? card.offsetWidth + 17.5 : 240;
  };
  const move = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    setEdges({ start: t.scrollLeft < 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  };
  useEffect(onScroll, []);

  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const t = track.current;
    if (!d || !t) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      t.style.scrollSnapType = "none";
      t.setPointerCapture(e.pointerId);
    }
    if (d.moved) t.scrollLeft = d.left - dx;
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const t = track.current;
    drag.current = null;
    if (!d || !t || !d.moved) return;
    if (t.hasPointerCapture(e.pointerId)) t.releasePointerCapture(e.pointerId);
    const s = step();
    const target = Math.round(t.scrollLeft / s) * s;
    t.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
    window.setTimeout(() => (t.style.scrollSnapType = ""), 450);
    // A drag is not a click on the card underneath.
    const swallow = (ev: Event) => {
      ev.preventDefault();
      ev.stopPropagation();
    };
    t.addEventListener("click", swallow, { capture: true, once: true });
    window.setTimeout(() => t.removeEventListener("click", swallow, { capture: true }), 0);
  };

  return (
    <section id="rides" aria-labelledby="rides-title" className="relative isolate overflow-hidden pb-16 text-white lg:h-[804px] lg:pb-0" style={{ background: BG }}>
      {/* faint water lines */}
      <svg aria-hidden className="absolute inset-x-0 top-[38%] -z-10 h-[260px] w-full opacity-[0.07]" preserveAspectRatio="none" viewBox="0 0 1440 260">
        {[0, 40, 80, 120, 160, 200].map((y) => (
          <path key={y} d={`M0 ${y + 30} q 60 -18 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0`} fill="none" stroke="#fff" strokeWidth="2" />
        ))}
      </svg>

      <Reveal className="relative mx-auto max-w-[1440px]">
        {/* Nav strip, as drawn across the top of the frame */}
        <nav aria-label="Rides shortcuts" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 pt-6 lg:block lg:h-[106px] lg:p-0">
          <ul className="flex flex-wrap justify-center gap-x-[37px] gap-y-1 lg:absolute lg:top-[35px] lg:left-[535px]">
            {ridesNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center text-[20px] tracking-[0.02em] text-white transition-colors hover:text-sun lg:min-h-[36px] lg:text-[21.5px]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/book/" className="lift relative grid h-[72px] w-[170px] place-items-center lg:absolute lg:top-[17px] lg:left-[1219px]">
            <Burst className="absolute inset-0 size-full" />
            <span className="relative text-[21px] font-semibold tracking-[0.01em] text-navy">Book Now</span>
          </Link>
        </nav>

        <div className="grid lg:block">
          {/* Heading and arrows */}
          <div className="flex items-end justify-between gap-6 px-4 pt-10 sm:px-6 lg:absolute lg:top-[127px] lg:left-[648px] lg:w-[736px] lg:items-center lg:p-0">
            <h2 id="rides-title" className="font-splash text-[40px] leading-[0.95] sm:text-[52px] lg:text-[60px] lg:leading-[59px] lg:tracking-[0.047em] lg:[-webkit-text-stroke:1.5px_currentColor]">
              <span className="block">RIDES THAT MAKE</span>
              <span className="block">
                YOU <span className="text-sun">SCREAM</span>
              </span>
            </h2>
            <div className="hidden shrink-0 gap-3 sm:flex lg:relative lg:-top-[3px]">
              <button
                type="button"
                onClick={() => move(-1)}
                disabled={edges.start}
                aria-controls="ride-track"
                aria-label="Previous ride"
                className="lift grid size-12 place-items-center rounded-full bg-sun text-navy shadow-[0_6px_16px_rgb(0_0_0/0.35)]"
              >
                <Chevron dir="left" className="size-6" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                disabled={edges.end}
                aria-controls="ride-track"
                aria-label="Next ride"
                className="lift grid size-12 place-items-center rounded-full bg-sun text-navy shadow-[0_6px_16px_rgb(0_0_0/0.35)]"
              >
                <Chevron className="size-6" />
              </button>
            </div>
          </div>

          {/* Lifebuoy: a cut-out of the frame, shown at its frame size (615 x 609) */}
          <div className="order-first mx-auto mt-6 w-full max-w-[520px] px-4 lg:absolute lg:top-[134px] lg:left-0 lg:mt-0 lg:w-[615px] lg:max-w-none lg:px-0">
            <Image src={rideWheel.src} alt={rideWheel.alt} width={rideWheel.w} height={rideWheel.h} sizes="(min-width: 1024px) 615px, 92vw" className="h-auto w-full" />
          </div>

          {/* Carousel */}
          <div className="relative mt-6 lg:absolute lg:top-[254px] lg:right-[min(0px,calc((1440px-100vw)/2))] lg:left-[646px] lg:mt-0">
            <div
              id="ride-track"
              ref={track}
              role="region"
              aria-roledescription="carousel"
              aria-label="Rides"
              onScroll={onScroll}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-[17px] lg:gap-[17.5px] overflow-x-auto scroll-px-4 px-4 py-3 select-none active:cursor-grabbing sm:scroll-px-6 sm:px-6 lg:scroll-px-0 lg:px-0 lg:pr-6"
            >
              {rideCards.map((c) => (
                <div key={c.slug} data-slug={c.slug} className="w-[222px] shrink-0 snap-start">
              <article
                aria-labelledby={`ride-${c.slug}`}
                className="lift relative h-[415px] overflow-hidden rounded-[20px] bg-[#0e1117] shadow-[0_14px_30px_rgb(0_0_0/0.35)]"
              >
                <div className="absolute inset-x-0 top-0 h-[294px]">
                  <Photo pic={c.pic} sizes="222px" />
                </div>
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_38%,rgb(14_17_23/0.85)_58%,#0e1117_70%)]" />
                <div className="absolute inset-x-0 bottom-0 p-[14px]">
                  <h3 id={`ride-${c.slug}`} className="text-[24px] leading-[1.05] font-extrabold tracking-[-0.01em]">
                    {c.title}
                  </h3>
                  <div className="mt-[7px] flex items-center gap-[10px]">
                    <span className="rounded-full border-[1.5px] border-white/60 px-[9px] py-[1px] text-[12px] leading-[18px] font-semibold tracking-[-0.01em] whitespace-nowrap">
                      {c.tag}
                    </span>
                    <span className="flex gap-[6px]" role="img" aria-label={`Thrill level ${c.dots} of 5`}>
                      {[0, 1, 2, 3, 4].map((d) => (
                        <span key={d} className={cn("size-[11px] rounded-full", d < c.dots ? "bg-lime" : "bg-white/20")} />
                      ))}
                    </span>
                  </div>
                  <p className="mt-[9px] min-h-[18px] text-[12px] leading-[18px] tracking-[-0.01em] whitespace-nowrap text-white/85">{c.line}</p>
                  <Link
                    href={`/rides/${c.slug}/`}
                    draggable={false}
                    className="mt-[9px] flex h-[38px] items-center justify-center gap-2 rounded-full bg-sun text-[15px] font-black text-navy uppercase transition-[filter] hover:brightness-105"
                  >
                    See ride <Arrow className="size-[18px]" />
                    <span className="sr-only">: {c.title}</span>
                  </Link>
                </div>
              </article>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-center px-4 lg:mt-[19px] lg:w-[700px] lg:px-0">
              <Link
                href="/rides/"
                className="lift inline-flex h-[58px] items-center gap-2 rounded-full bg-sun px-[30px] text-[22px] font-extrabold text-navy shadow-[0_8px_20px_rgb(0_0_0/0.3)]"
              >
                Explore All Rides <Arrow className="size-[22px]" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
