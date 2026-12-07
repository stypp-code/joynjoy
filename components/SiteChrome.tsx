import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { MotionRoot } from "./splash/Motion";

/** Visitor pages other than the homepage: page content, then the frame 9 footer. The floating header is in app/layout.tsx. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <MotionRoot>
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </MotionRoot>
  );
}
