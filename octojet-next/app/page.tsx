import { About, Faq, Footer, Hero, Nav, Quote, Services, Work } from "./sections";

// Plan (tasteskill, service): hero (photo) · services (peek-list, a crew photo per row) ·
// about (word-highlight statement) · work (four crew photos on the surface band, then the clients) ·
// faq (open answers) · quote (the form beside a crew photo) · footer.closing (close-photo, columns).
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Services />
        <About />
        <Work />
        <Faq />
        <Quote />
      </main>
      <Footer />
    </>
  );
}
