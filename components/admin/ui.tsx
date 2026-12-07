"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { BookingStatus, EnquiryStatus } from "@/content/admin-sample";
import { Badge, SampleTag, type Tone } from "../Chip";
import { Button } from "../Button";
import { Dialog } from "../Dialog";
import { Icon } from "../Slot";
import { ArrowRight, CheckGlyph, CloseGlyph, MinusGlyph, PauseGlyph, PlusGlyph } from "../glyphs";

/** Page title row: h1, one line, and the screen's actions on the right. */
export function AdminHeader({ title, line, icon, actions }: { title: string; line?: ReactNode; icon?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 border-b-2 border-navy/10 pb-5 md:flex-row md:items-end md:justify-between">
      <div className="flex items-start gap-3">
        {icon ? <Icon name={icon} size={40} className="mt-1" /> : null}
        <div>
          <h1 className="font-display text-[36px] leading-none tracking-wide uppercase md:text-[44px]">{title}</h1>
          {line ? <p className="mt-2 text-[16px] text-muted">{line}</p> : null}
        </div>
      </div>
      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </div>
  );
}

const statusLook: Record<BookingStatus | EnquiryStatus, { tone: Tone; glyph: ReactNode }> = {
  Paid: { tone: "lime", glyph: <CheckGlyph className="size-3.5" /> },
  Pending: { tone: "sun", glyph: <PauseGlyph className="size-3.5" /> },
  Failed: { tone: "coral", glyph: <CloseGlyph className="size-3.5" /> },
  Cancelled: { tone: "slot", glyph: <MinusGlyph className="size-3.5" /> },
  Rescheduled: { tone: "aqua", glyph: <ArrowRight className="size-3.5" /> },
  New: { tone: "sun", glyph: <PlusGlyph className="size-3.5" /> },
  Called: { tone: "lime", glyph: <CheckGlyph className="size-3.5" /> },
  Closed: { tone: "slot", glyph: <MinusGlyph className="size-3.5" /> },
};

/** Status is always an icon plus a word, never colour alone. */
export function StatusChip({ status }: { status: BookingStatus | EnquiryStatus }) {
  const s = statusLook[status];
  return (
    <Badge tone={s.tone} size="sm" className="py-1 text-[13px]">
      {s.glyph}
      {status}
    </Badge>
  );
}

/** On/off as a word with a dot, used in tables. */
export function OnOff({ on }: { on: boolean }) {
  return (
    <Badge tone={on ? "lime" : "slot"} size="sm" className="py-1 text-[13px]">
      {on ? <CheckGlyph className="size-3.5" /> : <MinusGlyph className="size-3.5" />}
      {on ? "On" : "Off"}
    </Badge>
  );
}

/** Scrolling table frame with a sticky header and 48 px rows. */
export function TableFrame({ children, label, minWidth = 760, className }: { children: ReactNode; label: string; minWidth?: number; className?: string }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className={cn("max-h-[560px] overflow-auto rounded-tile border-2 border-navy/15 bg-white", className)}>
      <table className="w-full text-left text-[15px]" style={{ minWidth }}>
        {children}
      </table>
    </div>
  );
}

export const th = "sticky top-0 z-10 border-b-2 border-navy bg-ground px-3 py-3 text-[14px] font-extrabold whitespace-nowrap";
export const td = "px-3 py-2 align-middle";
export const tr = "h-12 border-b border-navy/10 last:border-0 hover:bg-ground/60";

export function SampleCell({ children }: { children: ReactNode }) {
  return (
    <span className="flex flex-wrap items-center gap-2">
      <span className="font-extrabold">{children}</span>
      <SampleTag />
    </span>
  );
}

export function Ph({ children }: { children: ReactNode }) {
  return <span className="rounded bg-sun/45 px-1 font-bold">{children}</span>;
}

export function EmptyState({ title, line, action }: { title: string; line: string; action?: ReactNode }) {
  return (
    <div className="grid place-items-center rounded-tile border-2 border-dashed border-navy bg-white px-6 py-12 text-center">
      <Icon name="admin-inbox" size={56} />
      <p className="mt-4 text-[20px] font-extrabold">{title}</p>
      <p className="mt-1 max-w-md text-[16px] text-muted">{line}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="flex flex-col gap-4 rounded-tile border-2 border-navy/15 bg-coral/15 p-5 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-navy/15 bg-coral">
          <CloseGlyph />
        </span>
        <div>
          <p className="text-[18px] font-extrabold">Could not load this list</p>
          <p className="text-[15px]">Check the connection and try again. Nothing was changed.</p>
        </div>
      </div>
      <Button variant="dark" size="sm" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

/** Confirm dialog for anything that cancels, closes or deletes. It names what will happen. */
export function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Dialog open={open} onClose={onClose} title={title}>
      <div className="text-[16px]">{children}</div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          variant="dark"
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {confirmLabel}
        </Button>
        <Button variant="outline" onClick={onClose}>
          Go back
        </Button>
      </div>
    </Dialog>
  );
}

export function StatCard({ label, value, line, icon }: { label: string; value: string; line?: string; icon: string }) {
  return (
    <div className="rounded-card border-2 border-navy/15 bg-white p-5 shadow-hard-sm">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[15px] font-extrabold">{label}</p>
        <Icon name={icon} size={32} />
      </div>
      <p className="mt-3 font-display text-[44px] leading-none">{value}</p>
      <p className="mt-2 flex flex-wrap items-center gap-2 text-[14px] text-muted">
        {line} <SampleTag />
      </p>
    </div>
  );
}

/** Small preview control so reviewers can see empty and error states without a backend. */
export function StatePreview({ value, onChange }: { value: "normal" | "empty" | "error"; onChange: (v: "normal" | "empty" | "error") => void }) {
  return (
    <div role="radiogroup" aria-label="Preview state" className="inline-flex flex-wrap items-center gap-1 rounded-full border-2 border-dashed border-navy p-1">
      <span className="px-2 text-[13px] font-extrabold text-muted">Preview</span>
      {(["normal", "empty", "error"] as const).map((v) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className={cn("min-h-11 rounded-full px-3 text-[14px] font-extrabold capitalize", value === v ? "bg-navy text-white" : "hover:bg-ground")}
        >
          {v}
        </button>
      ))}
    </div>
  );
}
