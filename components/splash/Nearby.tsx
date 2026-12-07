import { directionsHref, footerContact, nearbyPlaces } from "@/content/home";
import { Reveal } from "./Motion";
import { Photo } from "./Photo";
import { BusIcon, CarIcon, ClockIcon, PinIcon, TrainIcon } from "./icons";

// Desktop grid slots: two columns each side of the centre badge, two rows.
const slot = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-1 lg:row-start-2",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-4 lg:row-start-1",
  "lg:col-start-5 lg:row-start-1",
  "lg:col-start-4 lg:row-start-2",
  "lg:col-start-5 lg:row-start-2",
];

/** Frame 8 (s7-nearby): "Explore around Honnavar". */
export function Nearby() {
  return (
    <section aria-labelledby="nearby-title" className="relative isolate overflow-hidden bg-offwhite py-16 lg:h-[810px] lg:py-0">
      {/* faint roads, and the dashed lines from the park to the nearest cards (desktop) */}
      <svg aria-hidden className="absolute inset-0 -z-10 hidden h-full w-full lg:block" viewBox="0 0 1440 810" preserveAspectRatio="none" fill="none">
        <path
          d="M688 200 C 676 300, 672 380, 704 470 S 650 700, 657 810"
          stroke="#5ccccc"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <path
          d="M0 668 C 300 640, 520 640, 640 620 S 900 600, 1100 585 S 1330 568, 1440 559"
          stroke="#5ccccc"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <path d="M720 587 L612 525 M720 587 L828 525" stroke="#5ccccc" strokeWidth="2.5" strokeDasharray="8 8" />
      </svg>

      <Reveal className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <header className="text-center lg:pt-[43px]">
          <p className="text-[15px] font-black tracking-[0.243em] text-coral uppercase">Make a weekend of it</p>
          <h2 id="nearby-title" className="mt-3 font-splash text-[40px] leading-none text-navy uppercase sm:text-[56px] lg:mt-[5px] lg:text-[68px]">
              Explore around Honnavar
            </h2>
          <p className="mt-4 text-[18px] text-slate lg:mt-[11px] lg:text-[19.4px]">Beaches, waterfalls and temples, a short drive from the park.</p>
        </header>

        <div className="mt-10 grid gap-[17px] sm:grid-cols-2 lg:mt-[42px] lg:grid-cols-[271px_271px_188px_271px_272px] lg:grid-rows-[188px_188px] lg:gap-x-[17px] lg:gap-y-[18px]">
          {/* Centre badge */}
          <div className="relative grid place-items-center py-8 sm:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:py-0">
            <span aria-hidden className="absolute size-[204px] rounded-full bg-[#e2e5ed]" />
            <p className="relative grid size-[182px] shrink-0 place-content-center justify-items-center rounded-full bg-navy px-[36px] pt-[5px] text-center text-[15px] leading-[19px] font-extrabold text-white">
              <PinIcon className="mb-2 h-[30px] w-[22px]" />
              Joy n Joyy Water Park, Mavinakurva
            </p>
          </div>

          <ul role="list" className="contents">
            {nearbyPlaces.map((p, i) => {
              return (
                <li key={p.name} className={`lift flex gap-[12px] rounded-[22px] bg-white p-[10px] shadow-[0_12px_30px_rgb(11_31_77/0.08)] ${slot[i]}`}>
                  <div className="relative h-[168px] w-[128px] shrink-0 overflow-hidden rounded-[14px]">
                    <Photo pic={p.pic} alt="" sizes="128px" />
                  </div>
                  <div className="flex flex-col justify-center pr-1">
                    <h3 className="text-[17px] leading-[21.5px] font-extrabold text-navy">{p.name}</h3>
                    <p className="mt-[8px] inline-flex h-[28px] w-fit items-center gap-[5px] rounded-full bg-sun px-[12px] text-[14px] font-extrabold text-navy">
                      <CarIcon className="size-[17px]" />
                      {p.minutes} min<span className="sr-only"> drive</span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div
          className="mt-8 flex flex-col gap-4 rounded-[28px] bg-navy px-6 py-6 text-white lg:mt-[57px] lg:h-[84px] lg:flex-row lg:items-center lg:justify-between lg:rounded-full lg:py-0 lg:pr-[13px] lg:pl-[38px]"
        >
          <ul className="flex flex-col gap-3 text-[17px] font-semibold lg:flex-row lg:gap-[89px]">
            <li className="flex items-center gap-[6px]">
              <BusIcon className="size-[20px] shrink-0" />3 km from Honnavar bus stand
            </li>
            <li className="flex items-center gap-[6px]">
              <TrainIcon className="size-[20px] shrink-0" />7 km from the railway station
            </li>
            <li className="flex items-center gap-[6px]">
              <ClockIcon className="size-[20px] shrink-0" />
              {footerContact.hours}
            </li>
          </ul>
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="lift inline-flex h-[52px] w-fit items-center gap-[5px] rounded-full bg-sun pr-[20px] pl-[29px] text-[15px] font-black tracking-[0.04em] text-navy uppercase"
          >
            Get directions <span aria-hidden className="font-normal">→</span>
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
