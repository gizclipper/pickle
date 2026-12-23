// The residential service page: one set of sections shared by all 8 pages (requirements 5.3).
// A page's copy comes from its config (config/<key>.ts), its prices and FAQs from Supabase
// (app/data.ts), and its policies from policies.ts.

import type { ReactNode } from "react";
import { allServices, serviceHref, type Service } from "../content";
import type { Faq, FaqBlock, ResidentialKey, SiteContent } from "../data";
import { approved } from "../owner-approvals";
import { Faqs, FloatingWhatsApp, Icon, Img, moreItem, phoneLimitFor, SectionHead, ShowMore, TrustList, WhatsAppLogo } from "../sections";
import { Badge, Button } from "../ui";
import { configs } from "./config";
import { money } from "./format";
import { blockText, cancellationHousekeeping, cancellationStandard, damageClaims, minimum, promises, springVsRegular, type PolicyTable } from "./policies";
import { HomeSizeTable } from "./pricing/home-size-table";
import { HourlyPlans } from "./pricing/hourly-plans";
import { ItemSizeCards } from "./pricing/item-size-cards";
import type { SizeCard } from "./pricing/options";
import { PerPiece } from "./pricing/per-piece";
import type { Item, ResidentialConfig, Section } from "./types";
import { waLink } from "./whatsapp";
import { OpenFaqOnHash } from "./open-faq";
import "./residential.css";

/** On phones, long lists show this many items, then a "Show more" button. */
const PHONE = { list: 5, faqs: 6 };

/* ---------------------------------------------------------------- prices: "From $49" for the hero and sticky bar */
function fromPrice(key: ResidentialKey, content: SiteContent): string {
  if (key === "housekeeping") {
    const perHour = Math.min(...content.residential.housekeeping.filter((r) => r.plan === "regular").map((r) => r.price / r.hours));
    return `From ${money(Math.round(perHour * 100) / 100)} an hour`;
  }
  const rows = content.residential[key] as { price?: number }[];
  const prices = rows.map((r) => r.price).filter((p): p is number => p !== undefined);
  return `From ${money(Math.min(...prices))}`;
}

/** The size cards for mattress, sofa and carpet, from their tables. */
function sizeCards(key: ResidentialKey, content: SiteContent): SizeCard[] {
  const r = content.residential;
  switch (key) {
    case "mattress-cleaning":
      return r["mattress-cleaning"].map((m) => ({ ...m, quoteLine: "Mattress size:" }));
    case "sofa-cleaning":
      // Priced by seats (Dec 2026): the label says it all; the quote row adds its note.
      return r["sofa-cleaning"].map((s) => ({
        label: s.label,
        spec: s.seats,
        minutes: s.minutes,
        price: s.price,
        quote: s.quote,
        quoteLine: "Sofa (seats and shape):",
      }));
    case "carpet-cleaning":
      return r["carpet-cleaning"].map((c) => ({
        label: c.label,
        spec: c.maxDimensions,
        minutes: c.minutes,
        price: c.price,
        quote: c.quote,
        quoteLine: /wall/i.test(c.label) ? "Room size (length × width, in metres):" : "Carpet size (length × width, in cm):",
      }));
    default:
      return [];
  }
}

/** Upholstery pages show the $80 minimum beside the "From" price and in the bottom bar. */
const hasMinimum = (key: ResidentialKey) => minimum.appliesTo.includes(key);

/* ---------------------------------------------------------------- hero */
function Hero({ config, service, from, wa }: { config: ResidentialConfig; service: Service; from: string; wa: string }) {
  return (
    <section className="hero hero--service hero--res" aria-labelledby="hero-h">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/#residential">Residential</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{service.name}</span>
        </nav>
        <div className="hero__grid">
          <div className="hero__text">
            <Badge icon={<Icon name={service.icon} size={14} />}>{config.hero.eyebrow}</Badge>
            <h1 id="hero-h" className="display-l r-hero__h1">
              {config.hero.headline} <em>{config.hero.emphasis}</em>
            </h1>
            <p className="r-hero__from">
              <strong>{from}</strong> · {hasMinimum(config.key) ? `${minimum.short} · ` : ""}{config.hero.fromLabel}
            </p>
            <div className="btn-row">
              <Button href="#prices">See prices<Icon name="arrow" size={18} /></Button>
              <Button variant="outline" href={wa} external icon={<WhatsAppLogo />}><span className="r-hide-phone">Book on </span>WhatsApp</Button>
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
  );
}

function Strip({ items }: { items: ResidentialConfig["strip"] }) {
  return (
    <section className="r-strip" aria-label="At a glance">
      <ul className="container r-strip__list r-scroll">
        {items.map((s) => (
          <li key={s.title}>
            <span className="r-icon"><Icon name={s.icon} size={20} /></span>
            <span><strong>{s.title}</strong> {s.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------------------------------------- prices */
function Prices({ config, service, content, tint }: { config: ResidentialConfig; service: Service; content: SiteContent; tint: boolean }) {
  const key = config.key;
  const p = config.pricing;
  const addons = content.addons[key];
  let body: ReactNode;
  switch (p.component) {
    case "HomeSizeTable":
      body = <HomeSizeTable rows={content.residential[key as "spring-cleaning"]} addons={addons} service={service.name.toLowerCase()} move={key === "move-in-out-cleaning"} />;
      break;
    case "ItemSizeCards":
      body = (
        <ItemSizeCards cards={sizeCards(key, content)} addons={addons} service={service.name.toLowerCase()} />
      );
      break;
    case "PerPiece":
      body = <PerPiece rows={content.residential["curtain-blind-cleaning"]} service={service.name.toLowerCase()} />;
      break;
    case "HourlyPlans":
      body = <HourlyPlans rows={content.residential.housekeeping} />;
      break;
  }
  return (
    <Ground id="prices" tint={tint} label="prices-h">
      <SectionHead id="prices-h" eyebrow="Prices" title={p.title} lead={p.lead} />
      {p.method && (
        <div className="r-method">
          <span className="r-icon"><Icon name="sparkles" size={20} /></span>
          <p><strong>{p.method.title}.</strong> {p.method.text}</p>
        </div>
      )}
      {body}
    </Ground>
  );
}

/* ---------------------------------------------------------------- the config's sections */
function Ground({ id, tint, label, children }: { id?: string; tint: boolean; label: string; children: ReactNode }) {
  return (
    <section className={`section ${tint ? "section--tint" : ""}`} id={id} aria-labelledby={label}>
      <div className="container">{children}</div>
    </section>
  );
}

function Checklist({ items, limit }: { items: string[]; limit?: number }) {
  return (
    <ul className="checklist">
      {items.map((i, n) => (
        <li key={i} className={moreItem(n, limit)}>
          <span className="checklist__tick"><Icon name="check" size={16} /></span>
          {i}
        </li>
      ))}
    </ul>
  );
}

function ConfigSection({ section, current, tint, n }: { section: Section; current: ResidentialKey; tint: boolean; n: number }) {
  const id = `s${n}-h`;
  switch (section.kind) {
    case "whyClean":
      return (
        <Ground tint={tint} label={id}>
          <SectionHead id={id} eyebrow="Why clean it" title={section.title} lead={section.lead} />
          <ul className="r-chips">{section.chips.map((c) => <li key={c}>{c}</li>)}</ul>
          <div className="r-grid r-grid--3 r-scroll">
            {section.cards.map((c) => (
              <article key={c.title} className="oj-card">
                <div className="oj-card__icon"><Icon name="check" /></div>
                <h3 className="oj-card__title">{c.title}</h3>
                <p className="oj-card__text">{c.text}</p>
              </article>
            ))}
          </div>
        </Ground>
      );
    case "process":
      return (
        <Ground tint={tint} label={id}>
          <SectionHead id={id} eyebrow="How we clean" title="What happens on the day" lead="We bring the machines and cleaning products." />
          <StepCards items={section.items} />
        </Ground>
      );
    case "siblings":
      return (
        <Ground tint={tint} label={id}>
          <SectionHead id={id} eyebrow={section.eyebrow} title={section.title} lead={section.lead} />
          <div className={`r-grid ${section.items.length === 4 ? "r-grid--4" : "r-grid--3"} r-scroll`}>
            {section.items.map((s) => {
              const svc = allServices.find((x) => x.key === s.key)!;
              const here = s.key === current;
              return (
                <article key={s.key} className={`oj-card ${here ? "r-sibling--here" : "oj-card--link"}`} aria-current={here ? "page" : undefined}>
                  <div className="oj-card__icon"><Icon name={s.icon} /></div>
                  <h3 className="oj-card__title">{svc.name}</h3>
                  <p className="oj-card__text">{s.text}</p>
                  {here ? (
                    <span className="r-sibling__here">You&rsquo;re on this page</span>
                  ) : (
                    <a className="oj-card__link" href={serviceHref(s.key)}>See {svc.name.toLowerCase()} →</a>
                  )}
                </article>
              );
            })}
          </div>
        </Ground>
      );
    case "included": {
      if (section.hidden) return null;
      const rooms = section.rooms.filter((r) => !r.strip);
      const strips = section.rooms.filter((r) => r.strip);
      const cols = rooms.length === 3 ? "r-grid--3" : rooms.length > 4 ? "r-grid--3" : "r-grid--4";
      return (
        <Ground tint={tint} label={id}>
          <SectionHead id={id} eyebrow={section.eyebrow} title={section.title} lead={section.lead} />
          <div className={section.accordion ? "r-included r-included--accordion" : "r-included"}>
            <div className={`r-grid ${cols}`}>
              {rooms.map((r) =>
                r.note ? (
                  <div key={r.title} className="r-panel r-panel--note">
                    <h3 className="r-panel__title">{r.title}</h3>
                    {r.items.map((t) => <p key={t}>{t}</p>)}
                  </div>
                ) : (
                  <div key={r.title} className="r-panel">
                    <h3 className="r-panel__title">{r.title}</h3>
                    <Checklist items={r.items} />
                  </div>
                ),
              )}
            </div>
            {strips.map((r) => (
              <div key={r.title} className="r-panel r-panel--strip">
                <h3 className="r-panel__title">{r.title}</h3>
                <Checklist items={r.items} />
              </div>
            ))}
          </div>
          {/* Phones: the same rooms as rows that open on tap, the first one open. */}
          {section.accordion && (
            <div className="r-accordion">
              {section.rooms.map((r, i) => (
                <details key={r.title} className="faq" open={i === 0}>
                  <summary className="faq__q">
                    <span>{r.title}</span>
                    <span className="faq__icon" aria-hidden="true" />
                  </summary>
                  <div className="faq__a"><Checklist items={r.items} /></div>
                </details>
              ))}
            </div>
          )}
          {section.extras && <ul className="r-extras">{section.extras.map((e) => <li key={e}>{e}</li>)}</ul>}
        </Ground>
      );
    }
    case "notIncluded": {
      const limit = phoneLimitFor(section.items.length, PHONE.list);
      return (
        <Ground tint={tint} label={id}>
          <SectionHead id={id} eyebrow="Not included" title="What we don't do" lead="So nobody is surprised on the day." />
          <ShowMore id={`more-${n}`} hidden={limit === undefined ? 0 : section.items.length - limit} label={`Show all ${section.items.length}`}>
            <ul className="r-xlist">
              {section.items.map((i, k) => (
                <li key={i.text} className={moreItem(k, limit)}>
                  <span className="r-xlist__x"><Icon name="x" size={14} /></span>
                  <span>{i.text}{i.note && <small>{i.note}</small>}</span>
                </li>
              ))}
            </ul>
          </ShowMore>
          {section.link && <p className="r-help"><a href={section.link.href}>{section.link.label} →</a></p>}
        </Ground>
      );
    }
    case "prep": {
      const limit = phoneLimitFor(section.items.length, PHONE.list);
      return (
        <Ground id="before" tint={tint} label={id}>
          <SectionHead id={id} eyebrow="Before we come" title="What to have ready" lead={section.lead} />
          <ShowMore id={`more-${n}`} hidden={limit === undefined ? 0 : section.items.length - limit} label={`Show all ${section.items.length}`}>
            <div className="r-panel r-panel--wide"><Checklist items={section.items} limit={limit} /></div>
          </ShowMore>
        </Ground>
      );
    }
    case "prepKit":
      return (
        <Ground id="before" tint={tint} label={id}>
          <SectionHead id={id} eyebrow="Before we come" title="Your cleaner uses your tools" lead={section.lead} />
          <ul className="r-grid r-grid--3 r-kit">
            {section.items.map((k) => (
              <li key={k.title} className="r-panel">
                <span className="checklist__tick"><Icon name="check" size={16} /></span>
                <span><strong>{k.title}</strong> {k.text}</span>
              </li>
            ))}
          </ul>
        </Ground>
      );
  }
}

/** Steps as white cards in a row on desktop; a numbered list on phones (residential.css). */
function StepCards({ items }: { items: Item[] }) {
  return (
    <ol className="steps r-steps">
      {items.map((s, i) => (
        <li key={s.title}>
          <span className="steps__num">{i + 1}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ---------------------------------------------------------------- booking steps, promise, trust (5.4, 5.6, D11) */
function BookingSteps({ config, tint }: { config: ResidentialConfig; tint: boolean }) {
  const upholstery = hasMinimum(config.key);
  const items: Item[] = [
    { title: "WhatsApp us", text: `Tap Book, then add ${upholstery ? "how many, " : ""}your postal code and date.` },
    { title: "Pay to confirm", text: "We confirm your slot, then you pay by PayNow." },
    config.arrival,
    { title: "Final check", text: "We go over the result with you before we leave." },
  ];
  return (
    <Ground tint={tint} label="how-h">
      <SectionHead id="how-h" eyebrow="How it works" title="How booking works" />
      <StepCards items={items} />
    </Ground>
  );
}

function Promises({ config, tint }: { config: ResidentialConfig; tint: boolean }) {
  // "Insured" waits for the owners to confirm the cover (owner-approvals.ts).
  const cards = config.promise.filter((k) => k !== "insured" || approved.insured);
  return (
    <Ground tint={tint} label="promise-h">
      <SectionHead id="promise-h" eyebrow="Our promise" title="What you can count on" />
      <div className={`r-grid r-grid--${cards.length} r-promise`}>
        {cards.map((k) => {
          const p = promises[k];
          return (
            <article key={k} className="oj-card">
              <div className="oj-card__icon"><Icon name={p.icon} /></div>
              <h3 className="oj-card__title">{p.title}</h3>
              <p className="oj-card__text">{p.text}</p>
              {p.link && <a className="oj-card__link r-promise__link" href={p.link.href}>{p.link.label} →</a>}
            </article>
          );
        })}
      </div>
    </Ground>
  );
}

function Trust({ tint }: { tint: boolean }) {
  return (
    <section className={`section ${tint ? "section--tint" : ""}`} aria-labelledby="trust-h">
      <div className="container">
        <div className="about">
          <span className="bubble bubble--aqua" style={{ width: 140, height: 140, left: -56, bottom: -64 }} aria-hidden="true" />
          <div className="about__text">
            <p className="label eyebrow eyebrow--light">Why Octo Jet</p>
            <h2 id="trust-h" className="heading-2">{approved.insured ? "Insured cleaning teams, anywhere in Singapore." : "Cleaning teams you can book anywhere in Singapore."}</h2>
          </div>
          <TrustList />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- FAQ blocks, from policies.ts */
function PolicyTableView({ table }: { table: PolicyTable }) {
  return (
    <div className="r-policy">
      <table>
        <caption className="sr-only">{table.caption}</caption>
        <thead>
          <tr>{table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((r) => (
            <tr key={r[0]}>
              <th scope="row">{r[0]}</th>
              {r.slice(1).map((c, i) => <td key={i}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const faqBlockViews: Record<FaqBlock, ReactNode> = {
  cancellation_standard: <PolicyTableView table={cancellationStandard} />,
  cancellation_housekeeping: <PolicyTableView table={cancellationHousekeeping} />,
  spring_vs_regular: <PolicyTableView table={springVsRegular} />,
  damage_claims: (
    <ul className="r-claims">
      {damageClaims.options.map((o) => (
        <li key={o.title}><strong>{o.title}:</strong> {o.text}</li>
      ))}
    </ul>
  ),
};

/** FAQPage structured data from the same rows, blocks flattened to plain sentences. */
function FaqJsonLd({ faqs }: { faqs: Faq[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: [f.answer, f.block ? blockText(f.block) : ""].filter(Boolean).join(" ") },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/* ---------------------------------------------------------------- final call to action and sticky bar */
// id="quote": the header's "Contact" link land here on residential pages.
function Final({ config, wa, tint }: { config: ResidentialConfig; wa: string; tint: boolean }) {
  return (
    <section className={`section ${tint ? "section--tint" : ""}`} id="quote" aria-labelledby="final-h">
      <div className="container">
        <div className="r-final">
          <span className="bubble bubble--soft" style={{ width: 160, height: 160, right: -48, top: -64 }} aria-hidden="true" />
          <div className="r-final__text">
            <h2 id="final-h" className="heading-1">{config.final.title}</h2>
            <p>{config.final.text}</p>
          </div>
          <Button href={wa} external icon={<WhatsAppLogo />}>Book on WhatsApp</Button>
        </div>
      </div>
    </section>
  );
}

/** Phones: the page's starting price and the general booking message (blanks for size or hours). */
function StickyBar({ config, from, wa }: { config: ResidentialConfig; from: string; wa: string }) {
  return (
    <div className="r-sticky" role="region" aria-label="Book">
      <span className="r-sticky__text">
        <strong>{from}</strong>
        <small>{hasMinimum(config.key) ? minimum.short : config.stickyLine}</small>
      </span>
      <Button href={wa} external size="sm">Book on WhatsApp</Button>
    </div>
  );
}

/* ---------------------------------------------------------------- the page */
export function ResidentialPage({ serviceKey, content }: { serviceKey: ResidentialKey; content: SiteContent }) {
  const config = configs[serviceKey];
  const service = allServices.find((s) => s.key === serviceKey)!;
  const from = fromPrice(serviceKey, content);
  const wa = waLink(config.waGeneric);
  const faqs = content.faqs[serviceKey] ?? [];

  // Grounds alternate after the hero: strip, then tinted prices, plain, tinted, ...
  const blocks: ((tint: boolean) => ReactNode)[] = [
    (t) => <Prices key="prices" config={config} service={service} content={content} tint={t} />,
    ...config.sections.map((s, i) => (t: boolean) => <ConfigSection key={`s${i}`} section={s} current={serviceKey} tint={t} n={i} />),
    (t) => <BookingSteps key="how" config={config} tint={t} />,
    (t) => <Promises key="promise" config={config} tint={t} />,
    (t) => <Trust key="trust" tint={t} />,
    (t) => <Faqs key="faq" faqs={faqs} service={service} tint={t} blocks={faqBlockViews} openFirst whatsapp={wa} phoneLimit={PHONE.faqs} />,
    (t) => <Final key="final" config={config} wa={wa} tint={t} />,
  ];

  return (
    <div className="r-page">
      <Hero config={config} service={service} from={from} wa={wa} />
      <Strip items={config.strip} />
      {blocks.map((b, i) => b(i % 2 === 0))}
      <StickyBar config={config} from={from} wa={wa} />
      <FloatingWhatsApp href={wa} className="wa-float--residential" />
      <OpenFaqOnHash />
      {faqs.length > 0 && <FaqJsonLd faqs={faqs} />}
    </div>
  );
}

export const residentialMeta = (key: ResidentialKey) => configs[key].meta;
