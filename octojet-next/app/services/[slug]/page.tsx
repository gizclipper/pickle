import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allServices, movedServices, serviceHref } from "../../content";
import { getSiteContent, residentialKeys, type ResidentialKey } from "../../data";
import { ResidentialPage, residentialMeta } from "../../residential/sections";
import { Clients, Faqs, FloatingWhatsApp, OtherServices, PriceList, Quote, ServiceDetails, ServiceHero } from "../../sections";

// One static page per service (output: "export" builds each at build time), plus a redirect
// stub for each old service URL (static export can't use next.config redirects).
export const dynamicParams = false;

// Prices and FAQs come from Supabase (app/data.ts), which checks every page key at build time.
// Residential pages (app/residential) book on WhatsApp; commercial pages keep the quote form.

export function generateStaticParams() {
  return [...allServices.map((s) => ({ slug: s.key })), ...Object.keys(movedServices).map((slug) => ({ slug }))];
}

function find(slug: string) {
  return allServices.find((s) => s.key === slug);
}

const isResidential = (key: string): key is ResidentialKey => (residentialKeys as string[]).includes(key);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const moved = movedServices[slug];
  if (moved) return { title: "This page has moved | Octo Jet", robots: { index: false, follow: true } };
  const s = find(slug);
  if (!s) return {};
  if (isResidential(s.key)) {
    const { title, description } = residentialMeta(s.key);
    return { title, description, openGraph: { type: "website", title, description } };
  }
  const title = `${s.name}: ${s.group.name.toLowerCase()} cleaning in Singapore | Octo Jet`;
  return { title, description: s.intro, openGraph: { type: "website", title, description: s.intro } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const moved = movedServices[slug];
  if (moved) return <Moved to={moved} />;
  const s = find(slug);
  if (!s) notFound();
  const content = await getSiteContent();
  if (isResidential(s.key)) return <ResidentialPage serviceKey={s.key} content={content} />;

  const { prices, faqs } = content;
  const pageFaqs = faqs[s.key];
  const hasFaqs = !!pageFaqs?.length;
  // Sections alternate plain and tinted grounds, starting tinted after the hero. The FAQ, when
  // there is one, takes the ground after "More services", and the quote flips to follow it.
  return (
    <>
      <ServiceHero service={s} group={s.group} />
      <PriceList service={s} list={prices[s.key]} tint />
      <ServiceDetails service={s} />
      <Clients tint />
      <OtherServices service={s} group={s.group} tint={false} />
      <Faqs faqs={pageFaqs} service={s} tint />
      <Quote service={{ group: s.group.name, name: s.name }} tint={!hasFaqs} />
      <FloatingWhatsApp />
    </>
  );
}

/** An old service URL: send visitors on at once, and tell search engines where it went. */
function Moved({ to }: { to: string }) {
  const href = serviceHref(to);
  const name = allServices.find((s) => s.key === to)!.name;
  return (
    <section className="section">
      {/* React hoists these into <head>. */}
      <meta httpEquiv="refresh" content={`0; url=${href}`} />
      <link rel="canonical" href={href} />
      <div className="container">
        <h1 className="heading-1">This page has moved</h1>
        <p className="lead">
          It&rsquo;s now <a href={href}>{name}</a>.
        </p>
      </div>
    </section>
  );
}
