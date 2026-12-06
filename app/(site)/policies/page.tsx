import type { Metadata } from "next";
import Link from "next/link";
import { BookCTA, Container, PageHero } from "@/components/Section";
import { PolicyNav } from "@/components/PolicyNav";
import { ArrowRight } from "@/components/glyphs";
import { policies } from "@/content/policies";

export const metadata: Metadata = {
  title: "Policies",
  description: "Safety, rules, dress code, height limits, cancellation and refund, terms and privacy at Joy n Joyy Water Park.",
};

export default function PoliciesPage() {
  return (
    <>
      <PageHero
        title="Policies"
        line="The rules of the park in plain words. Each one starts with a one-line summary."
        crumbs={[{ label: "Policies" }]}
        band="white"
      />
      <Container className="grid gap-10 py-10 pb-20 md:py-14 md:pb-24 lg:grid-cols-[300px_1fr]">
        <PolicyNav />
        <ul className="grid content-start gap-4 md:grid-cols-2">
          {policies.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/policies/${p.slug}/`}
                className="group flex h-full flex-col gap-2 rounded-card border-2 border-navy bg-white p-5 shadow-hard transition hover:-translate-y-1"
              >
                <h2 className="text-[20px] leading-tight font-extrabold">{p.title}</h2>
                <p className="text-[16px] text-muted">
                  {p.oneLine.startsWith("[") ? <span className="rounded bg-sun/45 px-1 font-bold text-navy">{p.oneLine}</span> : p.oneLine}
                </p>
                <span className="mt-auto flex items-center gap-2 pt-2 font-extrabold">
                  Read <ArrowRight className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <BookCTA />
    </>
  );
}
