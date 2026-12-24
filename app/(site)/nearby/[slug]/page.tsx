import { publicMetadata } from "@/lib/public-metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { destinations } from "@/content/destinations";
import { Container, PageHero } from "@/components/Section";
import { DestinationCard } from "@/components/Cards";
import { Button } from "@/components/Button";
import { whatsappLink } from "@/lib/whatsapp";

export const dynamicParams = false;
export const generateStaticParams = () => destinations.map(({ id }) => ({ slug: id }));

async function destinationFor(params: PageProps<"/nearby/[slug]">["params"]) {
  const { slug } = await params;
  return destinations.find((place) => place.id === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/nearby/[slug]">): Promise<Metadata> {
  const place = await destinationFor(params);
  return publicMetadata(`/nearby/${place.id}/`, { title: place.name, description: `${place.name} is ${place.km} km by road from Joy n Joyy Water Park. ${place.note ?? ""}.` });
}

export default async function DestinationPage({ params }: PageProps<"/nearby/[slug]">) {
  const place = await destinationFor(params);
  const others = destinations.filter((d) => d.id !== place.id)
    .sort((a, b) => Math.abs(a.km - place.km) - Math.abs(b.km - place.km)).slice(0, 3);
  return (
    <>
      <PageHero edition="coast" title={place.name} photo={place.photo} photoAlt={place.name} line={`${place.km} km by road from the park. ${place.note ?? ""}.`}
        crumbs={[{ label: "Nearby places", href: "/nearby/" }, { label: place.name }]}>
        <Button href={whatsappLink("Custom trip enquiry", { Destination: place.name })}>Ask about visiting</Button>
      </PageHero>
      <Container className="py-12 md:py-16">
        <h2 className="font-splash text-3xl">More places to visit</h2>
        <p className="mt-2 text-slate">Distances are measured from the water park.</p>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((d) => <li key={d.id}><DestinationCard d={d} /></li>)}
        </ul>
        <Button href="/nearby/" variant="outline" className="mt-6">All nearby places</Button>
      </Container>
    </>
  );
}
