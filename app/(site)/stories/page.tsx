import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { Container, PageHero } from "@/components/Section";
import { QuoteCard } from "@/components/QuoteCard";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Slot";
import { preOpeningQuotes } from "@/content/stories";
import { site } from "@/content/site";

export const metadata: Metadata = publicMetadata("/stories/", {
  title: "Visitor stories",
  description: "What people from Karwar, Honnavar and Siddapur said about Joy n Joyy, and where to watch clips from the park.",
});

const socialIcon: Record<string, string> = { Instagram: "instagram", YouTube: "youtube", Facebook: "facebook" };

export default function StoriesPage() {
  return (
    <>
      <PageHero
        title="Visitor stories"
        highlight="stories"
        line="What people from the coast said about the park, and where to watch clips from a day here."
        crumbs={[{ label: "Visitor stories" }]}
      />
      <Container className="py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {preOpeningQuotes.map((q, i) => (
            <QuoteCard key={q.name} {...q} index={i} />
          ))}
        </div>

        <section aria-labelledby="watch" className="mt-12 rounded-card bg-navy p-6 text-white md:p-10">
          <h2 id="watch" className="font-splash text-[clamp(30px,6vw,48px)] leading-none uppercase">
            Watch the <span className="text-sun">fun</span>
          </h2>
          <p className="mt-3 max-w-xl text-[17px] text-white/85">Clips and photos from the park, on the park&rsquo;s own pages.</p>
          <ul className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center gap-2 rounded-full border-2 border-white px-5 font-extrabold hover:bg-white hover:text-navy sm:w-auto"
                >
                  <Icon name={socialIcon[s.label]} size={22} /> {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[16px] text-white/85">Visited the park? Send us your story on WhatsApp.</p>
          <Button href={site.whatsappHref} variant="whatsapp" className="mt-3">
            Share your story
          </Button>
        </section>
      </Container>
    </>
  );
}
