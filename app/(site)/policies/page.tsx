import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/Section";
import { PolicyNav } from "@/components/PolicyNav";
import { ArrowRight } from "@/components/glyphs";
import { policies } from "@/content/policies";

export const metadata: Metadata = publicMetadata("/policies/", {
  title: "Policies",
  description: "Safety, rules, dress code, height requirements, cancellation and refund, terms and privacy at Joy n Joyy Water Park.",
});

export default function PoliciesPage() {
  return (
    <>
      <PageHero title="Park policies" highlight="policies" line="The rules of the park in plain words. Each one starts with a one-line summary." crumbs={[{ label: "Policies" }]} />
      <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-[300px_1fr]">
        <div className="hidden lg:block">
          <PolicyNav />
        </div>
        <ul className="grid content-start gap-4 md:grid-cols-2">
          {policies.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/policies/${p.slug}/`}
                className="group flex h-full flex-col gap-2 rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)] transition hover:-translate-y-1"
              >
                <h2 className="text-[20px] leading-tight font-extrabold">{p.title}</h2>
                <p className="text-[16px] leading-[1.6] text-slate">{p.oneLine}</p>
                <span className="mt-auto flex items-center gap-2 pt-2 font-extrabold">
                  Read <ArrowRight className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
