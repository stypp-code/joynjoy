import type { Metadata } from "next";
import { BookCTA, Container, PageHero, SectionHeading, SwipeRow } from "@/components/Section";
import { QuoteCard, RatingSlot } from "@/components/QuoteCard";
import { ReelTile } from "@/components/ReelTile";
import { Slot } from "@/components/Slot";
import { preOpeningQuotes, reels } from "@/content/stories";

export const metadata: Metadata = {
  title: "Visitor stories",
  description: "Ratings, quotes and short videos from Joy n Joyy visitors.",
};

export default function StoriesPage() {
  return (
    <>
      <PageHero
        title="Visitor stories"
        line="Real words and real clips. Until reviews come in, the quotes here are the ones people shared before opening."
        crumbs={[{ label: "Visitor stories" }]}
        band="sun"
      />
      <Container className="py-10 md:py-14">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <RatingSlot className="lg:self-start" />
          <div className="grid gap-6 md:grid-cols-2">
            {preOpeningQuotes.map((q, i) => (
              <QuoteCard key={q.name} {...q} photo={`PHOTO-guest-0${i + 1}`} />
            ))}
          </div>
        </div>

        <section aria-labelledby="new-quotes" className="mt-12">
          <SectionHeading id="new-quotes" title="Visitor quotes" line="Slots for the first real visitor quotes, with a photo if they agree to share one." />
          <div className="grid gap-6 md:grid-cols-2">
            {["05", "06"].map((n) => (
              <figure key={n} className="flex items-center gap-4 rounded-card border-2 border-dashed border-navy bg-white p-5">
                <div className="w-20 shrink-0 overflow-hidden rounded-full">
                  <Slot id={`PHOTO-guest-${n}`} alt="Visitor photo" />
                </div>
                <div>
                  <p className="text-[17px] font-bold">&ldquo;[VISITOR QUOTE]&rdquo;</p>
                  <figcaption className="mt-1 text-[14px] text-muted">[NAME], [TOWN] · [DATE OF VISIT]</figcaption>
                </div>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="vlogs" className="mt-14 pb-10">
          <SectionHeading id="vlogs" title="Visitor vlogs" line="Five short clips. Tap one to play with sound." />
          <SwipeRow label="Visitor vlogs" className="xl:grid xl:grid-cols-5 xl:overflow-visible">
            {reels.map((r) => (
              <div key={r.id} className="w-[62%] shrink-0 snap-start sm:w-[250px] xl:w-auto">
                <ReelTile title={r.title} video={r.video} poster={r.poster} />
              </div>
            ))}
          </SwipeRow>
        </section>
      </Container>
      <BookCTA />
    </>
  );
}
