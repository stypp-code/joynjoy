"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { rideCards, rideCategories, type RideCategory } from "@/content/home";
import { Photo } from "./Photo";
import { Arrow, Chevron } from "./icons";
import styles from "./ParkSections.module.css";

export function Rides() {
  const [filter, setFilter] = useState<RideCategory | null>(null);
  const shown = filter ? rideCards.filter((ride) => ride.category === filter) : rideCards;
  const track = useRef<HTMLUListElement>(null);
  const [view, setView] = useState({ start: true, end: false, first: 1, last: 1 });
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const ignoreClick = useRef(false);

  const measure = useCallback(() => {
    const list = track.current;
    if (!list) return;
    const { left, right } = list.getBoundingClientRect();
    const cards = Array.from(list.children);
    const visible = cards.map((card) => {
      const rect = card.getBoundingClientRect();
      return rect.left >= left - 2 && rect.right <= right + 2;
    });
    const first = visible.indexOf(true) + 1;
    setView((previous) => ({
      start: list.scrollLeft <= 2,
      end: list.scrollLeft >= list.scrollWidth - list.clientWidth - 2,
      first: first || previous.first,
      last: first ? visible.lastIndexOf(true) + 1 : previous.last,
    }));
  }, []);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    list.scrollTo({ left: 0, behavior: "instant" });
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [filter, measure]);

  function move(direction: 1 | -1) {
    const list = track.current;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    const stops = Array.from(list.children, (card) => Math.min((card as HTMLElement).offsetLeft, max));
    const next = direction > 0
      ? stops.find((left) => left > list.scrollLeft + 2)
      : stops.reverse().find((left) => left < list.scrollLeft - 2);
    if (next !== undefined) list.scrollTo({ left: next });
  }

  function onPointerDown(event: PointerEvent<HTMLUListElement>) {
    ignoreClick.current = false;
    if (event.pointerType === "mouse" && event.button === 0) {
      drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
    }
  }

  function onPointerMove(event: PointerEvent<HTMLUListElement>) {
    const state = drag.current;
    if (!state) return;
    const delta = event.clientX - state.x;
    if (!state.moved && Math.abs(delta) > 6) {
      state.moved = true;
      event.currentTarget.dataset.dragging = "true";
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (state.moved) event.currentTarget.scrollLeft = state.left - delta;
  }

  function finishDrag(event: PointerEvent<HTMLUListElement>) {
    if (drag.current?.moved) {
      ignoreClick.current = true;
      delete event.currentTarget.dataset.dragging;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    }
    drag.current = null;
  }

  return (
    <section id="rides" className={styles.rides} aria-labelledby="rides-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="rides-title" className={styles.title}>Rides &amp; attractions</h2>
          <Link href="/rides/" className={styles.textLink}>Explore all rides <Arrow /></Link>
        </div>
        <div className={styles.filterRow}>
          <div role="group" aria-label="Filter attractions" className={styles.filters}>
            <button type="button" aria-controls="ride-track" aria-pressed={filter === null} onClick={() => setFilter(null)}>All rides</button>
            {rideCategories.map(({ id, label }) => (
              <button key={id} type="button" aria-controls="ride-track" aria-pressed={filter === id}
                onClick={() => setFilter((active) => active === id ? null : id)}>{label}</button>
            ))}
          </div>
          <div data-park-motion="float" className={styles.rideArt} aria-hidden="true">
            <Image src="/assets/water-effects/blue-splash-swoosh.webp" alt="" width={140} height={58} />
            <Image src="/assets/pool-accessories/lifebuoy.webp" alt="" width={140} height={140} />
          </div>
        </div>
        <ul id="ride-track" ref={track} className={styles.track} tabIndex={0}
          aria-label="Attractions. Use the left and right arrow keys to browse."
          onScroll={measure} onPointerDown={onPointerDown} onPointerMove={onPointerMove}
          onPointerUp={finishDrag} onPointerCancel={finishDrag}
          onPointerLeave={() => { if (!drag.current?.moved) drag.current = null; }}
          onDragStart={(event) => event.preventDefault()}
          onClickCapture={(event) => {
            if (ignoreClick.current && event.detail > 0) {
              ignoreClick.current = false;
              event.preventDefault();
              event.stopPropagation();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              event.currentTarget.focus({ preventScroll: true });
              move(event.key === "ArrowRight" ? 1 : -1);
            }
          }}>
          {shown.map((ride) => (
            <li key={ride.slug} className={styles.rideCard}>
              <Link href={`/rides/${ride.slug}/`} draggable={false} className={styles.rideLink}>
                <div className={styles.ridePhoto}>
                  <Photo pic={ride.pic} sizes="(min-width: 1472px) 440px, (min-width: 960px) 31vw, (min-width: 640px) 46vw, 84vw" />
                </div>
                <div className={styles.rideBody}>
                  <span className={styles.tag}>{ride.tag}</span>
                  <h3>{ride.title} <Arrow /></h3>
                  <p>{ride.line}</p>
                  {ride.dots === undefined ? <span className={styles.intensity}>Height and age: ask our team</span> : <span className={styles.intensity}>Thrill level
                    <span aria-hidden="true" className={styles.dots}>
                      {[1, 2, 3, 4, 5].map((n) => <i key={n} data-filled={n <= ride.dots!} />)}
                    </span>
                    <span className="sr-only">{ride.dots} of 5</span>
                  </span>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.controls}>
          <p aria-live="polite" aria-atomic="true">
            {shown.length === 1 ? "1 attraction" : `${Math.min(view.first, shown.length)}${view.last > view.first ? "–" + Math.min(view.last, shown.length) : ""} of ${shown.length} attractions`}
          </p>
          <button type="button" aria-controls="ride-track" aria-label="Previous attraction" disabled={view.start} onClick={() => move(-1)}><Chevron dir="left" /></button>
          <button type="button" aria-controls="ride-track" aria-label="Next attraction" disabled={view.end} onClick={() => move(1)}><Chevron /></button>
        </div>
      </div>
    </section>
  );
}
