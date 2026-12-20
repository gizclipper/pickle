import { CampaignPromos } from "./campaign-ui";
import { getSiteContent } from "./data";
import { About, Clients, Faqs, FloatingWhatsApp, Hero, Quote, Services, Work } from "./sections";

// Home: hero · the running campaign's promotion, if any · services (residential and commercial
// cards, each linking to its page) · the outlets we clean for · about (trust points) · work (crew
// photos) · FAQ, if any · quote. Campaigns and FAQs come from Supabase (app/data.ts). The header,
// footer come from the layout.
export default async function Home() {
  const { faqs } = await getSiteContent();
  const home = faqs[""];
  // Sections alternate plain and tinted grounds: Work is tinted, so the FAQ is plain and the
  // quote, after it, tinted. Without FAQs the quote stays plain.
  return (
    <>
      <Hero />
      <CampaignPromos />
      <Services />
      <Clients />
      <About />
      <Work />
      <Faqs faqs={home} />
      <Quote tint={!!home?.length} />
      <FloatingWhatsApp />
    </>
  );
}
