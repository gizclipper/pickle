import { CampaignPromos } from "./campaign-ui";
import { About, Clients, Hero, Quote, Services, Work } from "./sections";

// Home: hero · the running campaign's promotion, if any (campaigns.ts) · services (residential and commercial cards, each linking to its page) · the
// outlets we clean for · about (trust points) · work (crew photos) · quote. The header, footer
// and floating WhatsApp button come from the layout.
export default function Home() {
  return (
    <>
      <Hero />
      <CampaignPromos />
      <Services />
      <Clients />
      <About />
      <Work />
      <Quote />
    </>
  );
}
