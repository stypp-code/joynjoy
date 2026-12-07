"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { m, useReducedMotion } from "motion/react";
import { rideCards, rideStops } from "@/content/home";
import { cn } from "@/lib/cn";
import { Lifebuoy } from "./Lifebuoy";
import { Photo } from "./Photo";
import { EASE } from "./Motion";
import { Arrow, Chevron, DuckIcon, RingIcon, SlideIcon, WaveIcon } from "./icons";

const stopIcon = { slide: SlideIcon, wave: WaveIcon, ring: RingIcon, duck: DuckIcon };

// Stop centres inside the 648 x 640 wheel box (percent), as drawn: on the rim at -47°, -16°, 15° and 44°.
const stopAt = [
  { x: 52.6, y: 15.8 },
  { x: 64.4, y: 37.2 },
  { x: 64.4, y: 61.1 },
  { x: 54.8, y: 81.7 },
];

/**
 * Section 3: "Rides that make you scream". Picking a stop on the lifebuoy spins it and
 * brings that ride to the front of the carousel. The "What are you here for?" chips above
 * do the same with a set of rides: `highlight` is that set (null shows all) and
 * `highlightKey` goes up on every chip tap, so the most recent choice wins.
 */
export function Rides({ highlight, highlightKey = 0 }: { highlight?: string[] | null; highlightKey?: number }) {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [spin, setSpin] = useState(0);
  const [stopPick, setStopPick] = useState<{ i: number; key: number } | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const fromStop = stopPick !== null && stopPick.key === highlightKey;
  const focus: string[] | null = fromStop ? [rideStops[stopPick.i].slug] : highlightKey ? (highlight ?? null) : null;
  const chipNames = highlight ? rideCards.filter((c) => highlight.includes(c.slug)).map((c) => c.title) : [];
  const status = fromStop
    ? `${rideStops[stopPick.i].label}: ${rideStops[stopPick.i].ride}`
    : !highlightKey
      ? ""
      : !highlight
        ? "Showing all rides"
        : chipNames.length
          ? `Showing ${chipNames.join(", ")}`
          : "No rides of this kind in the carousel";

  const scrollToSlug = useCallback(
    (slug: string) => {
      const el = track.current?.querySelector<HTMLElement>(`[data-slug="${slug}"]`);
      if (!el || !track.current) return;
      track.current.scrollTo({ left: el.offsetLeft - track.current.offsetLeft, behavior: reduce ? "auto" : "smooth" });
    },
    [reduce],
  );

  const pick = (i: number) => {
    setSpin((s) => s + ((i - active + 4) % 4 || 4) * 90);
    setActive(i);
    setStopPick({ i, key: highlightKey });
    scrollToSlug(rideStops[i].slug);
  };

  // A chip tap above scrolls the carousel to the first matching ride.
  useEffect(() => {
    const first = highlight?.find((slug) => rideCards.some((c) => c.slug === slug));
    if (highlightKey && first) scrollToSlug(first);
  }, [highlightKey, highlight, scrollToSlug]);

  const onStopKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!next) return;
    e.preventDefault();
    const j = (i + next + rideStops.length) % rideStops.length;
    document.getElementById(`ride-stop-${j}`)?.focus();
  };

  // Carousel: arrows move one card; mouse drag with snap (touch and trackpad scroll natively).
  const step = () => {
    const card = track.current?.querySelector<HTMLElement>("[data-slug]");
    return card ? card.offsetWidth + 17 : 240;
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
    <section id="rides" aria-labelledby="rides-title" className="relative isolate overflow-hidden bg-navy pb-16 text-white lg:pb-[34px]">
      {/* faint water lines */}
      <svg aria-hidden className="absolute inset-x-0 top-[38%] -z-10 h-[260px] w-full opacity-[0.07]" preserveAspectRatio="none" viewBox="0 0 1440 260">
        {[0, 40, 80, 120, 160, 200].map((y) => (
          <path key={y} d={`M0 ${y + 30} q 60 -18 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0`} fill="none" stroke="#fff" strokeWidth="2" />
        ))}
      </svg>

      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[45%_55%] lg:grid-rows-[auto_1fr]">
        {/* Heading and arrows */}
        <div className="flex items-end justify-between gap-6 px-4 pt-14 sm:px-6 lg:col-start-2 lg:row-start-1 lg:items-center lg:pt-[72px] lg:pr-[56px] lg:pl-0">
          <h2 id="rides-title" className="font-splash text-[40px] leading-[0.95] sm:text-[52px] lg:text-[62px]">
            <span className="block">RIDES THAT MAKE</span>
            <span className="block">
              YOU <span className="text-sun">SCREAM</span>
            </span>
          </h2>
          <div className="hidden shrink-0 gap-3 sm:flex">
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={edges.start}
              aria-controls="ride-track"
              aria-label="Previous ride"
              className="grid size-12 place-items-center rounded-full bg-sun text-navy shadow-[0_6px_16px_rgb(0_0_0/0.35)] transition hover:-translate-y-0.5 disabled:opacity-40"
            >
              <Chevron dir="left" className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              disabled={edges.end}
              aria-controls="ride-track"
              aria-label="Next ride"
              className="grid size-12 place-items-center rounded-full bg-sun text-navy shadow-[0_6px_16px_rgb(0_0_0/0.35)] transition hover:-translate-y-0.5 disabled:opacity-40"
            >
              <Chevron className="size-6" />
            </button>
          </div>
        </div>

        {/* Lifebuoy wheel */}
        <div className="relative mt-6 w-full max-w-[560px] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-[60px] lg:max-w-none">
          <div className="relative aspect-[648/640] w-full [container-type:inline-size]">
            <m.div
              className="absolute top-[0.94%] left-[-26.2%] aspect-square w-[95.7%]"
              initial={{ rotate: -40, opacity: 0 }}
              whileInView={{ rotate: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: EASE }}
            >
              <m.div className="h-full w-full" animate={{ rotate: spin }} transition={{ type: "spring", stiffness: 60, damping: 13, mass: 1 }}>
                <Lifebuoy />
              </m.div>
            </m.div>

            <div role="group" aria-label="Ride types" className="contents">
              {rideStops.map((s, i) => {
                const Icon = stopIcon[s.icon];
                const on = i === active;
                return (
                  <button
                    key={s.id}
                    id={`ride-stop-${i}`}
                    type="button"
                    aria-pressed={on}
                    aria-controls="ride-track"
                    onClick={() => pick(i)}
                    onKeyDown={(e) => onStopKey(e, i)}
                    className="group absolute flex -translate-y-1/2 items-center rounded-full text-left focus-visible:outline-offset-4"
                    style={{ left: `calc(${stopAt[i].x}% - 7.1cqw)`, top: `${stopAt[i].y}%` }}
                  >
                    <m.span
                      className="relative grid size-[14.2cqw] shrink-0 place-items-center rounded-full"
                      animate={{ scale: on ? 1.22 : 1 }}
                      whileHover={{ scale: on ? 1.26 : 1.08 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    >
                      <m.span
                        aria-hidden
                        className="absolute -inset-[18%] rounded-full bg-[radial-gradient(circle,rgb(32_198_236/0.65)_35%,rgb(32_198_236/0)_70%)]"
                        animate={{ opacity: on ? 1 : 0 }}
                        transition={{ duration: 0.4 }}
                      />
                      <span
                        className={cn(
                          "relative grid size-full place-items-center rounded-full shadow-[0_8px_20px_rgb(0_0_0/0.35)] transition-colors duration-300",
                          on ? "bg-[#20c6ec] text-white ring-[0.6cqw] ring-white/70" : "bg-white text-navy",
                        )}
                      >
                        <Icon className="size-[58%]" />
                      </span>
                    </m.span>
                    <span className="ml-[3.2cqw] flex flex-col items-start">
                      <span className="font-splash text-[5.9cqw] leading-none text-white drop-shadow-[0_2px_0_rgb(0_0_0/0.25)]">{s.label}</span>
                      <span
                        className={cn(
                          "mt-[1.4cqw] rounded-full px-[1.9cqw] py-[0.5cqw] text-[2.5cqw] leading-snug font-semibold whitespace-nowrap text-navy transition-colors",
                          on ? "bg-[#29b6e6]" : "bg-[#29b6e6]/90",
                        )}
                      >
                        {s.ride}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative mt-4 lg:col-start-2 lg:row-start-2 lg:mt-[3px] lg:mr-[min(0px,calc((1440px-100vw)/2))]">
          <p className="sr-only" aria-live="polite">
            {status}
          </p>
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
            className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-[17px] overflow-x-auto scroll-px-4 px-4 py-3 select-none active:cursor-grabbing sm:scroll-px-6 sm:px-6 lg:scroll-px-0 lg:px-0 lg:pr-6"
          >
            {rideCards.map((c, i) => {
              const dim = focus && focus.length > 0 && !focus.includes(c.slug);
              const lit = focus && focus.includes(c.slug);
              return (
                <m.div
                  key={c.slug}
                  data-slug={c.slug}
                  className="w-[222px] shrink-0 snap-start"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
                >
                <m.article
                  aria-labelledby={`ride-${c.slug}`}
                  className={cn(
                    "relative h-[415px] overflow-hidden rounded-[20px] bg-[#0e1117] shadow-[0_14px_30px_rgb(0_0_0/0.35)]",
                    lit && "ring-4 ring-[#20c6ec]",
                  )}
                  animate={{ opacity: dim ? 0.45 : 1 }}
                  whileHover={{ y: -8, rotate: -1.5 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <div className="absolute inset-x-0 top-0 h-[78%]">
                    <Photo photo={c.photo} alt={c.title} sizes="222px" />
                  </div>
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_38%,rgb(14_17_23/0.85)_58%,#0e1117_70%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-[14px]">
                    <h3 id={`ride-${c.slug}`} className="text-[24px] leading-[1.05] font-extrabold tracking-[-0.01em]">
                      {c.title}
                    </h3>
                    <div className="mt-[10px] flex items-center gap-[14px]">
                      <span className="rounded-full border-[1.5px] border-white/60 px-[9px] py-[1px] text-[13px] leading-[18px] font-semibold whitespace-nowrap">
                        {c.tag}
                      </span>
                      <span className="flex gap-[6px]" role="img" aria-label={`Thrill level ${c.dots} of 5`}>
                        {[0, 1, 2, 3, 4].map((d) => (
                          <span key={d} className={cn("size-[11px] rounded-full", d < c.dots ? "bg-lime" : "bg-white/20")} />
                        ))}
                      </span>
                    </div>
                    <p className="mt-[10px] min-h-[18px] text-[13px] leading-[18px] text-white/85">{c.line}</p>
                    <Link
                      href={`/rides/${c.slug}/`}
                      draggable={false}
                      className="mt-[12px] flex h-[38px] items-center justify-center gap-2 rounded-full bg-sun text-[15px] font-black text-navy uppercase transition hover:brightness-105"
                    >
                      See ride <Arrow className="size-[18px]" />
                      <span className="sr-only">: {c.title}</span>
                    </Link>
                  </div>
                </m.article>
                </m.div>
              );
            })}
          </div>
          <div className="mt-6 flex justify-center px-4 lg:mt-[19px] lg:w-[700px] lg:px-0">
            <Link
              href="/rides/"
              className="inline-flex h-[58px] items-center gap-2 rounded-full bg-sun px-[30px] text-[22px] font-extrabold text-navy shadow-[0_8px_20px_rgb(0_0_0/0.3)] transition hover:-translate-y-1"
            >
              Explore All Rides <Arrow className="size-[22px]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
