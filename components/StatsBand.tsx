"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { n: 6, label: "attractions open" },
  { n: 2, label: "coming soon" },
  { n: 10, label: "places nearby" },
  { n: 15, label: "guest services" },
];

function CountUp({ to, run }: { to: number; run: boolean }) {
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 900);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{n}</>;
}

/** Navy stats band with a yellow hard shadow. Counts up once; still numbers if motion is reduced. */
export function StatsBand() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="rounded-card border-2 border-navy bg-navy px-4 py-6 text-white shadow-hard-sun md:px-8 md:py-8">
      <dl className="grid grid-cols-2 gap-y-6 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center text-center">
            <dt className="order-2 text-[15px] font-extrabold md:text-[17px]">{s.label}</dt>
            <dd className="order-1 font-display text-[56px] leading-none text-sun md:text-[72px]">
              <CountUp to={s.n} run={run} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
