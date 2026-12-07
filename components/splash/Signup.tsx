"use client";

import { useId, useState } from "react";
import { signupPic } from "@/content/home";
import { whatsappLink } from "@/lib/whatsapp";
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
      <div className="relative z-10 px-5 py-6 md:px-[51px] md:py-[44px] lg:py-0 lg:pt-[50px] lg:pr-6">
        <h2 id={`${id}-h`} className="font-splash text-[38px] leading-none text-navy uppercase sm:text-[52px] md:text-[56px] lg:text-[62px] lg:whitespace-nowrap">
          Don&apos;t miss a splash!
        </h2>
        <p className="mt-[10px] text-[17px] font-semibold text-navy md:mt-[14px] md:text-[20.45px]">Be the first to know about news, offers and special events.</p>
        {sent ? (
          <p role="status" className="mt-[26px] max-w-[600px] rounded-[20px] bg-white px-6 py-4 text-[17px] font-bold text-navy">
            WhatsApp is opening with your request. Send the message and our team will add you to the list.
          </p>
        ) : (
          <form
            noValidate
            className="mt-5 max-w-[600px] md:mt-[26px]"
            onSubmit={(e) => {
              e.preventDefault();
              const email = String(new FormData(e.currentTarget).get("email") ?? "");
              if (!/^\S+@\S+\.\S+$/.test(email)) setError("Enter an email address, like name@example.com.");
              else {
                window.open(whatsappLink("Newsletter sign-up", { Email: email }), "_blank", "noopener");
                setSent(true);
              }
            }}
          >
            <div className="flex flex-col gap-3 md:h-[66px] md:flex-row md:gap-0 md:rounded-full md:bg-white">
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
                className="h-[52px] min-w-0 flex-none rounded-full bg-white md:flex-1 pl-6 text-[18px] md:h-auto md:rounded-r-none md:rounded-l-full md:bg-transparent text-navy placeholder:text-[#8890a8] focus:outline-none md:pl-[28px] md:text-[18.3px]"
              />
              <button
                type="submit"
                className="h-[52px] shrink-0 rounded-full bg-sun px-5 text-[16px] font-black text-navy uppercase lift md:h-auto md:w-[167px] md:text-[17px]"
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
      <div className="relative order-first h-[130px] md:order-none md:h-[300px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[429px]">
        <Photo pic={signupPic} sizes="(min-width: 1024px) 430px, 100vw" />
        <span aria-hidden className="absolute inset-y-0 left-0 hidden w-[110px] bg-[linear-gradient(90deg,#5ccccc,rgb(92_204_204/0))] lg:block" />
      </div>
    </section>
  );
}
