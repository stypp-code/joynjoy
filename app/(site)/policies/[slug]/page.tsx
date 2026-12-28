import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, PageHero } from "@/components/Section";
import { PolicyNav } from "@/components/PolicyNav";
import { Button } from "@/components/Button";
import { PolicyBody } from "@/components/PolicyBody";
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
  return publicMetadata(`/policies/${slug}/`, { title: p.search?.title ?? p.title, description: p.search?.description ?? p.oneLine });
}

export default async function PolicyPage({ params }: PageProps<"/policies/[slug]">) {
  const { slug } = await params;
  const p = policyBySlug(slug);
  if (!p) notFound();
  return (
    <>
      <PageHero edition="policy" title={p.title} line={p.text ? p.text.tagline : "Visitor guidance from Joy N Joyy Water Park."} crumbs={[{ label: "Policies", href: "/policies/" }, { label: p.title }]} />
      <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-[300px_1fr]">
        <div className="order-2 lg:order-1">
          <PolicyNav current={p.slug} />
        </div>
        <article className="order-1 max-w-[68ch] min-w-0 lg:order-2">
          <div className="rounded-card bg-teal/20 p-5 md:p-6">
            <p className="text-[14px] font-extrabold tracking-[0.14em] uppercase">In one line</p>
            <p className="mt-2 text-[20px] leading-snug font-extrabold md:text-[22px]">{p.oneLine}</p>
          </div>
          {p.text ? (
            <div className="mt-8">
              {p.effective ? (
                <p className="mb-4 text-[16px]">
                  Effective date: <time dateTime={p.effective.day}>{p.effective.label}</time>
                </p>
              ) : null}
              <p className="mb-6 text-[17px] leading-[1.6] font-bold md:text-[19px]">{p.text.intro}</p>
              <PolicyBody lines={p.text.body} />
            </div>
          ) : (
            <div className="mt-8 grid gap-8 text-[16px] leading-[1.6] md:text-[18px]">
              {(p.blocks ?? []).map((b, i) => (
                <section key={i}>
                  {b.heading ? <h2 className="mb-3 font-splash text-[26px] leading-tight uppercase">{b.heading}</h2> : null}
                  {b.list ? (
                    <ul className="grid gap-2 pl-6 marker:text-teal [list-style:disc]">
                      {b.list.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  ) : null}
                  {b.text ? <p className={b.list ? "mt-3" : undefined}>{b.text}</p> : null}
                </section>
              ))}
            </div>
          )}
          <div className="mt-10 flex flex-col gap-3 rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)] sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[17px] font-extrabold">A question about this policy?</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href={site.phoneHref} variant="outline" size="sm">
                Call
              </Button>
            </div>
          </div>
        </article>
      </Container>
    </>
  );
}
