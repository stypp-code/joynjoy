import Link from "next/link";
import { schoolPhotos, schoolRows, type Pic } from "@/content/home";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Item, Stage } from "./Motion";
import { Photo } from "./Photo";
import { ClimbIcon, ClipboardIcon, LifebuoyIcon, PlateIcon, ShieldIcon } from "./icons";

const rowIcon = { shield: ShieldIcon, clipboard: ClipboardIcon, plate: PlateIcon, lifebuoy: LifebuoyIcon, climb: ClimbIcon };

/** A framed photo that flies in and settles at its tilt (the tilt is the CSS rotate in className). */
function Framed({
  pic,
  caption,
  className,
  sizes,
  from,
  delay,
}: {
  pic: Pic;
  caption: string;
  className: string;
  sizes: string;
  from: { x?: number; y?: number; r?: number };
  delay: number;
}) {
  return (
    <Item
      as="figure"
      v="fly"
      from={from}
      delay={delay}
      className={cn("absolute overflow-hidden rounded-[22px] border-[5px] border-white bg-white shadow-[0_18px_40px_rgb(0_0_0/0.35)] sm:border-[7px]", className)}
    >
      <div className="relative size-full overflow-hidden rounded-[15px]">
        <Photo pic={pic} alt="" sizes={sizes} />
      </div>
      <figcaption className="absolute bottom-[14px] left-[14px] rounded-full bg-[#183362]/95 px-[12px] py-[3px] text-[14px] font-bold text-white sm:text-[15px]">
        {caption}
      </figcaption>
    </Item>
  );
}

/** Frame 6 (s5-schools): "Why schools love Joy n Joyy". */
export function Schools() {
  return (
    <Stage as="section" amount={0.2} id="schools" aria-labelledby="schools-title" className="relative isolate overflow-hidden bg-navy py-12 text-white sm:py-16 lg:h-[810px] lg:py-0">
      {/* soft wave line along the bottom */}
      <svg aria-hidden className="absolute inset-x-0 bottom-[86px] -z-10 h-[150px] w-full" viewBox="0 0 1440 150" preserveAspectRatio="none" fill="none">
        <path d="M0 103c160-18 300-14 430-2s260 50 420 30 300-80 590-70" stroke="#5ccccc" strokeOpacity="0.28" strokeWidth="2" />
      </svg>

      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-[756px_1fr] lg:gap-0 lg:px-0">
        {/* Collage */}
        <div className="relative mx-auto aspect-[1/0.92] w-full sm:aspect-square max-w-[560px] [container-type:inline-size] lg:mx-0 lg:mt-[96px] lg:aspect-auto lg:h-[640px] lg:max-w-none">
          <Framed
            pic={schoolPhotos.kids.pic}
            caption={schoolPhotos.kids.caption}
            className="top-0 left-0 h-[60%] w-full lg:top-0 lg:left-[81px] lg:h-[399px] lg:w-[559px]"
            sizes="(min-width: 1024px) 545px, 100vw"
            from={{ x: -90, y: 30, r: -8 }}
            delay={0}
          />
          <Framed
            pic={schoolPhotos.dorm.pic}
            caption={schoolPhotos.dorm.caption}
            className="top-[52%] left-0 h-[38%] w-[48%] -rotate-2 lg:top-[390px] lg:left-[127px] lg:h-[235px] lg:w-[306px]"
            sizes="(min-width: 1024px) 292px, 48vw"
            from={{ x: -60, y: 90, r: -14 }}
            delay={0.12}
          />
          <Framed
            pic={schoolPhotos.wave.pic}
            caption={schoolPhotos.wave.caption}
            className="top-[56%] left-[50%] h-[38%] w-[50%] rotate-2 lg:top-[305px] lg:left-[380px] lg:h-[259px] lg:w-[330px]"
            sizes="(min-width: 1024px) 316px, 50vw"
            from={{ x: 80, y: 80, r: 14 }}
            delay={0.2}
          />
          {/* Sticker */}
          <Item
            as="p"
            v="spin"
            delay={0.3}
            className="absolute top-[38%] right-[2%] grid size-[23cqw] -rotate-8 place-items-center rounded-full bg-coral text-center font-splash text-[3.7cqw] leading-[1.05] text-white shadow-[0_10px_24px_rgb(0_0_0/0.3)] lg:top-[248px] lg:right-auto lg:left-[600px] lg:size-[151px] lg:text-[24px]"
          >
            <span className="px-[12%]">400-bed dorm for overnight trips</span>
          </Item>
        </div>

        {/* Copy */}
        <div className="lg:pt-[96px] lg:pr-[56px] lg:pl-[35px]">
          <Item>
          <p className="text-[15px] font-black tracking-[0.28em] text-teal uppercase lg:tracking-[0.243em]">School &amp; group trips</p>
          <h2 id="schools-title" className="mt-4 font-splash text-[44px] leading-[0.98] uppercase sm:text-[56px] lg:mt-[12px] lg:text-[59.6px] lg:leading-[59px]">
            Why schools love <span className="block text-sun">Joy n Joyy</span>
          </h2>
          </Item>

          <ul className="mt-8 grid gap-x-[20px] gap-y-[20px] sm:mt-10 sm:grid-cols-2 sm:gap-y-[26px] lg:mt-[29px] lg:w-[606px] lg:grid-cols-[278px_294px] lg:gap-x-[34px] lg:gap-y-[21px]">
            {schoolRows.map((r, i) => {
              const Icon = rowIcon[r.icon];
              return (
                <Item as="li" v="right" delay={0.15 + i * 0.06} key={r.title} className="flex items-start gap-[14px]">
                  <span className="grid size-[56px] shrink-0 place-items-center rounded-[14px] bg-teal">
                    <Icon className="size-[30px]" />
                  </span>
                  <span>
                    <span className="block text-[19px] leading-[1.2] font-extrabold lg:text-[18px]">{r.title}</span>
                    <span className="mt-[6px] block text-[15px] leading-[1.35] text-[#b8c4e4] lg:text-[14.4px] lg:leading-[20px]">{r.line}</span>
                  </span>
                </Item>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-wrap gap-[14px] sm:mt-10 lg:mt-[32px]">
            <Link
              href="/packages/#schools"
              className="lift inline-flex h-[57px] items-center gap-2 rounded-full bg-sun px-[30px] text-[17px] font-black lg:px-[29px] tracking-[0.06em] text-navy uppercase lg:text-[15.2px]"
            >
              Get a school quote <span aria-hidden className="font-normal">→</span>
            </Link>
            <a href={site.phoneHref} className="lift inline-flex h-[57px] items-center rounded-full border-2 border-white/80 px-[30px] text-[17px] font-extrabold">
              Call {site.phone}
            </a>
          </div>
        </div>
      </div>
    </Stage>
  );
}
