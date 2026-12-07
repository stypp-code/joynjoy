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
export const ShieldIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 30 30" className={className}>
    <path d="M15 1.2 27 5.6V14c0 7.4-5.2 12.4-12 15C8.2 26.4 3 21.4 3 14V5.6z" fill="#b0bec5" />
    <path d="M15 4.2 24.4 7.6V14c0 5.9-4.1 10-9.4 12.2C9.7 24 5.6 19.9 5.6 14V7.6z" fill="#78909c" />
    <path d="M15 5.4 23.2 8.4V14c0 5.2-3.6 8.8-8.2 10.9z" fill="#b6c5cc" />
    <path d="M15 5.4 6.8 8.4V14c0 5.2 3.6 8.8 8.2 10.9z" fill="#d3e6ec" />
    <g fill="#eceff1"><circle cx="15" cy="2.6" r="0.45" /><circle cx="19" cy="3.9" r="0.45" /><circle cx="23" cy="5.3" r="0.45" /><circle cx="25.6" cy="7.6" r="0.45" /><circle cx="25.6" cy="11" r="0.45" /><circle cx="25.3" cy="14.6" r="0.45" /><circle cx="24.3" cy="18" r="0.45" /><circle cx="22.4" cy="21.2" r="0.45" /><circle cx="19.6" cy="24" r="0.45" /><circle cx="16.6" cy="26.4" r="0.45" /><circle cx="13.4" cy="26.4" r="0.45" /><circle cx="10.4" cy="24" r="0.45" /><circle cx="7.6" cy="21.2" r="0.45" /><circle cx="5.7" cy="18" r="0.45" /><circle cx="4.7" cy="14.6" r="0.45" /><circle cx="4.4" cy="11" r="0.45" /><circle cx="4.4" cy="7.6" r="0.45" /><circle cx="7" cy="5.3" r="0.45" /><circle cx="11" cy="3.9" r="0.45" /></g>
  </svg>
);
export const ClipboardIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 30 30" className={className}>
    <rect x="3.8" y="3.4" width="22.4" height="25.6" rx="1.6" fill="#a1683a" />
    <rect x="4.6" y="4.2" width="20.8" height="24" rx="1.2" fill="#b47a48" />
    <rect x="6.6" y="6.4" width="16.8" height="20.2" fill="#fafafa" />
    <path d="M9.4 11h11.2M9.4 13.8h11.2M9.4 16.6h11.2M9.4 19.4h11.2M9.4 22.2h5.6" stroke="#90a4ae" strokeWidth={0.9} />
    <rect x="10" y="2.6" width="10" height="4.6" rx="1.2" fill="#90a4ae" />
    <circle cx="15" cy="2.4" r="1.5" fill="none" stroke="#90a4ae" strokeWidth={1} />
  </svg>
);
export const PlateIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 20 20" className={className}>
    <circle cx="10" cy="10" r="6.3" fill="#fafafa" stroke="#d6d6d6" strokeWidth={0.8} />
    <circle cx="10" cy="10" r="4.3" fill="#f2f2f2" stroke="#e0e0e0" strokeWidth={0.6} />
    <path d="M1.5 3.6v3.1a1 1 0 0 0 2 0V3.6M2.5 3.6v3M2.5 7.6v8.8" stroke="#a8a8a8" strokeWidth={0.8} strokeLinecap="round" fill="none" />
    <path d="M17.5 3.2c1.3 1 1.4 4.6.7 6.4h-.9z" fill="#b5b5b5" />
    <path d="M17.9 9.4v7" stroke="#a8a8a8" strokeWidth={1.1} strokeLinecap="round" />
  </svg>
);
export const LifebuoyIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 30 30" className={className}>
    <circle cx="15" cy="15" r="10.2" fill="none" stroke="#f4511e" strokeWidth={7.4} />
    <circle cx="15" cy="15" r="10.2" fill="none" stroke="#eceff1" strokeWidth={7.4} strokeDasharray="5 11.02" strokeDashoffset="2.5" />
    <circle cx="15" cy="15" r="6.4" fill="none" stroke="#d84315" strokeWidth={0.6} opacity={0.6} />
  </svg>
);
export const ClimbIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 30 30" className={className}>
    <path d="M6.6 1h6.2l-.6 28H6.6z" fill="#6d4c41" />
    <path d="M8.4 2.5v8M10.6 6v12M8.2 14v13M10.4 21v7" stroke="#5d4037" strokeWidth={0.8} strokeLinecap="round" />
    <path d="M14.6 9.6 12.8 4.4" stroke="#fbc02d" strokeWidth={1.4} strokeLinecap="round" />
    <path d="M19.4 10.4 21 14.2l-1.2 2.4" stroke="#fbc02d" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M15 9.4l4.6 1.2-.8 6.4-4.6-.6z" fill="#f57c00" />
    <path d="M15.4 13.4l4 .6" stroke="#616161" strokeWidth={0.8} />
    <path d="M15 16.4l-2.6 3.2.6 4.2M18.6 17l.4 4.4-1.8 3.4" stroke="#fdd835" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M12.4 23.4l.2 2M16.4 24.6l-1.4 1.2" stroke="#1e88e5" strokeWidth={1.8} strokeLinecap="round" />
    <circle cx="18.6" cy="7.2" r="1.9" fill="#fbc02d" />
    <path d="M16.2 6.6a2.7 2.7 0 0 1 5.2-.6z" fill="#4fc3f7" />
  </svg>
);
export const SnowIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 20 20" className={className} fill="none" strokeLinecap="round">
    <g stroke="#9ccff2" strokeWidth={2}>
      <g transform="rotate(0 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g><g transform="rotate(60 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g><g transform="rotate(120 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g><g transform="rotate(180 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g><g transform="rotate(240 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g><g transform="rotate(300 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g>
    </g>
    <g stroke="#e3f3fd" strokeWidth={0.7}>
      <g transform="rotate(0 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g><g transform="rotate(60 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g><g transform="rotate(120 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g><g transform="rotate(180 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g><g transform="rotate(240 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g><g transform="rotate(300 10 10)"><path d="M10 10V1.8M10 5.2 7.9 3.1M10 5.2l2.1-2.1" /></g>
    </g>
    <circle cx="10" cy="10" r="1.6" fill="#eef8fe" />
  </svg>
);
export const ParkingIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 20 20" className={className}>
    <rect x="0.8" y="0.8" width="18.4" height="18.4" rx="2.2" fill="#7f9db0" />
    <rect x="1.8" y="1.6" width="16.4" height="16.2" rx="1.6" fill="#93b1c4" />
    <path d="M7.3 15.4V4.8h3.6a3.1 3.1 0 0 1 0 6.2H7.3" fill="none" stroke="#fafafa" strokeWidth={2.3} strokeLinejoin="round" />
  </svg>
);
export const WifiIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 20 20" className={className}>
    <rect x="0.8" y="0.8" width="18.4" height="18.4" rx="2.2" fill="#f08a00" />
    <rect x="1.6" y="1.4" width="16.8" height="17" rx="1.7" fill="#ff9800" />
    <g fill="#fafafa">
      <rect x="4" y="12" width="1.9" height="4" rx="0.4" />
      <rect x="7.4" y="9.5" width="1.9" height="6.5" rx="0.4" />
      <rect x="10.8" y="7" width="1.9" height="9" rx="0.4" />
      <rect x="14.2" y="4.2" width="1.9" height="11.8" rx="0.4" />
    </g>
  </svg>
);
export const BellIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 20 20" className={className}>
    <rect x="9.1" y="2.4" width="1.8" height="2.2" rx="0.5" fill="#e0a800" />
    <ellipse cx="10" cy="2.6" rx="1.6" ry="0.9" fill="#ffca28" />
    <path d="M2.6 14.2a7.4 7.4 0 0 1 14.8 0z" fill="#ffca28" />
    <path d="M12.6 6.6a7.4 7.4 0 0 1 4.8 7.6h-2.6a7.6 7.6 0 0 0-2.2-7.6z" fill="#f2a900" />
    <ellipse cx="10" cy="14.3" rx="7.8" ry="1" fill="#e0a800" />
    <path d="M1.4 15.2h17.2l-.7 2.5H2.1z" fill="#8b5738" />
    <path d="M1.4 15.2h17.2v.8H1.4z" fill="#a8704a" />
  </svg>
);
export const BroomIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 20 20" className={className}>
    <path d="M18.4 1.6 8.4 11.6" stroke="#8b5738" strokeWidth={1.3} strokeLinecap="round" />
    <path d="M8.3 10.4l1.4 1.4-1 1.2-1.6-1.6z" fill="#d84315" />
    <path d="M7 11.4l1.7 1.7c-.4 2.4-2.6 4.8-6.6 5.6.8-4 3.1-6.2 4.9-7.3z" fill="#e2a610" />
    <path d="M6.9 12.6 3.6 17.4M7.7 13.4l-2.9 4.4" stroke="#c48a00" strokeWidth={0.6} strokeLinecap="round" />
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
    <rect x="9" y="4.2" width="6.5" height="1.8" rx="0.6" fill="#4f8d98" />
    <rect x="1.2" y="5.4" width="21.6" height="12" rx="2.2" fill="#e8e8e8" />
    <path d="M3.4 5.4h17.2a2.2 2.2 0 0 1 2.2 2.2v4.6H1.2V7.6a2.2 2.2 0 0 1 2.2-2.2z" fill="#6fadb9" />
    <g fill="#b3e5fc">
      <rect x="3" y="7.3" width="3.6" height="4" rx="0.5" />
      <rect x="7.6" y="7.3" width="2.6" height="8.6" rx="0.5" />
      <rect x="11.2" y="7.3" width="4.4" height="4" rx="0.5" />
      <rect x="16.6" y="7.3" width="4.6" height="4" rx="0.5" />
    </g>
    <path d="M1.2 14.6h21.6" stroke="#bdbdbd" strokeWidth={0.8} />
    <rect x="21.6" y="13.2" width="1.2" height="1.6" fill="#ef5350" />
    <circle cx="5.6" cy="17.6" r="2.3" fill="#5d4037" />
    <circle cx="5.6" cy="17.6" r="1" fill="#bdbdbd" />
    <circle cx="18" cy="17.6" r="2.3" fill="#5d4037" />
    <circle cx="18" cy="17.6" r="1" fill="#bdbdbd" />
  </svg>
);
export const TrainIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <path d="M7.5 1.6h9a3 3 0 0 1 3 3v6.4h-15V4.6a3 3 0 0 1 3-3z" fill="#1e88e5" />
    <rect x="6.4" y="3.6" width="4.8" height="3.4" rx="0.6" fill="#e3f2fd" />
    <rect x="12.8" y="3.6" width="4.8" height="3.4" rx="0.6" fill="#e3f2fd" />
    <rect x="4.5" y="10.4" width="15" height="7.4" rx="1.4" fill="#cfd8dc" />
    <rect x="4.5" y="15.2" width="15" height="2.6" rx="1" fill="#a7b6bd" />
    <circle cx="8.2" cy="11.6" r="0.6" fill="#e53935" />
    <circle cx="15.8" cy="11.6" r="0.6" fill="#e53935" />
    <circle cx="8" cy="13.6" r="1.2" fill="#fff59d" />
    <circle cx="16" cy="13.6" r="1.2" fill="#fff59d" />
    <path d="M7.4 18l-2.2 3.6M16.6 18l2.2 3.6" stroke="#9e9e9e" strokeWidth={1.3} strokeLinecap="round" />
    <path d="M2.5 21.8h19" stroke="#a1795e" strokeWidth={1.6} strokeLinecap="round" />
    <path d="M6 20.6h12" stroke="#a1795e" strokeWidth={0.9} />
  </svg>
);
export const ClockIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <circle cx="12" cy="12" r="10.6" fill="#9fcdec" />
    <circle cx="12" cy="12" r="8.8" fill="#fafafa" />
    <g fill="#78909c"><circle cx="12.00" cy="4.80" r="0.55" /><circle cx="15.60" cy="5.76" r="0.55" /><circle cx="18.24" cy="8.40" r="0.55" /><circle cx="19.20" cy="12.00" r="0.55" /><circle cx="18.24" cy="15.60" r="0.55" /><circle cx="15.60" cy="18.24" r="0.55" /><circle cx="12.00" cy="19.20" r="0.55" /><circle cx="8.40" cy="18.24" r="0.55" /><circle cx="5.76" cy="15.60" r="0.55" /><circle cx="4.80" cy="12.00" r="0.55" /><circle cx="5.76" cy="8.40" r="0.55" /><circle cx="8.40" cy="5.76" r="0.55" /></g>
    <path d="M12 12 9.3 8.4M12 12l.3 6.2" stroke="#5d4037" strokeWidth={1.3} strokeLinecap="round" />
    <circle cx="12" cy="12" r="0.9" fill="#5d4037" />
  </svg>
);
export const PinIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 32" className={className}>
    <path d="M11.1 13h1.8L12.2 30.5h-.4z" fill="#9e9e9e" />
    <circle cx="12" cy="8" r="7" fill="#f44336" />
    <circle cx="9.6" cy="5.6" r="2" fill="#fff" opacity={0.45} />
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

/* Brand and UI glyphs for the shared header, drawer and action bar */
export const WhatsAppIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.4-.4z" />
  </svg>
);
export const InstagramIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </svg>
);
export const FacebookIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z" />
  </svg>
);
export const YouTubeIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z" />
  </svg>
);
export const MenuIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const CloseIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const CallIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M6.6 3.5l2.7-.6 1.9 4.4-1.8 1.5a12 12 0 0 0 5.8 5.8l1.5-1.8 4.4 1.9-.6 2.7c-.2.9-1 1.6-2 1.6C10.3 19 5 13.7 5 5.5c0-1 .7-1.8 1.6-2z" />
  </svg>
);
