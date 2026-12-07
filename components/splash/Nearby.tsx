import { directionsHref, footerContact, nearbyPlaces } from "@/content/home";
import { DrawPath, Item, Stage } from "./Motion";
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
    <Stage as="section" amount={0.25} aria-labelledby="nearby-title" className="relative isolate overflow-hidden bg-offwhite py-12 sm:py-16 lg:h-[810px] lg:py-0">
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
        {/* dashed lines from the park, drawn in through a mask so the dashes stay put */}
        <mask id="nearby-dash-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="810">
          <DrawPath d="M720 587 L612 525" stroke="#fff" strokeWidth="8" duration={0.6} delay={0.35} />
          <DrawPath d="M720 587 L828 525" stroke="#fff" strokeWidth="8" duration={0.6} delay={0.35} />
        </mask>
        <path d="M720 587 L612 525 M720 587 L828 525" stroke="#5ccccc" strokeWidth="2.5" strokeDasharray="8 8" mask="url(#nearby-dash-mask)" />
      </svg>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <Item as="header" className="text-center lg:pt-[43px]">
          <p className="text-[15px] font-black tracking-[0.243em] text-coral uppercase">Make a weekend of it</p>
          <h2 id="nearby-title" className="mt-3 font-splash text-[40px] leading-none text-navy uppercase sm:text-[56px] lg:mt-[5px] lg:text-[68px]">
              Explore around Honnavar
            </h2>
          <p className="mt-4 text-[18px] text-slate lg:mt-[11px] lg:text-[19.4px]">Beaches, waterfalls and temples, a short drive from the park.</p>
        </Item>

        <div className="mt-8 grid grid-cols-2 gap-[12px] sm:mt-10 sm:gap-[17px] lg:mt-[42px] lg:grid-cols-[271px_271px_188px_271px_272px] lg:grid-rows-[188px_188px] lg:gap-x-[17px] lg:gap-y-[18px]">
          {/* Centre badge */}
          <div className="relative col-span-2 grid place-items-center py-2 sm:py-8 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:py-0">
            <span aria-hidden className="absolute size-[138px] rounded-full bg-[#e2e5ed] sm:size-[204px]" />
            {/* one ripple when the section comes in */}
            <Item as="span" v="ripple" duration={0.9} delay={0.25} aria-hidden className="absolute size-[124px] rounded-full border-[3px] border-teal opacity-0 sm:size-[182px]" />
            <Item
              as="p"
              v="pulse"
              delay={0.25}
              duration={0.6}
              className="relative grid size-[124px] shrink-0 place-content-center justify-items-center rounded-full bg-navy px-[20px] pt-[3px] text-center text-[12px] leading-[15px] font-extrabold text-white sm:size-[182px] sm:px-[36px] sm:text-[15px] sm:leading-[19px]"
            >
              <PinIcon className="mb-1 h-[24px] w-[18px] sm:mb-2 sm:h-[30px] sm:w-[22px]" />
              Joy n Joyy Water Park, Mavinakurva
            </Item>
          </div>

          <ul role="list" className="contents">
            {nearbyPlaces.map((p, i) => {
              return (
                <Item
                  as="li"
                  v="fade"
                  delay={0.15 + i * 0.06}
                  key={p.name}
                  className={`lift flex flex-col gap-[8px] rounded-[18px] bg-white p-[8px] shadow-[0_12px_30px_rgb(11_31_77/0.08)] sm:flex-row sm:gap-[12px] sm:rounded-[22px] sm:p-[10px] ${slot[i]}`}
                >
                  <div className="relative h-[88px] w-full shrink-0 overflow-hidden rounded-[12px] sm:h-[168px] sm:w-[128px] sm:rounded-[14px]">
                    <Photo pic={p.pic} alt="" sizes="(min-width: 640px) 128px, 45vw" />
                  </div>
                  <div className="flex flex-col justify-center px-1 pb-1 sm:px-0 sm:pr-1 sm:pb-0">
                    <h3 className="text-[16px] leading-[20px] font-extrabold text-navy sm:text-[17px] sm:leading-[21.5px]">{p.name}</h3>
                    <p className="mt-[8px] inline-flex h-[28px] w-fit items-center gap-[5px] rounded-full bg-sun px-[12px] text-[14px] font-extrabold text-navy">
                      <CarIcon className="size-[17px]" />
                      {p.minutes} min<span className="sr-only"> drive</span>
                    </p>
                  </div>
                </Item>
              );
            })}
          </ul>
        </div>

        <div
          className="mt-6 flex flex-col gap-4 rounded-[24px] bg-navy px-5 py-5 text-white sm:mt-8 sm:rounded-[28px] sm:px-6 sm:py-6 lg:mt-[57px] lg:h-[84px] lg:flex-row lg:items-center lg:justify-between lg:rounded-full lg:py-0 lg:pr-[13px] lg:pl-[38px]"
        >
          <ul className="flex flex-col gap-3 text-[16px] font-semibold sm:text-[17px] lg:flex-row lg:gap-[89px]">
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
            className="lift inline-flex h-[52px] w-full items-center justify-center gap-[5px] rounded-full bg-sun pr-[20px] pl-[29px] lg:w-fit lg:justify-start text-[15px] font-black tracking-[0.04em] text-navy uppercase"
          >
            Get directions <span aria-hidden className="font-normal">→</span>
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </div>
      </div>
    </Stage>
  );
}
