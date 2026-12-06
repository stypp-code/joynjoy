"use client";

import { useState } from "react";
import { CloseGlyph } from "./glyphs";

/** Slim staff banner above the top strip. Staff set the text in Admin > Banners. */
export function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="bg-navy text-white" role="region" aria-label="Announcement">
      <div className="mx-auto flex max-w-content items-center justify-between gap-3 px-4 md:px-6 lg:px-8">
        <p className="py-1.5 text-[14px] leading-snug font-bold">
          <span className="mr-2 rounded-full border border-dashed border-white/70 px-2 py-px text-[12px] tracking-wide uppercase">
            Sample banner
          </span>
          Park closed on <span className="rounded bg-sun px-1 font-extrabold text-navy">[DATE]</span>
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Hide announcement"
          className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-white/15"
        >
          <CloseGlyph />
        </button>
      </div>
    </div>
  );
}
