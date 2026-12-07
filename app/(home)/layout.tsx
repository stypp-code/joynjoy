import { Footer } from "@/components/Footer";
import { MotionRoot } from "@/components/splash/Motion";

/**
 * The homepage is the nine design frames and nothing else: no announcement bar, top strip,
 * site header, WhatsApp button or phone dock. Frame 1 carries its own nav bar and frame 9 is
 * the footer. Every other page keeps the shared chrome in app/(site)/layout.tsx.
 */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionRoot>
      <a
        href="#main"
        className="sr-only z-50 rounded-full border-2 border-navy bg-sun px-4 py-3 font-extrabold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer dock={false} className="bg-white" />
    </MotionRoot>
  );
}
