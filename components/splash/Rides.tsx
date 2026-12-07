"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatePresence, LazyMotion, m, useInView, type Variants } from "motion/react";
import { rideCards, rideCategories, rideWheel, type RideCategory } from "@/content/home";
import { cn } from "@/lib/cn";
import { Photo } from "./Photo";
import { EASE, useReducedAfterMount } from "./Motion";
import { Arrow, Chevron } from "./icons";

const BG = "#0d2253"; // the frame's navy, which the lifebuoy cut-out is drawn on
const GLOW = "0 0 0 8px rgba(92,204,204,.35), 0 0 32px rgba(92,204,204,.8)";

// Layout and layoutId need the bigger motion bundle; it loads only when this section mounts.
const loadMax = () => import("./motion-max").then((r) => r.default);

/**
 * Where each ride type sits on the lifebuoy image (1100 x 1090), in percent of the image.
 * `hit` covers the icon and its words; `disc` is the round icon the glow ring goes around.
 */
const spots: Record<RideCategory, { hit: [number, number, number, number]; disc: [number, number, number] }> = {
  thrill: { hit: [506, 58, 946, 267], disc: [608, 160, 186] },
  family: { hit: [665, 318, 1050, 482], disc: [747, 400, 164] },
  chill: { hit: [665, 594, 1098, 758], disc: [747, 676, 164] },
  little: { hit: [553, 829, 1045, 994], disc: [635, 911.5, 164] },
};
const pctX = (v: number) => `${(v / 1100) * 100}%`;
const pctY = (v: number) => `${(v / 1090) * 100}%`;

const line: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE, delay: d } }),
};
const card: Variants = {
  hidden: { opacity: 0, x: 80 },
  show: (i: number) => ({ opacity: 1, x: 0, scale: 1, transition: { duration: 0.6, ease: EASE, delay: 0.3 + i * 0.08 } }),
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.25 } },
};
const dot: Variants = {
  hidden: { backgroundColor: "rgba(255,255,255,0.2)" },
  show: (t: number) => ({ backgroundColor: "#b8f23a", transition: { duration: 0.2, delay: t } }),
};
const pop: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (d: number) => ({ opacity: 1, scale: 1, transition: { type: "spring", stiffness: 380, damping: 18, delay: d } }),
};

/** Frame 3 (JoynJoyy-rides): lifebuoy filters, heading, ride carousel and "Explore All Rides". */
export function Rides() {
  const reduce = useReducedAfterMount();
  const section = useRef<HTMLElement>(null);
  // Everything plays once, when 30% of the section is on screen.
  const inView = useInView(section, { once: true, amount: 0.3 });
  // Reduced motion: everything starts in its final place (the filters still work).
  const state = reduce || inView ? "show" : "hidden";
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [index, setIndex] = useState(0);
  const [filter, setFilter] = useState<RideCategory | null>(null);
  const shown = filter ? rideCards.filter((c) => c.category === filter) : rideCards;
  const choose = (id: RideCategory) => setFilter((f) => (f === id ? null : id));

  // Carousel: arrows and arrow keys move one card; mouse drag with snap (touch and trackpad scroll natively).
  const step = () => {
    const el = track.current?.querySelector<HTMLElement>("[data-slug]");
    return el ? el.offsetWidth + 17.5 : 240;
  };
  const move = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * step(), behavior: reduce ? "auto" : "smooth" });
  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    setEdges({ start: t.scrollLeft < 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
    setIndex(Math.round(t.scrollLeft / step()));
  };
  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    // wait for cards that are leaving to be gone before measuring the ends
    const id = window.setTimeout(onScroll, 320);
    onScroll();
    return () => window.clearTimeout(id);
  }, [filter]);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      move(-1);
    }
  };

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
    t.scrollTo({ left: Math.round(t.scrollLeft / s) * s, behavior: reduce ? "auto" : "smooth" });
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
    <LazyMotion features={loadMax}>
      <section ref={section} id="rides" aria-labelledby="rides-title" className="relative isolate overflow-hidden pb-12 text-white sm:pb-16 lg:h-[804px] lg:pb-0" style={{ background: BG }}>
        {/* faint water lines, drifting slowly */}
        <svg aria-hidden className="wave-drift absolute top-[38%] left-0 -z-10 h-[260px] w-[calc(100%+40px)] opacity-[0.07]" preserveAspectRatio="none" viewBox="0 0 1440 260">
          {[0, 40, 80, 120, 160, 200].map((y) => (
            <path key={y} d={`M0 ${y + 30} q 60 -18 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0 t 120 0`} fill="none" stroke="#fff" strokeWidth="2" />
          ))}
        </svg>

        <m.div
          className="relative mx-auto max-w-[1440px] lg:h-full"
          initial={reduce ? false : "hidden"}
          animate={state}
        >
          <div className="grid lg:block">
            {/* Heading and arrows */}
            <div className="flex items-end justify-between gap-6 px-4 pt-12 sm:px-6 md:pt-10 lg:absolute lg:top-[127px] lg:left-[648px] lg:w-[736px] lg:items-center lg:p-0">
              <h2 id="rides-title" className="font-splash text-[40px] leading-[0.95] sm:text-[52px] lg:text-[60px] lg:leading-[59px] lg:tracking-[0.047em] lg:[-webkit-text-stroke:1.5px_currentColor]">
                <m.span className="block" variants={line} custom={0.1}>
                  RIDES THAT MAKE
                </m.span>
                <m.span className="block" variants={line} custom={0.2}>
                  YOU{" "}
                  <m.span
                    className="inline-block text-sun"
                    variants={{ hidden: { x: 0 }, show: { x: [0, -3, 3, -2, 0], transition: { duration: 0.4, delay: 0.75 } } }}
                  >
                    SCREAM
                  </m.span>
                </m.span>
              </h2>
              <div className="hidden shrink-0 gap-3 sm:flex lg:relative lg:-top-[3px]">
                {([-1, 1] as const).map((dir) => (
                  <m.button
                    key={dir}
                    type="button"
                    variants={pop}
                    custom={dir < 0 ? 0.35 : 0.42}
                    onClick={() => move(dir)}
                    disabled={dir < 0 ? edges.start : edges.end}
                    aria-controls="ride-track"
                    aria-label={dir < 0 ? "Previous ride" : "Next ride"}
                    className="lift grid size-12 place-items-center rounded-full bg-sun text-navy shadow-[0_6px_16px_rgb(0_0_0/0.35)] transition-opacity disabled:cursor-default disabled:opacity-40"
                  >
                    <Chevron dir={dir < 0 ? "left" : "right"} className="size-6" />
                  </m.button>
                ))}
              </div>
            </div>

            {/* Phones: the four ride types as chips */}
            <div role="group" aria-label="Filter rides by type" className="no-scrollbar mt-5 flex gap-2 overflow-x-auto px-4 md:hidden">
              {rideCategories.map((c) => {
                const on = filter === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(c.id)}
                    className={cn(
                      "min-h-11 shrink-0 rounded-full border-2 px-4 text-[15px] font-extrabold transition-[background-color,box-shadow,color] duration-200",
                      on ? "border-teal bg-teal text-navy" : "border-white/40 text-white",
                    )}
                    style={on ? { boxShadow: "0 0 0 4px rgba(92,204,204,.3), 0 0 18px rgba(92,204,204,.7)" } : undefined}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            {/* Lifebuoy: a cut-out of the frame at its frame size (615 x 609). It rolls in, then floats. */}
            <m.div
              className="order-first mx-auto mt-6 hidden w-full max-w-[520px] px-4 md:block lg:absolute lg:top-[134px] lg:left-0 lg:mt-0 lg:w-[615px] lg:max-w-none lg:px-0"
              variants={{
                hidden: { opacity: 0, x: -120, rotate: -25 },
                show: { opacity: 1, x: 0, rotate: 0, transition: { type: "spring", stiffness: 120, damping: 16 } },
              }}
            >
              <div className="buoy-float relative">
                <Image src={rideWheel.src} alt={rideWheel.alt} width={rideWheel.w} height={rideWheel.h} sizes="(min-width: 1024px) 615px, 520px" className="h-auto w-full" />
                <div role="group" aria-label="Filter rides by type">
                  {rideCategories.map((c) => {
                    const s = spots[c.id];
                    const [x0, y0, x1, y1] = s.hit;
                    const [cx, cy, d] = s.disc;
                    const on = filter === c.id;
                    return (
                      <div key={c.id}>
                        <button
                          type="button"
                          aria-pressed={on}
                          aria-label={`${c.label} rides${on ? ", showing. Press again to show all rides" : ""}`}
                          onClick={() => choose(c.id)}
                          className="peer absolute z-10 rounded-full"
                          style={{ left: pctX(x0), top: pctY(y0), width: pctX(x1 - x0), height: pctY(y1 - y0) }}
                        />
                        <span
                          aria-hidden
                          className="pointer-events-none absolute rounded-full opacity-0 transition-opacity duration-200 peer-hover:animate-[ring-pulse_1.2s_ease-in-out_infinite] peer-hover:opacity-60"
                          style={{ left: pctX(cx - d / 2), top: pctY(cy - d / 2), width: pctX(d), height: pctY(d), boxShadow: GLOW }}
                        />
                        <span aria-hidden className="pointer-events-none absolute" style={{ left: pctX(cx - d / 2), top: pctY(cy - d / 2), width: pctX(d), height: pctY(d) }}>
                          {on ? (
                            <m.span
                              layoutId="ride-ring"
                              className="absolute inset-0 rounded-full"
                              style={{ boxShadow: GLOW }}
                              transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            />
                          ) : null}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </m.div>

            {/* Carousel */}
            <div className="relative mt-6 lg:absolute lg:top-[254px] lg:right-[min(0px,calc((1440px-100vw)/2))] lg:left-[646px] lg:mt-0">
              <div
                id="ride-track"
                ref={track}
                role="region"
                aria-roledescription="carousel"
                aria-label="Rides. Use the left and right arrow keys to move."
                tabIndex={0}
                onKeyDown={onKey}
                onScroll={onScroll}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
                className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-[17px] overflow-x-auto scroll-px-4 px-4 py-3 select-none active:cursor-grabbing sm:scroll-px-6 sm:px-6 lg:gap-[17.5px] lg:scroll-px-0 lg:px-0 lg:pr-6"
              >
                <AnimatePresence mode="popLayout">
                  {shown.map((c, i) => (
                    <m.div
                      key={c.slug}
                      layout={reduce ? false : "position"}
                      data-slug={c.slug}
                      variants={card}
                      custom={i}
                      initial={reduce ? false : "hidden"}
                      animate={state}
                      exit="exit"
                      className="w-[78%] shrink-0 snap-start sm:w-[222px]"
                    >
                      <article
                        aria-labelledby={`ride-${c.slug}`}
                        className="group relative h-[415px] overflow-hidden rounded-[20px] bg-[#0e1117] shadow-[0_14px_30px_rgb(0_0_0/0.35)] transition-[translate,box-shadow] duration-300 ease-out hover:shadow-[0_26px_44px_rgb(0_0_0/0.5)] motion-safe:hover:-translate-y-2"
                      >
                        <div className="absolute inset-x-0 top-0 h-[294px] overflow-hidden">
                          <Photo pic={c.pic} sizes="(min-width: 640px) 222px, 78vw" className="transition-transform duration-[400ms] ease-out motion-safe:group-hover:scale-[1.06]" />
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
                              {[0, 1, 2, 3, 4].map((d) =>
                                d < c.dots ? (
                                  <m.span key={d} variants={dot} custom={0.75 + i * 0.08 + d * 0.06} initial={reduce ? false : "hidden"} animate={state} className="size-[11px] rounded-full bg-[#b8f23a]" />
                                ) : (
                                  <span key={d} className="size-[11px] rounded-full bg-white/20" />
                                ),
                              )}
                            </span>
                          </div>
                          <p className={cn("mt-[9px] min-h-[18px] text-[12px] leading-[18px] tracking-[-0.01em] text-white/85", c.line.length > 40 ? "" : "whitespace-nowrap")}>{c.line}</p>
                          <Link
                            href={`/rides/${c.slug}/`}
                            draggable={false}
                            className="mt-[9px] flex h-[38px] items-center justify-center gap-2 rounded-full bg-sun text-[15px] font-black text-navy uppercase transition-[filter] hover:brightness-105"
                          >
                            See ride <Arrow className="size-[18px] transition-transform duration-200 group-hover:translate-x-1" />
                            <span className="sr-only">: {c.title}</span>
                          </Link>
                        </div>
                      </article>
                    </m.div>
                  ))}
                </AnimatePresence>
              </div>
              <p className="mt-2 text-center text-[15px] font-bold text-white/80 sm:hidden" aria-live="polite">
                {Math.min(index + 1, shown.length)} / {shown.length}
              </p>
              <m.div
                className="mt-6 flex justify-center px-4 lg:mt-[19px] lg:w-[700px] lg:px-0"
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.95 } } }}
              >
                <Link
                  href="/rides/"
                  className="group lift inline-flex h-[58px] items-center gap-2 rounded-full bg-sun px-[30px] text-[22px] font-extrabold text-navy shadow-[0_8px_20px_rgb(0_0_0/0.3)]"
                >
                  Explore All Rides <Arrow className="size-[22px] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </m.div>
            </div>
          </div>
        </m.div>
      </section>
    </LazyMotion>
  );
}
