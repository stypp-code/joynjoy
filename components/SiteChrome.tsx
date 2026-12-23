import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { OneBookButton } from "./OneBookButton";
import "./visitor.css";
import "./polish.css";

/** Visitor pages other than the homepage: page content, then the frame 9 footer. The floating header is in app/layout.tsx. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <main id="main" tabIndex={-1} className="visitor-main outline-none">
        {children}
      </main>
      <Footer />
      <OneBookButton />
    </>
  );
}
