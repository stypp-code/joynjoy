import "./homepage.css";
import { FloatingBookingDock } from "@/components/FloatingBookingDock";
import { Footer } from "@/components/Footer";

/**
 * The homepage is the nine design frames. The floating header comes from app/layout.tsx and
 * frame 9 (signup and footer) is the shared footer.
 */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="main" tabIndex={-1} className="joy-home outline-none">
        {children}
      </main>
      <Footer />
      <FloatingBookingDock />
    </>
  );
}
