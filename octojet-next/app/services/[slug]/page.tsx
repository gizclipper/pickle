import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allServices } from "../../content";
import { prices } from "../../prices";
import { Clients, OtherServices, PriceList, Quote, ServiceDetails, ServiceHero } from "../../sections";

// One static page per service (output: "export" builds each at build time).
export const dynamicParams = false;

// Check prices.ts at build time, so a typo stops the build instead of going live.
const known = allServices.map((s) => s.key);
for (const [key, list] of Object.entries(prices)) {
  if (!known.includes(key)) {
    throw new Error(`prices.ts: "${key}" is not a service. Use one of: ${known.join(", ")}.`);
  }
  for (const item of list.items) {
    if (!item.name?.trim() || !item.description?.trim()) {
      throw new Error(`prices.ts: every item under "${key}" needs a name and a description.`);
    }
    if (item.price !== undefined && !(Number.isFinite(item.price) && item.price >= 0)) {
      throw new Error(`prices.ts: "${item.name}" under "${key}" has a price that is not a number: ${item.price}.`);
    }
  }
}

export function generateStaticParams() {
  return allServices.map((s) => ({ slug: s.key }));
}

function find(slug: string) {
  return allServices.find((s) => s.key === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = find(slug);
  if (!s) return {};
  const title = `${s.name}: ${s.group.name.toLowerCase()} cleaning in Singapore | Octo Jet`;
  return { title, description: s.intro, openGraph: { type: "website", title, description: s.intro } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = find(slug);
  if (!s) notFound();
  const commercial = s.group.key === "commercial";
  // Sections alternate plain and tinted grounds, starting tinted after the hero.
  return (
    <>
      <ServiceHero service={s} group={s.group} />
      <PriceList service={s} list={prices[s.key]} tint />
      <ServiceDetails service={s} />
      {commercial && <Clients tint />}
      <OtherServices service={s} group={s.group} tint={!commercial} />
      <Quote service={{ group: s.group.name, name: s.name }} tint={commercial} />
    </>
  );
}
