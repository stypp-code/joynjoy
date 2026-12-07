import { Footer } from "@/components/Footer";
import { MotionRoot } from "@/components/splash/Motion";

/**
 * The homepage is the nine design frames. The floating header comes from app/layout.tsx and
 * frame 9 (signup and footer) is the shared footer.
 */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionRoot>
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer className="bg-white" />
    </MotionRoot>
  );
}
