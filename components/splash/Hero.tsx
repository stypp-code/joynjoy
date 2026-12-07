import Link from "next/link";
import { heroNav, heroPanels, heroPill, pickYourSplash } from "@/content/home";
import { cn } from "@/lib/cn";
import { BrandLogo } from "./BrandLogo";
import { Photo } from "./Photo";

// The three angled photo panels, as drawn at 1440px: two navy gaps lean back about 2.7%.
// From 1024px up, each photo sits where the frame puts it (measured at 1440px): its own size and
// offset inside the panel, never stretched. Below that it simply covers its panel.
const panels = [
  {
    box: "left-0 w-[35.1%]",
    clip: "polygon(0 0,100% 0,92.3% 100%,0 100%)",
    photo: "lg:-top-[36px] lg:left-0 lg:w-[103.6%] lg:aspect-[1005/1791]",
    sizes: "(min-width: 1024px) 37vw, 40vw",
  },
  {
    box: "left-[33.2%] w-[32.4%]",
    clip: "polygon(8.3% 0,100% 0,91% 100%,0 100%)",
    photo: "lg:top-[108px] lg:-left-[19.06%] lg:w-[131.3%] lg:aspect-[766/1254]",
    sizes: "(min-width: 1024px) 43vw, 40vw",
  },
  {
    box: "left-[63.5%] w-[36.5%]",
    clip: "polygon(7.9% 0,100% 0,100% 100%,0 100%)",
    photo: "lg:top-0 lg:-left-[20.15%] lg:w-[171.1%] lg:aspect-[960/691]",
    sizes: "(min-width: 1024px) 63vw, 40vw",
  },
];

const wash =
  "linear-gradient(180deg,rgb(11 31 77 / 0.78) 0%,rgb(11 31 77 / 0.25) 22.2%,rgb(11 31 77 / 0.25) 45.7%,rgb(11 31 77 / 0.33) 49.4%,rgb(11 31 77 / 0.49) 54.3%,rgb(11 31 77 / 0.615) 59.3%,rgb(11 31 77 / 0.75) 64.2%,rgb(11 31 77 / 0.9) 69.1%,rgb(11 31 77 / 0.96) 74.1%,rgb(11 31 77 / 0.98) 79%,rgb(11 31 77 / 1) 86.4%)";

/** Frame 1 (s0-hero): nav bar, three photo panels, headline and "Pick your splash". */
export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy text-white">
      {/* Photo panels */}
      <div className="absolute inset-0 -z-20">
        {panels.map((p, i) => (
          <div key={i} className={cn("absolute inset-y-0 overflow-hidden", p.box)} style={{ clipPath: p.clip }}>
            <div className={cn("absolute inset-0 lg:inset-auto", p.photo)}>
              <Photo pic={heroPanels[i]} sizes={p.sizes} preload={i === 0} />
            </div>
          </div>
        ))}
      </div>
      {/* Navy wash over the photos, as measured from the frame (row by row at 1440 x 810) */}
      <div aria-hidden className="absolute inset-0 -z-10" style={{ backgroundImage: wash }} />

      {/* Nav bar */}
      <div className="relative z-20 px-3 pt-3 sm:px-6 lg:px-[45px] lg:pt-[26px]">
        <nav
          aria-label="Main"
          className="relative mx-auto flex max-w-[1350px] flex-wrap items-center gap-x-4 gap-y-1 rounded-[28px] border border-white/30 bg-white/15 py-2 pr-2 pl-[84px] backdrop-blur-md sm:pl-[104px] lg:h-[63px] lg:flex-nowrap lg:rounded-full lg:py-0 lg:pr-[7px] lg:pl-[150px]"
        >
          <BrandLogo preload className="absolute top-1 left-3 h-[68px] w-[64px] sm:left-5 sm:h-[84px] sm:w-[80px] lg:top-[10px] lg:left-[30px] lg:h-[104px] lg:w-[98px]" />
          <ul className="no-scrollbar order-3 -mx-2 flex w-[calc(100%+8px)] gap-1 overflow-x-auto px-2 lg:order-none lg:mr-auto lg:ml-[224px] lg:w-auto lg:gap-[2px] lg:overflow-visible lg:px-0">
            {heroNav.map((l) => (
              <li key={l.href} className="shrink-0">
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-[13px] font-extrabold tracking-[0.1em] whitespace-nowrap uppercase transition-colors hover:text-sun lg:px-[14px] lg:text-[13.5px]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="ml-auto flex items-center gap-1 lg:ml-0 lg:gap-[7px]">
            <Link
              href="/account/"
              className="inline-flex min-h-11 items-center rounded-full px-3 text-[13px] font-extrabold tracking-[0.1em] uppercase transition-colors hover:text-sun lg:text-[13.5px]"
            >
              Login
            </Link>
            <Link
              href="/book/"
              className="lift inline-flex h-11 items-center rounded-full bg-sun px-4 text-[13px] font-black tracking-[0.08em] text-navy uppercase lg:h-[44px] lg:px-[25px] lg:text-[14px]"
            >
              Book tickets
            </Link>
          </div>
        </nav>
      </div>

      {/* Headline and pill */}
      <div className="relative z-10 px-4 pt-14 text-center sm:pt-16 lg:pt-[60px]">
        <h1
          id="hero-title"
          className="font-splash text-[46px] leading-[0.98] text-drop-navy sm:text-[68px] md:text-[80px] lg:text-[96px] lg:leading-[0.96]"
        >
          SCREAM. SPLASH.
          <br />
          <span className="text-sun">REPEAT!</span>
        </h1>
        <p className="mx-auto mt-5 inline-flex min-h-10 max-w-full items-center rounded-full bg-[#1c3566]/75 px-4 py-1.5 text-[15px] font-semibold backdrop-blur-sm sm:text-[17px] lg:mt-[18px] lg:h-[40px] lg:px-[14px] lg:text-[19px]">
          {heroPill}
        </p>
      </div>

      {/* Pick your splash */}
      <div className="relative z-10 mt-12 pb-[96px] md:mt-16 lg:mt-[97px] lg:pb-[85px]">
        <p className="relative z-10 mx-auto w-fit rounded-full bg-[#152651] px-4 py-[7px] text-[12px] font-black tracking-[0.28em] text-sun uppercase lg:mb-[7px]">
          Pick your splash
        </p>
        <ul className="no-scrollbar mx-auto mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pt-1 pb-2 md:max-w-[1000px] md:grid md:grid-cols-5 md:gap-[20px] md:overflow-visible md:px-6 md:pt-0 lg:mt-0 lg:px-0 lg:pb-0">
          {pickYourSplash.map((c) => (
            <li key={c.title} className="w-[150px] shrink-0 snap-start md:w-auto">
              <Link
                href={c.href}
                className="lift relative block aspect-[184/198] overflow-hidden rounded-[20px] border-[3px] border-white bg-navy shadow-[0_10px_24px_rgb(0_0_0/0.3)]"
              >
                <Photo pic={c.pic} sizes="(min-width: 768px) 180px, 150px" />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-[55%] bg-[linear-gradient(180deg,transparent,rgb(11_31_77/0.92))]" />
                <span className="absolute inset-x-0 bottom-[12px] px-2 text-center font-splash text-[18px] leading-[1.05] text-white uppercase drop-shadow-[0_2px_2px_rgb(0_0_0/0.4)] md:text-[16px] lg:bottom-[11px] lg:px-0 lg:text-[19.5px] lg:leading-none lg:whitespace-nowrap">
                  {c.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Teal wave, traced from the frame */}
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 top-[740px] hidden h-[60px] w-full lg:block">
        <path d="M0 41.7 C60 40.7 120 34.0 180 33.7 C240 33.4 300 38.0 360 40 C420 42.0 480 46.2 540 46 C600 45.8 660 42.4 720 39 C780 35.6 840 28.7 900 25.5 C960 22.3 1020 20.1 1080 20 C1140 19.9 1200 21.9 1260 25 C1320 28.1 1380 35.4 1440 38.7" fill="none" stroke="#54bbbf" strokeWidth="17" />
      </svg>
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[10px] h-[40px] w-full lg:hidden">
        <path d="M0 41.7 C60 40.7 120 34.0 180 33.7 C240 33.4 300 38.0 360 40 C420 42.0 480 46.2 540 46 C600 45.8 660 42.4 720 39 C780 35.6 840 28.7 900 25.5 C960 22.3 1020 20.1 1080 20 C1140 19.9 1200 21.9 1260 25 C1320 28.1 1380 35.4 1440 38.7" fill="none" stroke="#54bbbf" strokeWidth="17" />
      </svg>
    </section>
  );
}
