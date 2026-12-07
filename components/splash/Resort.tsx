import Link from "next/link";
import { amenities, resortRooms } from "@/content/home";
import { cn } from "@/lib/cn";
import { Reveal } from "./Motion";
import { Photo } from "./Photo";
import { BellIcon, BroomIcon, ParkingIcon, PlateIcon, SnowIcon, WifiIcon } from "./icons";

const amenityIcon = { snow: SnowIcon, plate: PlateIcon, parking: ParkingIcon, wifi: WifiIcon, bell: BellIcon, broom: BroomIcon };

/** Frame 7 (s6-resort): Joy n Joyy Adventure Resort. */
export function Resort() {
  return (
    <section id="resort" aria-labelledby="resort-title" className="bg-white py-16 lg:h-[810px] lg:py-0">
      <Reveal className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[60px]">
        <header className="text-center lg:pt-[50px]">
          <p className="text-[15px] font-black tracking-[0.243em] text-teal-deep uppercase">Stay at the park</p>
          <h2 id="resort-title" className="mt-3 font-splash text-[40px] leading-none text-navy uppercase sm:text-[56px] lg:mt-[6px] lg:text-[68px]">
            Joy n Joyy Adventure Resort
          </h2>
          <p className="mt-4 text-[18px] text-slate lg:mt-[14px] lg:text-[20.4px]">
            Stay over and make it a full adventure. Perfect for families and school trips.
          </p>
        </header>

        <ul className="mt-10 grid gap-[31px] md:grid-cols-2 lg:mt-[30px]">
          {resortRooms.map((r) => (
            <li key={r.title} className="lift overflow-hidden rounded-[22px] bg-white shadow-[0_14px_40px_rgb(11_31_77/0.12)]">
              <div className="relative h-[220px] overflow-hidden sm:h-[280px]">
                <Photo pic={r.pic} sizes="(min-width: 768px) 645px, 100vw" />
              </div>
              <div className="px-6 pt-[22px] pb-[22px]">
                <h3 className="flex flex-wrap items-center gap-x-[13px] gap-y-2 text-[28px] leading-none font-extrabold text-navy">
                  {r.title}
                  <span
                    className={cn(
                      "rounded-full px-[12px] py-[7px] text-[12.6px] font-extrabold tracking-[0.02em] text-white uppercase",
                      r.tone === "coral" ? "bg-coral" : "bg-teal-deep",
                    )}
                  >
                    {r.badge}
                  </span>
                </h3>
                <p className="mt-[11px] text-[16.25px] text-slate">{r.line}</p>
                <Link
                  href={r.href}
                  className="lift mt-[13px] inline-flex h-[43px] items-center gap-2 rounded-full bg-sun px-[20px] text-[13.8px] font-black tracking-[0.04em] text-navy uppercase"
                >
                  {r.cta} <span aria-hidden className="font-normal">→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <ul aria-label="Resort amenities" className="mt-6 grid grid-cols-2 gap-y-6 rounded-[32px] bg-navy px-4 py-6 text-white sm:grid-cols-3 lg:mt-[25px] lg:flex lg:h-[95px] lg:items-center lg:justify-between lg:rounded-full lg:px-[57px] lg:py-0">
          {amenities.map((a) => {
            const Icon = amenityIcon[a.icon];
            return (
              <li key={a.label} className="flex flex-col items-center justify-center gap-[8px] text-center">
                <span className="grid size-[36px] place-items-center rounded-full bg-teal">
                  <Icon className="size-[20px]" />
                </span>
                <span className="text-[15px] leading-tight font-bold lg:text-[14px]">{a.label}</span>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
