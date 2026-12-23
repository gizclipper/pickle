// The commercial cleaning page (/services/commercial-cleaning): one page for offices, shops,
// restaurants, warehouses, malls and events (WEBSITE_CHANGE_LIST.md, A11). Wording from the
// owners' reference page, commercial-cleaning.html. No prices and nothing about contract length:
// every place is quoted. FAQs come from Supabase like every other page.

import type { Faq } from "./data";
import { steps, type Service, type ServiceGroup } from "./content";
import { approved } from "./owner-approvals";
import { BookNow, Clients, Faqs, FloatingWhatsApp, Icon, Img, Quote, SectionHead, type IconKey } from "./sections";
import { Badge } from "./ui";

const places: { icon: IconKey; title: string; text: string }[] = [
  { icon: "building", title: "Offices", text: "Desks, meeting rooms, pantries and toilets." },
  { icon: "cart", title: "Shops and supermarkets", text: "Shop floors, aisles, counters and glass." },
  { icon: "utensils", title: "Restaurants and F&B", text: "Kitchens, equipment, hoods and dining areas." },
  { icon: "box", title: "Warehouses and malls", text: "Large floors, common areas and loading areas." },
  { icon: "calendar", title: "Events", text: "Venues cleaned before the doors open and after the last guest." },
];

// Waits for the owners (owner-approvals.ts: commercialTasks).
const tasks = [
  { title: "All areas", items: ["Floors vacuumed and mopped", "Surfaces dusted and wiped", "Glass doors and partitions wiped", "Bins emptied", "Door handles and switches wiped"] },
  { title: "Toilets", items: ["Toilet bowls and urinals", "Sinks, taps and mirrors", "Floors washed", "Bins emptied"] },
  { title: "Pantry", items: ["Counters and sink", "Tables and chairs", "Outside of appliances", "Floor mopped"] },
  { title: "F&B kitchens", items: ["Kitchen equipment", "Hoods and exhausts", "Worktops and sinks", "Floors degreased"] },
];

export function CommercialPage({ service, group, faqs }: { service: Service; group: ServiceGroup; faqs?: Faq[] }) {
  // Grounds alternate after the hero, tinted first; sections that are hidden don't count.
  const shown = { tasks: approved.commercialTasks, clients: approved.clientLogos, faq: !!faqs?.length };
  const order = ["places", ...(shown.tasks ? ["tasks"] : []), "how", ...(shown.clients ? ["clients"] : []), ...(shown.faq ? ["faq"] : []), "quote"];
  const tint = (name: string) => order.indexOf(name) % 2 === 0;
  return (
    <>
      <section className="hero hero--service" aria-labelledby="hero-h">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <a href={`/#${group.key}`}>{group.name}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.name}</span>
          </nav>
          <div className="hero__grid">
            <div className="hero__text">
              <Badge icon={<Icon name={service.icon} size={14} />}>Commercial cleaning</Badge>
              <h1 id="hero-h" className="display-l c-hero__h1">
                Commercial cleaning in Singapore, <em>around your opening hours.</em>
              </h1>
              <p className="body-l muted">{service.intro}</p>
              <div className="btn-row">
                <BookNow />
              </div>
            </div>
            <div className="hero__media">
              <span className="bubble" style={{ width: 120, height: 120, left: -36, bottom: -28 }} aria-hidden="true" />
              <span className="bubble bubble--aqua" style={{ width: 28, height: 28, left: 72, bottom: 92 }} aria-hidden="true" />
              <Img photo={service.photo} sizes="(max-width: 1023px) 100vw, 560px" eager />
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${tint("places") ? "section--tint" : ""}`} aria-labelledby="places-h">
        <div className="container">
          <SectionHead id="places-h" eyebrow="Where we clean" title="Offices, shops, kitchens and more" />
          <div className="c-places">
            {places.map((p) => (
              <article key={p.title} className="oj-card">
                <div className="oj-card__icon"><Icon name={p.icon} /></div>
                <h3 className="oj-card__title">{p.title}</h3>
                <p className="oj-card__text">{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {approved.commercialTasks && (
        <section className={`section ${tint("tasks") ? "section--tint" : ""}`} aria-labelledby="tasks-h">
          <div className="container">
            <SectionHead
              id="tasks-h"
              eyebrow="What we clean"
              title="What we usually clean"
              lead="These are the usual tasks. Every place is different, so tell us what you need and we'll build the quote around it."
            />
            <div className="c-tasks">
              {tasks.map((t) => (
                <div key={t.title} className="details__card">
                  <h3 className="heading-3">{t.title}</h3>
                  <ul className="checklist">
                    {t.items.map((i) => (
                      <li key={i}><span className="checklist__tick"><Icon name="check" size={16} /></span>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="price-note small muted">
              <strong>Need something else?</strong> Carpets, sofas and chairs, curtains and blinds, a one-off deep clean, or anything not listed here. Just ask.
            </p>
          </div>
        </section>
      )}

      <section className={`section ${tint("how") ? "section--tint" : ""}`} aria-labelledby="how-h">
        <div className="container">
          <SectionHead id="how-h" eyebrow="How it works" title="How it works" />
          <ol className="steps c-steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="steps__num">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Clients tint={tint("clients")} />
      <Faqs faqs={faqs} service={service} tint={tint("faq")} />
      <Quote service={{ group: group.name, name: service.name }} tint={tint("quote")} />
      <FloatingWhatsApp />
    </>
  );
}
