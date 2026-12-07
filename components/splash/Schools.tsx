"use client";

import Link from "next/link";
import { m } from "motion/react";
import { schoolPhotos, schoolRows } from "@/content/home";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { EASE, Reveal } from "./Motion";
import { Photo } from "./Photo";
import { Arrow, ClimbIcon, ClipboardIcon, LifebuoyIcon, PlateIcon, ShieldIcon } from "./icons";

const rowIcon = { shield: ShieldIcon, clipboard: ClipboardIcon, plate: PlateIcon, lifebuoy: LifebuoyIcon, climb: ClimbIcon };

function Framed({
  photo,
  caption,
  className,
  rotate,
  from,
  delay,
  sizes,
}: {
  photo: (typeof schoolPhotos)[keyof typeof schoolPhotos]["photo"];
  caption: string;
  className: string;
  rotate: number;
  from: { x: number; y: number };
  delay: number;
  sizes: string;
}) {
  return (
    <m.figure
      className={cn("absolute overflow-hidden rounded-[22px] border-[7px] border-white bg-white shadow-[0_18px_40px_rgb(0_0_0/0.35)]", className)}
      initial={{ opacity: 0, x: from.x, y: from.y, rotate: rotate * 3 }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotate }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      <div className="relative size-full overflow-hidden rounded-[15px]">
        <Photo photo={photo} alt={caption} sizes={sizes} />
      </div>
      <figcaption className="absolute bottom-[14px] left-[14px] rounded-full bg-[#1a3362]/90 px-[12px] py-[3px] text-[14px] font-bold text-white sm:text-[15px]">
        {caption}
      </figcaption>
    </m.figure>
  );
}

/** Section 6: school and group trips. */
export function Schools() {
  return (
    <section id="schools" aria-labelledby="schools-title" className="relative isolate overflow-hidden bg-navy py-16 text-white lg:h-[810px] lg:py-0">
      {/* soft wave line along the bottom */}
      <svg aria-hidden className="absolute inset-x-0 bottom-[86px] -z-10 h-[150px] w-full" viewBox="0 0 1440 150" preserveAspectRatio="none" fill="none">
        <path d="M0 103c160-18 300-14 430-2s260 50 420 30 300-80 590-70" stroke="#5ccccc" strokeOpacity="0.28" strokeWidth="2" />
      </svg>

      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 sm:px-6 lg:grid-cols-[756px_1fr] lg:gap-0 lg:px-0">
        {/* Collage */}
        <div className="relative mx-auto aspect-[640/640] w-full max-w-[560px] [container-type:inline-size] lg:mx-0 lg:mt-[96px] lg:aspect-auto lg:h-[640px] lg:max-w-none">
          <Framed
            photo={schoolPhotos.kids.photo}
            caption={schoolPhotos.kids.caption}
            className="top-0 left-0 h-[62%] w-[87%] lg:top-0 lg:left-[81px] lg:h-[399px] lg:w-[559px]"
            rotate={0}
            from={{ x: -60, y: -30 }}
            delay={0}
            sizes="(min-width: 1024px) 560px, 87vw"
          />
          <Framed
            photo={schoolPhotos.dorm.photo}
            caption={schoolPhotos.dorm.caption}
            className="top-[61%] left-[4%] h-[37%] w-[48%] lg:top-[390px] lg:left-[127px] lg:h-[235px] lg:w-[306px]"
            rotate={-2}
            from={{ x: -60, y: 60 }}
            delay={0.15}
            sizes="(min-width: 1024px) 310px, 48vw"
          />
          <Framed
            photo={schoolPhotos.wave.photo}
            caption={schoolPhotos.wave.caption}
            className="top-[47%] left-[42%] h-[40%] w-[52%] lg:top-[305px] lg:left-[380px] lg:h-[259px] lg:w-[330px]"
            rotate={2}
            from={{ x: 60, y: 60 }}
            delay={0.3}
            sizes="(min-width: 1024px) 330px, 52vw"
          />
          {/* Sticker */}
          <m.p
            className="absolute top-[36%] right-0 grid size-[28cqw] place-items-center rounded-full bg-[#ef5f47] text-center font-splash text-[4.4cqw] leading-[1.05] text-white shadow-[0_10px_24px_rgb(0_0_0/0.3)] lg:top-[248px] lg:right-auto lg:left-[600px] lg:size-[151px] lg:text-[24px]"
            initial={{ opacity: 0, scale: 0.3, rotate: -200 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.5 }}
          >
            <span className="px-[12%]">400-bed dorm for overnight trips</span>
          </m.p>
        </div>

        {/* Copy */}
        <div className="lg:pt-[96px] lg:pr-[56px] lg:pl-[35px]">
          <Reveal as="p" className="text-[15px] font-black tracking-[0.28em] text-teal uppercase">
            School &amp; group trips
          </Reveal>
          <Reveal delay={0.08}>
            <h2 id="schools-title" className="mt-4 font-splash text-[44px] leading-[0.98] uppercase sm:text-[56px] lg:mt-[20px] lg:text-[64px] lg:leading-[0.92]">
              Why schools love <span className="block text-sun">Joy n Joyy</span>
            </h2>
          </Reveal>

          <ul className="mt-10 grid gap-x-[20px] gap-y-[26px] sm:grid-cols-2 lg:mt-[18px] lg:w-[606px] lg:gap-y-[16px]">
            {schoolRows.map((r, i) => {
              const Icon = rowIcon[r.icon];
              return (
                <m.li
                  key={r.title}
                  className="flex items-start gap-[14px]"
                  initial={{ opacity: 0, x: 48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
                >
                  <span className="grid size-[56px] shrink-0 place-items-center rounded-[14px] bg-teal">
                    <Icon className="size-[30px]" />
                  </span>
                  <span>
                    <span className="block text-[20px] leading-[1.15] font-extrabold">{r.title}</span>
                    <span className="mt-[6px] block text-[16px] leading-[1.35] text-[#a9b6d3]">{r.line}</span>
                  </span>
                </m.li>
              );
            })}
          </ul>

          <Reveal className="mt-10 flex flex-wrap gap-[14px] lg:mt-[30px]" delay={0.1}>
            <Link
              href="/packages/#schools"
              className="inline-flex h-[57px] items-center gap-2 rounded-full bg-sun px-[30px] text-[17px] font-black tracking-[0.06em] text-navy uppercase transition hover:-translate-y-1"
            >
              Get a school quote <Arrow className="size-[18px]" />
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex h-[57px] items-center rounded-full border-2 border-white/80 px-[30px] text-[17px] font-extrabold transition hover:bg-white hover:text-navy"
            >
              Call {site.phone}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
