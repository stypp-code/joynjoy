"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CloseGlyph } from "./glyphs";

/**
 * Modal built on the native <dialog>: focus is trapped, Escape closes it, and focus returns
 * to the button that opened it. Used for the careers application, confirm screens and admin drawers.
 */
export function Dialog({
  open,
  onClose,
  title,
  children,
  className,
  side,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
  /** Slide in from the right as a drawer on wide screens. */
  side?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "max-h-[92dvh] w-[calc(100%-2rem)] max-w-xl rounded-card border-2 border-navy/15 bg-ground p-0 text-navy shadow-hard backdrop:bg-navy/60",
        side && "md:mr-0 md:ml-auto md:h-dvh md:max-h-none md:rounded-none md:border-y-0 md:border-r-0",
        className,
      )}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b-2 border-navy bg-white px-5 py-3">
        <h2 className="text-[20px] leading-tight font-extrabold">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-navy/15 bg-white hover:bg-aqua"
        >
          <CloseGlyph />
        </button>
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  );
}
