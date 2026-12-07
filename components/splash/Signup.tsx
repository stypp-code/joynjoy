"use client";

import { useId, useState } from "react";
import { m } from "motion/react";
import { EASE, MotionRoot } from "./Motion";
import { DriftY } from "./Parallax";
import { Photo } from "./Photo";

/** The teal "Don't miss a splash!" card that sits across the top of the footer. */
export function Signup() {
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState(false);
  const id = useId();

  return (
    <MotionRoot>
      <m.section
        aria-labelledby={`${id}-h`}
        className="relative mx-auto grid max-w-[1140px] overflow-hidden rounded-[28px] bg-teal shadow-[0_24px_60px_rgb(11_31_77/0.18)] md:min-h-[299px] md:grid-cols-[1fr_429px]"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="relative z-10 px-6 py-8 md:py-0 md:pt-[46px] md:pl-[51px]">
          <h2 id={`${id}-h`} className="font-splash text-[38px] leading-none text-navy uppercase sm:text-[52px] md:text-[56px] lg:text-[64px] lg:whitespace-nowrap">
            Don&apos;t miss a splash!
          </h2>
          <p className="mt-[18px] text-[18px] font-semibold text-navy md:text-[20px]">Be the first to know about news, offers and special events.</p>
          {sent ? (
            <p role="status" className="mt-[26px] max-w-[600px] rounded-[20px] bg-white px-6 py-4 text-[17px] font-bold text-navy">
              Preview only: nothing was sent. Sign-up opens when the site goes live.
            </p>
          ) : (
            <form
              noValidate
              className="mt-[26px] max-w-[600px]"
              onSubmit={(e) => {
                e.preventDefault();
                const email = String(new FormData(e.currentTarget).get("email") ?? "");
                if (!/^\S+@\S+\.\S+$/.test(email)) setError("Enter an email address, like name@example.com.");
                else setSent(true);
              }}
            >
              <div className="flex h-[58px] rounded-full bg-white md:h-[66px]">
                <label htmlFor={`${id}-email`} className="sr-only">
                  Email address
                </label>
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Your email address"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${id}-err` : undefined}
                  onChange={() => error && setError(undefined)}
                  className="min-w-0 flex-1 rounded-l-full bg-transparent pl-6 text-[18px] text-navy placeholder:text-[#6b7590] focus:outline-none md:pl-[28px] md:text-[20px]"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-sun px-5 text-[16px] font-black text-navy uppercase transition hover:brightness-105 md:w-[167px] md:text-[19px]"
                >
                  Subscribe
                </button>
              </div>
              {error ? (
                <p id={`${id}-err`} role="alert" className="mt-2 pl-4 text-[15px] font-bold text-navy">
                  {error}
                </p>
              ) : null}
            </form>
          )}
        </div>
        <div className="relative h-[220px] md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[429px]">
          <DriftY className="absolute -inset-y-[40px] inset-x-0" shift={24}>
            <Photo photo={{ path: "photos/hero-tube-slide.png", label: "photos/hero-tube-slide.png" }} alt="Friends on a tube coming out of a slide" sizes="(min-width: 768px) 430px, 100vw" />
          </DriftY>
          <span aria-hidden className="absolute inset-y-0 left-0 hidden w-[110px] bg-[linear-gradient(90deg,#5ccccc,rgb(92_204_204/0))] md:block" />
        </div>
      </m.section>
    </MotionRoot>
  );
}
