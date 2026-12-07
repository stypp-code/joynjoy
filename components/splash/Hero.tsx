import Link from "next/link";
import { heroPanels, heroPill, pickYourSplash } from "@/content/home";
import { cn } from "@/lib/cn";
import { Photo } from "./Photo";
import { SwipeDots } from "./SwipeDots";

// The three angled photo panels, as drawn at 1440px: two navy gaps lean back about 2.7%.
// From 1024px up, each photo sits where the frame puts it (measured at 1440px): its own size and
// offset inside the panel, never stretched. Below that it simply covers its panel.
const panels = [
  {
    // Phones: a soft strip down the left edge. From 768px: the frame's left panel.
    box: "left-0 z-[1] w-[17%] opacity-80 md:z-auto md:w-[35.1%] md:opacity-100",
    clip: "[clip-path:polygon(0_0,100%_0,62%_100%,0_100%)] md:[clip-path:polygon(0_0,100%_0,92.3%_100%,0_100%)]",
    photo: "lg:-top-[36px] lg:left-0 lg:w-[103.6%] lg:aspect-[1005/1791]",
    sizes: "(min-width: 1024px) 37vw, (min-width: 768px) 40vw, 17vw",
    anim: "hero-in-l",
  },
  {
    // Phones: the castle gate fills the screen.
    box: "left-0 w-full md:left-[33.2%] md:w-[32.4%]",
    clip: "md:[clip-path:polygon(8.3%_0,100%_0,91%_100%,0_100%)]",
    photo: "lg:top-[108px] lg:-left-[19.06%] lg:w-[131.3%] lg:aspect-[766/1254]",
    sizes: "(min-width: 1024px) 43vw, (min-width: 768px) 40vw, 100vw",
    anim: "hero-in-u",
  },
  {
    box: "right-0 z-[1] w-[17%] opacity-80 md:right-auto md:left-[63.5%] md:z-auto md:w-[36.5%] md:opacity-100",
    clip: "[clip-path:polygon(38%_0,100%_0,100%_100%,0_100%)] md:[clip-path:polygon(7.9%_0,100%_0,100%_100%,0_100%)]",
    photo: "lg:top-0 lg:-left-[20.15%] lg:w-[171.1%] lg:aspect-[960/691]",
    sizes: "(min-width: 1024px) 63vw, (min-width: 768px) 40vw, 17vw",
    anim: "hero-in-r",
  },
];

const wash =
  "linear-gradient(180deg,rgb(11 31 77 / 0.78) 0%,rgb(11 31 77 / 0.25) 22.2%,rgb(11 31 77 / 0.25) 45.7%,rgb(11 31 77 / 0.33) 49.4%,rgb(11 31 77 / 0.49) 54.3%,rgb(11 31 77 / 0.615) 59.3%,rgb(11 31 77 / 0.75) 64.2%,rgb(11 31 77 / 0.9) 69.1%,rgb(11 31 77 / 0.96) 74.1%,rgb(11 31 77 / 0.98) 79%,rgb(11 31 77 / 1) 86.4%)";

/** Frame 1 (s0-hero): three photo panels, headline and "Pick your splash". The nav bar is the shared SiteHeader. */
export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate flex min-h-[calc(100svh-68px-env(safe-area-inset-bottom))] flex-col overflow-hidden bg-navy text-white md:block md:min-h-0">
      {/* Photo panels */}
      <div className="absolute inset-0 -z-20">
        {panels.map((p, i) => (
          <div key={i} className={cn("absolute inset-y-0 overflow-hidden", p.box, p.clip)}>
            <div className={cn("absolute inset-0 lg:inset-auto", p.photo, p.anim)}>
              {/* The castle is the largest photo on phones, the slides panel on wider screens: preload both. */}
              <Photo pic={heroPanels[i]} sizes={p.sizes} preload={i <= 1} eager />
            </div>
          </div>
        ))}
      </div>
      {/* Navy wash over the photos, as measured from the frame (row by row at 1440 x 810) */}
      <div aria-hidden className="absolute inset-0 -z-10" style={{ backgroundImage: wash }} />

      {/* Room for the floating header (components/SiteHeader.tsx), which sits where the frame draws its nav bar */}
      <div aria-hidden className="h-[84px] lg:h-[89px]" />

      {/* Headline and pill */}
      <div className="relative z-10 px-4 pt-10 text-center sm:pt-16 lg:pt-[60px]">
        <h1
          id="hero-title"
          className="font-splash text-[46px] leading-[0.98] text-drop-navy sm:text-[68px] md:text-[80px] lg:text-[96px] lg:leading-[0.96]"
        >
          <span className="hero-pop inline-block" style={{ animationDelay: "0.1s" }}>SCREAM.</span>{" "}
          <span className="hero-pop inline-block" style={{ animationDelay: "0.2s" }}>SPLASH.</span>{" "}
          <br />
          <span className="hero-pop inline-block text-sun" style={{ animationDelay: "0.3s" }}>REPEAT!</span>
        </h1>
        <p style={{ animationDelay: "0.4s" }} className="hero-pop mx-auto mt-5 inline-flex min-h-10 max-w-full items-center rounded-full bg-[#1c3566]/75 px-4 py-1.5 text-[15px] font-semibold backdrop-blur-sm sm:text-[17px] lg:mt-[18px] lg:h-[40px] lg:px-[14px] lg:text-[19px]">
          <span className="sm:hidden">Honnavar · 10:30 AM – 5:30 PM</span>
          <span className="hidden sm:inline">{heroPill}</span>
        </p>
      </div>

      {/* Pick your splash */}
      <div className="relative z-10 mt-auto pt-10 pb-[64px] md:mt-16 md:pt-0 md:pb-[96px] lg:mt-[97px] lg:pb-[85px]">
        <p className="hero-pop relative z-10 mx-auto w-fit rounded-full bg-[#152651] px-4 py-[7px] text-[12px] font-black tracking-[0.28em] text-sun uppercase lg:mb-[7px]">
          Pick your splash
        </p>
        <ul id="pick-row" className="no-scrollbar mx-auto mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pt-1 pb-2 md:max-w-[1000px] md:grid md:grid-cols-5 md:gap-[20px] md:overflow-visible md:px-6 md:pt-0 lg:mt-0 lg:px-0 lg:pb-0">
          {pickYourSplash.map((c, i) => (
            <li key={c.title} className="hero-rise w-[150px] shrink-0 snap-start md:w-auto" style={{ animationDelay: `${0.25 + i * 0.05}s` }}>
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
        <SwipeDots target="pick-row" count={pickYourSplash.length} dark className="mt-3 md:hidden" />
      </div>

      {/* Teal wave, traced from the frame */}
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="hero-wave absolute inset-x-0 top-[740px] hidden h-[60px] w-full lg:block">
        <path d="M0 41.7 C60 40.7 120 34.0 180 33.7 C240 33.4 300 38.0 360 40 C420 42.0 480 46.2 540 46 C600 45.8 660 42.4 720 39 C780 35.6 840 28.7 900 25.5 C960 22.3 1020 20.1 1080 20 C1140 19.9 1200 21.9 1260 25 C1320 28.1 1380 35.4 1440 38.7" fill="none" stroke="#54bbbf" strokeWidth="17" />
      </svg>
      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="hero-wave absolute inset-x-0 bottom-[10px] h-[40px] w-full lg:hidden">
        <path d="M0 41.7 C60 40.7 120 34.0 180 33.7 C240 33.4 300 38.0 360 40 C420 42.0 480 46.2 540 46 C600 45.8 660 42.4 720 39 C780 35.6 840 28.7 900 25.5 C960 22.3 1020 20.1 1080 20 C1140 19.9 1200 21.9 1260 25 C1320 28.1 1380 35.4 1440 38.7" fill="none" stroke="#54bbbf" strokeWidth="17" />
      </svg>
    </section>
  );
}
