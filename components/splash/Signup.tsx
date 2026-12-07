"use client";

import { useId, useState } from "react";
import { signupPic } from "@/content/home";
import { Photo } from "./Photo";

/** The teal "Don't miss a splash!" card that sits across the top of the footer. */
export function Signup() {
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState(false);
  const id = useId();

  return (
    <section
      aria-labelledby={`${id}-h`}
      className="relative mx-auto grid max-w-[1140px] overflow-hidden rounded-[28px] bg-teal shadow-[0_24px_60px_rgb(11_31_77/0.18)] lg:min-h-[299px] lg:grid-cols-[1fr_429px]"
    >
      <div className="relative z-10 px-6 py-8 md:px-[51px] md:py-[44px] lg:py-0 lg:pt-[50px] lg:pr-6">
        <h2 id={`${id}-h`} className="font-splash text-[38px] leading-none text-navy uppercase sm:text-[52px] md:text-[56px] lg:text-[62px] lg:whitespace-nowrap">
          Don&apos;t miss a splash!
        </h2>
        <p className="mt-[14px] text-[18px] font-semibold text-navy md:text-[20.45px]">Be the first to know about news, offers and special events.</p>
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
                className="min-w-0 flex-1 rounded-l-full bg-transparent pl-6 text-[18px] text-navy placeholder:text-[#8890a8] focus:outline-none md:pl-[28px] md:text-[18.3px]"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-sun px-5 text-[16px] font-black text-navy uppercase lift md:w-[167px] md:text-[17px]"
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
      <div className="relative h-[220px] md:h-[300px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[429px]">
        <Photo pic={signupPic} sizes="(min-width: 1024px) 430px, 100vw" />
        <span aria-hidden className="absolute inset-y-0 left-0 hidden w-[110px] bg-[linear-gradient(90deg,#5ccccc,rgb(92_204_204/0))] lg:block" />
      </div>
    </section>
  );
}
