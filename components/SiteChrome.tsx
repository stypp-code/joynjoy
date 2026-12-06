import type { ReactNode } from "react";
import { AnnouncementBar } from "./AnnouncementBar";
import { TopStrip } from "./TopStrip";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { PhoneDock, WhatsAppButton } from "./PhoneDock";

/** Shared visitor chrome: announcement bar, top strip, header, footer, WhatsApp button, phone dock. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full border-2 border-navy bg-sun px-4 py-3 font-extrabold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <TopStrip />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
      <PhoneDock />
    </>
  );
}
