import Image from "next/image";
import Link from "next/link";
import { eatShopCards, foodRows, type Pic } from "@/content/home";
import { DrawPath, Item, Stage } from "./Motion";
import { SwipeDots } from "./SwipeDots";
import { Photo } from "./Photo";

// Vertical crop of each tile, measured against s3-food.png (all tiles are cover-fitted 180px squares).
const tilePos: (string | undefined)[][] = [
  ["50% 73%", "50% 48%", "50% 73%", "50% 45%", undefined, undefined],
  [undefined, "50% 57%", "50% 64%", "50% 61%", undefined, undefined],
];

function Tile({ pic, pos }: { pic: Pic; pos?: string }) {
  return (
    <span className="relative block size-[110px] shrink-0 rounded-[18px] bg-white p-[4px] shadow-[0_10px_26px_rgb(11_31_77/0.10)] sm:size-[190px] sm:rounded-[22px] sm:p-[5px]">
      <span className="relative block size-full overflow-hidden rounded-[14px] sm:rounded-[18px]">
        <Image src={pic.src} alt="" fill sizes="(min-width: 640px) 180px, 102px" className="object-cover" style={pos ? { objectPosition: pos } : undefined} />
      </span>
    </span>
  );
}

/** Frame 4 (s3-food): "Coastal cravings" with two rows of dish photos, gliding in opposite directions. */
export function CoastalCravings() {
  return (
    <Stage as="section" aria-labelledby="food-title" className="relative overflow-hidden bg-white py-12 sm:py-16 lg:h-[810px] lg:py-0">
      <svg aria-hidden className="absolute top-[86px] left-0 h-[30px] w-[560px]" viewBox="0 0 560 30" fill="none">
        <DrawPath d="M0 20 C 110 4, 200 4, 300 12 S 470 22, 560 1" stroke="#5ccccc" strokeWidth="2.5" duration={0.8} />
      </svg>
      <svg aria-hidden className="absolute bottom-[78px] left-0 h-[76px] w-full" viewBox="0 0 1440 76" preserveAspectRatio="none" fill="none">
        <path d="M0 54 C 90 30, 230 22, 420 46 S 720 76, 960 34 S 1250 0, 1440 32" stroke="#5ccccc" strokeWidth="2.5" />
      </svg>

      <div className="relative mx-auto max-w-[1440px]">
        <Item className="relative z-10 px-4 sm:px-6 lg:w-[600px] lg:pt-[200px] lg:pl-[110px]">
          <p className="text-[15px] font-black tracking-[0.3em] text-coral uppercase lg:tracking-[0.24em]">Hungry after the splash?</p>
          <h2 id="food-title" className="mt-4 font-splash text-[56px] leading-[0.94] text-navy uppercase sm:text-[72px] lg:mt-[12px] lg:text-[77.5px] lg:leading-[74px]">
            Coastal
            <br />
            cravings
          </h2>
          <p className="mt-6 max-w-[400px] text-[20px] leading-[1.4] text-slate lg:mt-[20px] lg:text-[19.3px] lg:leading-[29px]">
            Two restaurants, pure veg and non-veg, plus Chinese, snacks, ice cream and fresh juices.
          </p>
          <p className="mt-4 text-[15px] font-bold text-[#8a92aa] lg:mt-[13px] lg:text-[14px]">Outside food isn&apos;t allowed inside the park.</p>
          <div className="mt-7 lg:mt-[26px]">
            <Link href="/food-and-shop/#dining" className="lift inline-flex h-[54px] items-center gap-2 rounded-full bg-sun px-[30px] text-[18px] font-extrabold text-navy lg:px-[25px]">
              See Dining <span aria-hidden>→</span>
            </Link>
          </div>
        </Item>

        {/* Dish rows: start at x 500 and fade in from 600 to 695, as in the frame. Each row is drawn
            twice end to end and glides half its length in 40s, so the loop has no seam. */}
        <Item
          v="fade"
          aria-hidden
          className="marquee mt-10 flex flex-col gap-[16px] overflow-hidden sm:gap-[22px] lg:absolute lg:top-[196px] lg:right-[min(0px,calc((1440px-100vw)/2))] lg:left-[500px] lg:mt-0 lg:[mask-image:linear-gradient(90deg,transparent_100px,#000_195px)]"
        >
          {foodRows.map((row, r) => (
            <div key={r} className={r === 0 ? "pl-4 lg:pl-[100px]" : "-ml-[60px] lg:ml-0 lg:pl-[10px]"}>
              <div className={r === 0 ? "marquee-l flex w-max" : "marquee-r flex w-max"}>
                {[...row, ...row].map((pic, i) => (
                  <span key={i} className="pr-[12px] sm:pr-[20px]">
                    <Tile pic={pic} pos={tilePos[r][i % row.length]} />
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Item>
      </div>
    </Stage>
  );
}

/** Frame 5 (s4-eat-shop): "Eat, shop & chill" on the aqua band. */
export function EatShop() {
  return (
    <Stage as="section" aria-labelledby="eat-title" className="relative isolate overflow-hidden bg-[#36c2ee] py-12 sm:py-16 lg:h-[810px] lg:py-0">
      {/* white wave texture */}
      <svg aria-hidden className="absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1440 810" preserveAspectRatio="none" fill="none">
        {Array.from({ length: 20 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${20 + i * 42} ${Array.from({ length: 12 }, (_, k) => `q 30 ${k % 2 ? 8 : -8} 60 0 t 60 0`).join(" ")}`}
            stroke="#fff"
            strokeOpacity="0.16"
            strokeWidth="2"
          />
        ))}
      </svg>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[80px]">
        <Item as="header" className="text-center lg:pt-[59px]">
          <p className="text-[15px] font-black tracking-[0.3em] text-navy uppercase lg:tracking-[0.243em]">Inside the park</p>
          <h2 id="eat-title" className="mt-3 font-splash text-[48px] leading-none text-navy uppercase sm:text-[64px] lg:mt-[8px] lg:text-[84px]">
            Eat, shop &amp; chill
          </h2>
          <p className="mt-4 text-[20px] font-bold text-white lg:mt-[16px] lg:text-[20.9px]">Everything you need between splashes.</p>
        </Item>

        {/* Phones: a swipe row of 82% wide cards */}
        <ul
          id="eat-row"
          className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[9%] px-[9%] pt-1 pb-5 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-[24px] sm:overflow-visible sm:p-0 lg:mt-[30px] lg:grid-cols-4"
        >
          {eatShopCards.map((c, i) => (
            <Item
              as="li"
              key={c.title}
              delay={0.1 + i * 0.08}
              className="group lift flex w-[82vw] shrink-0 snap-center flex-col rounded-[20px] bg-white p-[12px] shadow-[0_16px_34px_rgb(11_31_77/0.18)] sm:w-auto lg:h-[419px] lg:pb-[18px]"
            >
              <div className="relative h-[200px] overflow-hidden rounded-[14px]">
                <Photo pic={c.pic} sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 82vw" className="transition-transform duration-500 ease-out motion-safe:group-hover:scale-105" />
                <ul className="absolute top-[10px] left-[10px] flex flex-wrap gap-[6px]">
                  {c.chips.map((chip) => (
                    <li key={chip} className="rounded-full bg-[#0c2c58]/80 px-[11px] py-[3px] text-[14px] font-semibold text-white backdrop-blur-sm">
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
              <h3 className="mt-[20px] px-[8px] text-[23px] leading-tight font-extrabold text-navy lg:mt-[17px] lg:text-[23.6px]">{c.title}</h3>
              <p className="mt-[10px] px-[8px] text-[16px] leading-[1.4] text-slate lg:mt-[7px] lg:text-[15.6px] lg:leading-[22px]">{c.line}</p>
              <Link
                href={c.href}
                className="mt-6 flex h-[48px] items-center justify-center rounded-full bg-sun text-[18px] font-black tracking-[0.04em] text-navy uppercase transition-[filter] hover:brightness-105 lg:mx-[6px] lg:mt-auto lg:text-[15.7px]"
              >
                {c.cta}
                <span className="sr-only">: {c.title}</span>
              </Link>
            </Item>
          ))}
        </ul>
        <SwipeDots target="eat-row" count={eatShopCards.length} className="sm:hidden" />

        <div className="mt-8 flex justify-center sm:mt-10 lg:mt-[56px]">
          <Link href="/food-and-shop/" className="lift inline-flex h-[53px] items-center gap-2 rounded-full bg-navy px-[30px] text-[18px] font-extrabold text-sun lg:text-[17px]">
            Explore Dining &amp; Shopping <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </Stage>
  );
}
