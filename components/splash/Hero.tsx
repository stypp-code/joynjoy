import Link from "next/link";
import { heroNav, heroPanels, heroPill, pickYourSplash } from "@/content/home";
import { cn } from "@/lib/cn";
import { BrandLogo } from "./BrandLogo";
import { Parallax } from "./Parallax";
import { Photo } from "./Photo";

// The three angled photo panels, as drawn at 1440px: two navy gaps lean back about 2.7%.
// Each panel box is sized to its own slice so its photo is centred in the slice.
const panels = [
  { box: "left-0 w-[35.1%]", clip: "polygon(0 0,100% 0,92.3% 100%,0 100%)", anim: "anim-panel-left" },
  { box: "left-[33.2%] w-[32.4%]", clip: "polygon(8.3% 0,100% 0,91% 100%,0 100%)", anim: "anim-panel-mid" },
  { box: "left-[63.5%] w-[36.5%]", clip: "polygon(7.9% 0,100% 0,100% 100%,0 100%)", anim: "anim-panel-right" },
];

const words = [
  { text: "SCREAM.", tone: "text-white", delay: "0.25s" },
  { text: "SPLASH.", tone: "text-white", delay: "0.4s" },
  { text: "REPEAT!", tone: "text-sun", delay: "0.6s", br: true },
];

/** Section 1: hero with the frosted nav, three photo panels and "Pick your splash". */
export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy text-white">
      {/* Photo panels, parallax 0.3x */}
      <Parallax className="absolute inset-0 -z-20" speed={0.3} range={810}>
        {panels.map((p, i) => (
          <div key={i} className={cn("absolute inset-y-0 overflow-hidden", p.box, p.anim)} style={{ clipPath: p.clip }}>
            <div className="anim-kenburns absolute inset-0">
              <Photo
                photo={heroPanels[i].photo}
                alt={heroPanels[i].alt}
                sizes="(min-width: 768px) 37vw, 40vw"
                preload={i === 0}
              />
            </div>
          </div>
        ))}
      </Parallax>
      {/* Navy gradient overlay */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(16_42_100/0.42)_0%,rgb(14_38_92/0.34)_30%,rgb(11_31_77/0.62)_52%,rgb(11_31_77/0.93)_70%,#0b1f4d_84%)]"
      />

      {/* Frosted nav */}
      <div className="relative z-20 px-3 pt-3 sm:px-6 lg:px-[45px] lg:pt-[26px]">
        <nav
          aria-label="Hero"
          className="relative mx-auto flex max-w-[1350px] flex-wrap items-center gap-x-4 gap-y-1 rounded-[28px] border border-white/30 bg-white/15 py-2 pr-2 pl-[84px] backdrop-blur-md sm:pl-[104px] lg:h-[63px] lg:flex-nowrap lg:rounded-full lg:py-0 lg:pr-[10px] lg:pl-[150px]"
        >
          <BrandLogo preload className="absolute top-1 left-3 h-[68px] w-[64px] sm:left-5 sm:h-[84px] sm:w-[80px] lg:top-[10px] lg:left-[30px] lg:h-[104px] lg:w-[98px]" />
          <ul className="no-scrollbar order-3 -mx-2 flex w-[calc(100%+8px)] gap-1 overflow-x-auto px-2 lg:order-none lg:mr-auto lg:ml-[224px] lg:w-auto lg:gap-[2px] lg:overflow-visible lg:px-0">
            {heroNav.map((l) => (
              <li key={l.href} className="shrink-0">
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-[13px] font-extrabold tracking-[0.1em] whitespace-nowrap uppercase transition hover:text-sun lg:px-[14px] lg:text-[14px]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="ml-auto flex items-center gap-1 lg:ml-0 lg:gap-[10px]">
            <Link
              href="/account/"
              className="inline-flex min-h-11 items-center rounded-full px-3 text-[13px] font-extrabold tracking-[0.1em] uppercase transition hover:text-sun lg:text-[14px]"
            >
              Login
            </Link>
            <Link
              href="/book/"
              className="inline-flex h-11 items-center rounded-full bg-sun px-4 text-[13px] font-black tracking-[0.08em] text-navy uppercase transition hover:-translate-y-0.5 lg:h-[44px] lg:px-[25px] lg:text-[14px]"
            >
              Book tickets
            </Link>
          </div>
        </nav>
      </div>

      {/* Headline and pill */}
      <div className="relative z-10 px-4 pt-14 text-center sm:pt-16 lg:pt-[63px]">
        <h1
          id="hero-title"
          className="font-splash text-[46px] leading-[0.98] text-drop-navy sm:text-[68px] md:text-[80px] lg:text-[96px] lg:leading-[0.96]"
        >
          {words.map((w) => (
            <span key={w.text}>
              {w.br ? <br /> : null}
              <span className={cn("anim-pop inline-block", w.tone)} style={{ animationDelay: w.delay }}>
                {w.text}
              </span>{" "}
            </span>
          ))}
        </h1>
        <p
          className="anim-fade-up mx-auto mt-5 inline-flex min-h-10 max-w-full items-center rounded-full bg-[#1c3566]/75 px-4 py-1.5 text-[15px] font-semibold backdrop-blur-sm sm:text-[17px] lg:mt-[24px] lg:h-[40px] lg:px-[14px] lg:text-[19px]"
          style={{ animationDelay: "0.8s" }}
        >
          {heroPill}
        </p>
      </div>

      {/* Pick your splash */}
      <div className="relative z-10 mt-12 pb-[96px] md:mt-16 lg:mt-[95px] lg:pb-[92px]">
        <p className="relative z-10 mx-auto w-fit rounded-full bg-[#152651] px-4 py-[7px] text-[12px] font-black tracking-[0.28em] text-sun uppercase lg:-mb-[7px]">
          Pick your splash
        </p>
        <ul className="no-scrollbar mx-auto mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 md:max-w-[1000px] md:grid md:grid-cols-5 md:gap-[20px] md:overflow-visible md:px-6 lg:mt-0 lg:px-0 lg:pb-0">
          {pickYourSplash.map((c, i) => (
            <li
              key={c.title}
              className="anim-fade-up w-[150px] shrink-0 snap-start md:w-auto"
              style={{ animationDelay: `${0.95 + i * 0.08}s` }}
            >
              <Link
                href={c.href}
                className="group relative block aspect-[184/198] overflow-hidden rounded-[20px] border-[3px] border-white bg-navy shadow-[0_10px_24px_rgb(0_0_0/0.3)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-visible:-translate-y-2"
              >
                <Photo photo={c.photo} alt="" decorative sizes="(min-width: 768px) 190px, 150px" className="transition-transform duration-500 group-hover:scale-105" />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(180deg,transparent,rgb(11_31_77/0.92))]" />
                <span className="absolute inset-x-1 bottom-[12px] text-center font-splash text-[19px] leading-none tracking-[0.01em] text-white uppercase drop-shadow-[0_2px_2px_rgb(0_0_0/0.4)] md:text-[17px] lg:text-[22px]">
                  {c.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Looping wave */}
      <div aria-hidden className="absolute inset-x-0 bottom-[17px] h-[40px] overflow-hidden">
        <svg viewBox="0 0 2880 40" preserveAspectRatio="none" className="anim-wave absolute top-0 left-0 h-full w-[200%]">
          <path
            d="M0 22 C 360 4, 720 4, 1080 18 S 1440 34, 1440 22 C 1800 4, 2160 4, 2520 18 S 2880 34, 2880 22"
            fill="none"
            stroke="#5ccccc"
            strokeWidth="20"
          />
        </svg>
      </div>
    </section>
  );
}
