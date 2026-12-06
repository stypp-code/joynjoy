import { site } from "@/content/site";
import { today } from "@/content/seasons";
import { LangSwitch } from "./LangProvider";
import { SampleTag } from "./Chip";

/** Warm orange strip: open all year, today's hours, phone, language switch. */
export function TopStrip() {
  return (
    <div className="bg-orange text-navy">
      <div className="mx-auto flex max-w-content items-center justify-between gap-3 px-4 py-1.5 md:px-6 lg:px-8">
        <p className="text-[14px] leading-tight font-extrabold">
          <span className="whitespace-nowrap">Open all year.</span>{" "}
          <span className="whitespace-nowrap">Today {today.hours}</span>{" "}
          <SampleTag className="ml-1 align-middle" />
        </p>
        <div className="flex items-center gap-4">
          <a
            href={site.phoneHref}
            className="hidden min-h-11 items-center text-[14px] font-extrabold underline decoration-2 underline-offset-4 md:inline-flex"
          >
            Call {site.phone}
          </a>
          <LangSwitch />
        </div>
      </div>
    </div>
  );
}
