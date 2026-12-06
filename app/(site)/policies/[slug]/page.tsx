import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookCTA, Container, PageHero } from "@/components/Section";
import { PolicyNav } from "@/components/PolicyNav";
import { Button } from "@/components/Button";
import { policies, policyBySlug } from "@/content/policies";
import { site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/policies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = policyBySlug(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.oneLine.startsWith("[") ? `${p.title} at Joy n Joyy Water Park.` : p.oneLine,
  };
}

const mark = (t: string) =>
  t.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") ? (
      <span key={i} className="rounded bg-sun/45 px-1 font-bold">
        {part}
      </span>
    ) : (
      part
    ),
  );

export default async function PolicyPage({ params }: PageProps<"/policies/[slug]">) {
  const { slug } = await params;
  const p = policyBySlug(slug);
  if (!p) notFound();
  return (
    <>
      <PageHero
        title={p.title}
        line="Part of the park's policies. Read the one-line summary first."
        crumbs={[{ label: "Policies", href: "/policies/" }, { label: p.title }]}
        band="white"
      />
      <Container className="grid gap-10 py-10 pb-20 md:py-14 md:pb-24 lg:grid-cols-[300px_1fr]">
        <div className="order-2 lg:order-1">
          <PolicyNav current={p.slug} />
        </div>
        <article className="order-1 max-w-[68ch] lg:order-2">
          <div className="rounded-card border-2 border-navy bg-lime p-5 shadow-hard md:p-6">
            <p className="text-[13px] font-extrabold tracking-[0.14em] uppercase">In one line</p>
            <p className="mt-2 text-[20px] leading-snug font-extrabold md:text-[22px]">{mark(p.oneLine)}</p>
          </div>
          <div className="mt-8 grid gap-8 text-[19px] leading-[1.65]">
            {p.blocks.map((b, i) => (
              <section key={i}>
                {b.heading ? <h2 className="mb-3 text-[24px] leading-tight font-extrabold">{b.heading}</h2> : null}
                {b.text ? (
                  <p className={b.placeholder ? "rounded-tile border-2 border-dashed border-navy bg-white p-4" : undefined}>{mark(b.text)}</p>
                ) : null}
                {b.list ? (
                  <ul className="grid gap-2 pl-6 marker:text-navy [list-style:disc]">
                    {b.list.map((li) => (
                      <li key={li}>{mark(li)}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 rounded-card border-2 border-navy bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[17px] font-extrabold">A question about this policy?</p>
            <div className="flex flex-wrap gap-3">
              <Button href={site.whatsappHref} variant="whatsapp" size="sm">WhatsApp us</Button>
              <Button href={site.phoneHref} variant="outline" size="sm">Call</Button>
            </div>
          </div>
        </article>
      </Container>
      <BookCTA />
    </>
  );
}
