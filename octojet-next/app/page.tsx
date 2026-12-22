import { CampaignPromos } from "./campaign-ui";
import { About, Clients, FloatingWhatsApp, Hero, Quote, Services, Work } from "./sections";

// Home: hero · the running campaign's promotion, if any · services (residential and commercial
// cards, each linking to its page) · the outlets we clean for · about (trust points) · work (crew
// photos) · quote. Campaigns come from Supabase (app/data.ts). The header and footer come from
// the layout. The general FAQ section was removed (Dec 2026); service pages keep their FAQs.
export default function Home() {
  // Sections alternate plain and tinted grounds: Work is tinted, so the quote is plain.
  return (
    <>
      <Hero />
      <CampaignPromos />
      <Services />
      <Clients />
      <About />
      <Work />
      <Quote />
      <FloatingWhatsApp />
    </>
  );
}
