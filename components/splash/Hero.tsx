import { Arrow } from "./icons";
import Link from "next/link";
import { HeroGallery } from "./HeroGallery";

export function Hero() {
  return (
    <section id="hero" className="park-hero" aria-labelledby="hero-title">
      <div className="park-hero-inner">
        <div className="park-hero-copy">
          <p className="park-location">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
            Mavinakurva, Honnavar
          </p>
          <h1 id="hero-title"><span>SCREAM.</span> <span>SPLASH.</span> <span>REPEAT!</span></h1>
          <p className="park-intro">Water slides, a wave pool and a lazy river on the banks of the Sharavati.</p>
          <div className="park-hero-actions">
            <Link href="/book/" className="park-button park-button-primary">Book tickets <Arrow /></Link>
            <Link href="/rides/" className="park-button park-button-secondary">Explore rides</Link>
          </div>
          <p className="park-hours"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg><Link href="/plan-your-visit/#timings">Opens 10:30 AM, closing time varies by season</Link></p>
        </div>
        <HeroGallery />
      </div>
    </section>
  );
}
