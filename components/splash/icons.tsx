// Small line and flat icons for the homepage sections. All decorative (aria-hidden):
// every icon sits next to a text label.

type P = { className?: string };
const base = { "aria-hidden": true, focusable: false } as const;

export const Arrow = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className ?? "size-[1em]"} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const Chevron = ({ className, dir = "right" }: P & { dir?: "left" | "right" }) => (
  <svg {...base} viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === "right" ? "M9 5l7 7-7 7" : "M15 5l-7 7 7 7"} />
  </svg>
);

/* Ride stops */
export const SlideIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 38V10M18 38V10M10 16h8M10 23h8M10 30h8" />
    <path d="M18 12c6 0 8 4 10 10s5 12 12 12" />
    <path d="M18 19c4 1 6 5 7 9" />
    <path d="M6 42c3-2 5-2 8 0s5 2 8 0 5-2 8 0 5 2 8 0 5-2 6-1" />
  </svg>
);
export const WaveIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 48 48" className={className} fill="currentColor">
    <path d="M4 30c4-9 10-16 19-18 7-1 12 2 14 7-4-2-9-1-11 3-2 3 0 7 4 7 4 0 6-3 10-3 2 0 3 1 4 2v4H4z" />
    <path d="M4 38c3-2 6-2 9 0s6 2 9 0 6-2 9 0 6 2 9 0 4-1 4-1v4c-1 0-2 1-4 1-3 2-6 2-9 0s-6-2-9 0-6 2-9 0-6-2-9 0z" />
  </svg>
);
export const RingIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor">
    <circle cx="24" cy="24" r="15" strokeWidth={9} />
    <path d="M13 17a13 13 0 0 1 9-6" strokeWidth={2.5} stroke="#fff" strokeLinecap="round" />
  </svg>
);
export const DuckIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 48 48" className={className} fill="currentColor">
    <circle cx="27" cy="14" r="8" />
    <path d="M34 13l7-1-6 5z" />
    <path d="M6 24c4 3 9 3 13 1 2 0 4 1 5 3 1 1 3 1 4-1l2-4c3 1 6 4 6 9 0 7-7 11-16 11S5 39 5 32c0-3 0-6 1-8z" />
    <circle cx="29" cy="12" r="1.6" fill="#fff" />
  </svg>
);

/* School rows and amenities: flat glyphs in navy */
export const ShieldIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 32 32" className={className}>
    <path d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z" fill="#e6edf7" stroke="#0b1f4d" strokeWidth={2} />
    <path d="M16 6v20c-4-2-8-6-8-11V9z" fill="#9fb3cf" />
  </svg>
);
export const ClipboardIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 32 32" className={className}>
    <rect x="6" y="5" width="20" height="24" rx="3" fill="#fff" stroke="#0b1f4d" strokeWidth={2} />
    <rect x="11" y="3" width="10" height="5" rx="1.5" fill="#d9a35a" stroke="#0b1f4d" strokeWidth={1.5} />
    <path d="M10 13h12M10 18h12M10 23h8" stroke="#0b1f4d" strokeWidth={1.8} strokeLinecap="round" />
  </svg>
);
export const PlateIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 32 32" className={className}>
    <circle cx="16" cy="16" r="9" fill="#fff" stroke="#0b1f4d" strokeWidth={2} />
    <circle cx="16" cy="16" r="5.5" fill="none" stroke="#c9d3e1" strokeWidth={1.5} />
    <path d="M4 7v6M2.5 7v4.5a1.5 1.5 0 0 0 3 0V7M4 13v13" stroke="#0b1f4d" strokeWidth={1.6} strokeLinecap="round" fill="none" />
    <path d="M28 6c-2 2-2 6-2 8h2v12" stroke="#0b1f4d" strokeWidth={1.8} strokeLinecap="round" fill="none" />
  </svg>
);
export const LifebuoyIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 32 32" className={className}>
    <circle cx="16" cy="16" r="10.5" fill="none" stroke="#f96c54" strokeWidth={6} />
    <circle cx="16" cy="16" r="10.5" fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="5.5 11" strokeDashoffset="2.75" />
    <circle cx="16" cy="16" r="13.5" fill="none" stroke="#0b1f4d" strokeWidth={1.2} />
    <circle cx="16" cy="16" r="7.5" fill="none" stroke="#0b1f4d" strokeWidth={1.2} />
  </svg>
);
export const ClimbIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 32 32" className={className}>
    <rect x="4" y="3" width="9" height="26" rx="2" fill="#8a5a2b" />
    <circle cx="8" cy="9" r="1.4" fill="#f96c54" />
    <circle cx="10" cy="17" r="1.4" fill="#fcb424" />
    <circle cx="7" cy="23" r="1.4" fill="#5ccccc" />
    <circle cx="20" cy="7" r="3" fill="#fcb424" />
    <path d="M14 9l5 3 3 6-2 5 4 4M19 12l-4 6M22 18l4-4" stroke="#0b1f4d" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);
export const SnowIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 32 32" className={className} fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round">
    <path d="M16 4v24M5.6 10l20.8 12M5.6 22l20.8-12M13 6l3 3 3-3M13 26l3-3 3 3" />
  </svg>
);
export const ParkingIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 32 32" className={className}>
    <rect x="5" y="5" width="22" height="22" rx="4" fill="#fff" />
    <path d="M12 24V9h5.5a4.5 4.5 0 0 1 0 9H12" fill="none" stroke="#0b1f4d" strokeWidth={3} strokeLinejoin="round" />
  </svg>
);
export const WifiIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 32 32" className={className} fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round">
    <path d="M5 13a16 16 0 0 1 22 0M9 17.5a10 10 0 0 1 14 0M13 22a4.5 4.5 0 0 1 6 0" />
    <circle cx="16" cy="26" r="1.6" fill="#fff" />
  </svg>
);
export const BellIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 32 32" className={className}>
    <path d="M6 23a10 10 0 0 1 20 0z" fill="#fcb424" stroke="#0b1f4d" strokeWidth={1.6} />
    <rect x="4" y="23" width="24" height="3.5" rx="1.5" fill="#0b1f4d" />
    <circle cx="16" cy="11.5" r="1.8" fill="#0b1f4d" />
  </svg>
);
export const BroomIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 32 32" className={className}>
    <path d="M26 4L15 17" stroke="#8a5a2b" strokeWidth={2.6} strokeLinecap="round" />
    <path d="M13 15l5 5-3 7c-3 1-8-1-10-4l3-6z" fill="#fcb424" stroke="#0b1f4d" strokeWidth={1.5} strokeLinejoin="round" />
  </svg>
);

/* Nearby and footer */
export const CarIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <path d="M4 15l2-5.5A2 2 0 0 1 7.9 8h8.2a2 2 0 0 1 1.9 1.5L20 15v3H4z" fill="#e0262f" />
    <path d="M7.5 10.5h9l1 3h-11z" fill="#bfe6f5" />
    <circle cx="7.5" cy="18" r="2" fill="#0b1f4d" />
    <circle cx="16.5" cy="18" r="2" fill="#0b1f4d" />
  </svg>
);
export const BusIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <rect x="3" y="5" width="18" height="12" rx="2.5" fill="#e8eef7" />
    <rect x="5" y="7" width="14" height="4.5" rx="1" fill="#5ab0e8" />
    <circle cx="7.5" cy="18" r="2" fill="#fff" />
    <circle cx="16.5" cy="18" r="2" fill="#fff" />
  </svg>
);
export const TrainIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <rect x="5" y="3" width="14" height="15" rx="3" fill="#e8eef7" />
    <rect x="7" y="5.5" width="10" height="5" rx="1" fill="#5ab0e8" />
    <circle cx="9" cy="14.5" r="1.3" fill="#fcb424" />
    <circle cx="15" cy="14.5" r="1.3" fill="#fcb424" />
    <path d="M7 21l2-3M17 21l-2-3" stroke="#e8eef7" strokeWidth={1.8} strokeLinecap="round" />
  </svg>
);
export const ClockIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <circle cx="12" cy="12" r="9" fill="#fff" stroke="#c9d3e1" strokeWidth={1.5} />
    <path d="M12 7v5l3 2" stroke="#0b1f4d" strokeWidth={1.8} strokeLinecap="round" fill="none" />
  </svg>
);
export const PinIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 32" className={className}>
    <circle cx="12" cy="10" r="8" fill="#e0262f" />
    <circle cx="9.5" cy="7.5" r="2.4" fill="#fff" opacity={0.6} />
    <path d="M12 18v12" stroke="#9aa4b8" strokeWidth={2.2} strokeLinecap="round" />
  </svg>
);
export const PhoneIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} fill="#9aa4b8">
    <path d="M6.6 3.5l2.7-.6 1.9 4.4-1.8 1.5a12 12 0 0 0 5.8 5.8l1.5-1.8 4.4 1.9-.6 2.7c-.2.9-1 1.6-2 1.6C10.3 19 5 13.7 5 5.5c0-1 .7-1.8 1.6-2z" />
  </svg>
);
export const MailIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <rect x="3" y="5.5" width="18" height="13" rx="1.5" fill="#fff" />
    <path d="M3.5 6.5l8.5 6.5 8.5-6.5" fill="none" stroke="#9aa4b8" strokeWidth={1.5} />
  </svg>
);
export const PlayIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
);
