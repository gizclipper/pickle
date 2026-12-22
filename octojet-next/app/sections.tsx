import type { ReactNode } from "react";
import { clients, contact, serviceGroups, serviceHref, steps, trust, work, type IconName, type Photo, type Service, type ServiceGroup } from "./content";
import { CampaignHeroCopy, CampaignHeroImages } from "./campaign-ui";
import type { Faq, FaqBlock, PriceItem, ServicePrices } from "./data";
import HeaderBook from "./header-book";
import MobileMenu from "./mobile-menu";
import { Badge, Button, ServiceCard, TextField } from "./ui";

export const PRIMARY = "Get a free quote";

// Page links point at the home page ("/#…") so they work from the service pages too. Every page
// ends with the quote form, so "#quote" stays on the page.
const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Our work", href: "/#work" },
  { label: "Contact", href: "#quote" },
];

/* ---------------------------------------------------------------- icons */
// Rounded 2px-stroke line icons (Lucide), as the design system asks.
type ExtraIcon = "shield" | "clock" | "pin" | "phone" | "mail" | "arrow" | "check" | "tag" | "wrench" | "repeat" | "x" | "plug";
export type IconKey = IconName | ExtraIcon;

const PATHS: Record<IconKey, ReactNode> = {
  home: (<><path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M9 22V12h6v10" /></>),
  sofa: (<><path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" /><path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /><path d="M4 18v2M20 18v2M12 4v9" /></>),
  sparkles: (<><path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z" /><path d="M20 3v4M22 5h-4" /></>),
  curtain: (<><path d="M3 3h18" /><path d="M5 3c0 6 1 12 3 18H4" /><path d="M19 3c0 6-1 12-3 18h4" /><path d="M9 3c0 4 .5 8 2 12M15 3c0 4-.5 8-2 12" /></>),
  carpet: (<><rect x="5" y="4" width="14" height="16" rx="1.5" /><rect x="8.5" y="7.5" width="7" height="9" rx="1" /><path d="M7 2v2M10 2v2M14 2v2M17 2v2M7 20v2M10 20v2M14 20v2M17 20v2" /></>),
  box: (<><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /><path d="M12 22V12" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="m7.5 4.27 9 5.15" /></>),
  hammer: (<><path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9" /><path d="m18 15 4-4" /><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" /></>),
  bed: (<><path d="M2 4v16" /><path d="M2 8h18a2 2 0 0 1 2 2v10" /><path d="M2 17h20" /><path d="M6 8v9" /></>),
  utensils: (<><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></>),
  cart: (<><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></>),
  building: (<><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" /><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" /><path d="M10 6h4M10 10h4M10 14h4M10 18h4" /></>),
  calendar: (<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="m9 16 2 2 4-4" /></>),
  shield: (<><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></>),
  clock: (<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>),
  pin: (<><path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>),
  phone: (<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />),
  mail: (<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>),
  arrow: (<path d="M5 12h14M13 6l6 6-6 6" />),
  check: (<path d="M20 6 9 17l-5-5" />),
  tag: (<><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" /><circle cx="7.5" cy="7.5" r="1" /></>),
  wrench: (<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />),
  repeat: (<><path d="m17 2 4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14" /><path d="m7 22-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" /></>),
  x: (<path d="M18 6 6 18M6 6l12 12" />),
  plug: (<><path d="M12 22v-5" /><path d="M9 8V2M15 8V2" /><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" /></>),
};

export function Icon({ name, size = 24 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}

function Chevron() {
  return (
    <svg className="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

// The official WhatsApp logo (green), kept from the old icon kit.
export function WhatsAppLogo({ size = 20 }: { size?: number }) {
  return <img src="/img/whatsapp.svg" alt="" width={size} height={size} className="wa-logo" />;
}

/* The phone number with the WhatsApp logo, opening a WhatsApp chat. Used in the footer. */
function WhatsAppNumber({ className }: { className?: string }) {
  return (
    <a className={`wa-number ${className ?? ""}`} href={contact.whatsapp} target="_blank" rel="noopener" aria-label={`WhatsApp ${contact.phoneDisplay}`}>
      <WhatsAppLogo />
      <span>{contact.phoneDisplay}</span>
    </a>
  );
}

function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <a className={footer ? "logo logo--footer" : "logo"} href="/" aria-label="Octo Jet home">
      <img src="/img/octojet-logo.png" alt="Octo Jet" width={190} height={30} />
    </a>
  );
}

export function SectionHead({ id, eyebrow, title, lead }: { id: string; eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="section-head">
      <p className="label eyebrow">{eyebrow}</p>
      <h2 id={id} className="heading-1">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export function Img({ photo, sizes, eager = false, className }: { photo: Photo; sizes: string; eager?: boolean; className?: string }) {
  return (
    <img
      className={className}
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.w}
      height={photo.h}
      alt={photo.alt}
      style={{ objectPosition: photo.pos }}
      {...(eager ? { fetchPriority: "high" as const } : { loading: "lazy" as const, decoding: "async" as const })}
    />
  );
}

/* ---------------------------------------------------------------- header, with the services drop-down */
export function Nav() {
  return (
    <header className="nav">
      <div className="container nav__bar">
        <a className="skip-link" href="#main">Skip to content</a>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item nav__item--menu">
            <a className="nav__link" href="/#services" aria-haspopup="true">Services <Chevron /></a>
            <div className="nav__menu">
              <div className="nav__menu-inner">
                {serviceGroups.map((g) => (
                  <div key={g.key} className="nav__menu-col">
                    <p className="label nav__menu-label">{g.name}</p>
                    <ul>
                      {g.services.map((s) => (
                        <li key={s.key}>
                          <a href={serviceHref(s.key)}>
                            <span className="nav__menu-icon"><Icon name={s.icon} size={18} /></span>
                            <span>
                              <strong>{s.name}</strong>
                              <small>{s.line}</small>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {NAV_LINKS.map((l) => (
            <a key={l.href} className="nav__link" href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="nav__actions">
          <HeaderBook />
          <Button variant="secondary" size="sm" href="#quote" className="nav__cta">{PRIMARY}</Button>
          <MobileMenu
            groups={serviceGroups.map((g) => ({ name: g.name, links: g.services.map((s) => ({ label: s.name, href: serviceHref(s.key) })) }))}
            links={NAV_LINKS}
          />
        </div>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------- home: hero */
function HeroButtons({ button }: { button?: { label: string; href: string } }) {
  return (
    <div className="btn-row">
      <Button href={button?.href ?? "#quote"}>{button?.label ?? PRIMARY}<Icon name="arrow" size={18} /></Button>
      <Button variant="outline" href={contact.whatsapp} external icon={<WhatsAppLogo />}>WhatsApp us</Button>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-h">
      <div className="container hero__grid">
        {/* The normal hero copy; a running campaign (Supabase `campaigns`) swaps in its own. */}
        <div className="cb-default">
          <div className="hero__text">
            <div className="badge-row">
              <Badge icon={<Icon name="shield" size={14} />}>Trained &amp; insured</Badge>
              <Badge tone="neutral">Island-wide</Badge>
            </div>
            <h1 id="hero-h" className="display-xl">Spotless homes and businesses, without the hassle.</h1>
            <p className="body-l muted">
              Cleaning crews for homes, restaurants, supermarkets, offices and event spaces across Singapore. Most jobs start within 24 to 48 hours.
            </p>
            <HeroButtons />
          </div>
        </div>
        <CampaignHeroCopy renderButtons={(b) => <HeroButtons button={b} />} />
        <div className="hero__media">
          <span className="bubble" style={{ width: 120, height: 120, left: -36, bottom: -28 }} aria-hidden="true" />
          <span className="bubble bubble--aqua" style={{ width: 28, height: 28, left: 72, bottom: 92 }} aria-hidden="true" />
          <CampaignHeroImages />
          <picture className="cb-img-default">
            <source media="(max-width: 639px)" srcSet="/img/hero-kitchen-phone.webp" width={780} height={975} />
            <img
              src="/img/hero-kitchen-1200.webp"
              srcSet="/img/hero-kitchen-800.webp 800w, /img/hero-kitchen-1200.webp 1200w, /img/hero-kitchen-1536.webp 1536w"
              sizes="(max-width: 1023px) 100vw, 560px"
              width={1536}
              height={2048}
              alt="An Octo Jet cleaner in a branded shirt scrubbing a wok burner in a restaurant kitchen"
              fetchPriority="high"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- home: services, two groups of linked cards */
export function Services() {
  return (
    <section className="section section--tint" id="services" aria-labelledby="services-h">
      <div className="container">
        <SectionHead id="services-h" eyebrow="Services" title="Our cleaning services" lead="For homes and businesses, one job at a time or on a regular schedule." />
        {serviceGroups.map((g) => (
          <div key={g.key} className={`svc-group svc-group--${g.key}`} id={g.key} role="group" aria-labelledby={`${g.key}-h`}>
            <div className="svc-intro">
              <Img photo={g.img} sizes="(max-width: 639px) 100vw, 600px" />
              <div className="svc-intro__text">
                <h3 id={`${g.key}-h`} className="heading-2">{g.name}</h3>
                <p>{g.line}</p>
              </div>
            </div>
            {g.services.map((s) => (
              <ServiceCard key={s.key} title={s.name} description={s.line} icon={<Icon name={s.icon} />} href={serviceHref(s.key)} linkLabel="View service" />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- the outlets we clean for, featured */
export function Clients({ tint = false }: { tint?: boolean }) {
  return (
    <section className={`section ${tint ? "section--tint" : ""}`} id="clients" aria-labelledby="clients-h">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="label eyebrow">Commercial clients</p>
          <h2 id="clients-h" className="heading-1">Outlets we clean for</h2>
          <p className="lead">Supermarkets, restaurants and cafés across Singapore trust our crews with their kitchens, aisles and dining rooms.</p>
        </div>
        <ul className="clients-grid">
          {clients.map((c) => (
            <li key={c.file}>
              <img src={`/img/clients/${c.file}.png`} alt={c.name} width={c.w} height={96} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- home: about, navy panel with the trust points */
export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="container">
        <div className="about">
          <span className="bubble bubble--aqua" style={{ width: 140, height: 140, left: -56, bottom: -64 }} aria-hidden="true" />
          <span className="bubble bubble--soft" style={{ width: 32, height: 32, left: 100, bottom: 28 }} aria-hidden="true" />
          <span className="bubble bubble--soft" style={{ width: 14, height: 14, left: 148, bottom: 72 }} aria-hidden="true" />
          <div className="about__text">
            <p className="label eyebrow eyebrow--light">About Octo Jet</p>
            <h2 id="about-h" className="heading-2">
              A professional cleaning company that fits each job around your hours: after closing, or at a set time in the day.
            </h2>
          </div>
          <TrustList />
        </div>
      </div>
    </section>
  );
}

export function TrustList() {
  return (
    <ul className="about__points">
      {trust.map((t) => (
        <li key={t.title}>
          <span className="about__icon"><Icon name={t.icon} /></span>
          <div>
            <h3>{t.title}</h3>
            <p>{t.line}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------- home: crew photos */
export function Work() {
  return (
    <section className="section section--tint" id="work" aria-labelledby="work-h">
      <div className="container">
        <SectionHead id="work-h" eyebrow="Our work" title="Crews on the job" lead="Photographed by our own teams, in kitchens, washrooms and shops." />
        <div className="work-grid">
          {work.map((p) => (
            <Img key={p.src} photo={p} sizes="(max-width: 639px) 100vw, 400px" />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- service page: hero */
export function ServiceHero({ service, group }: { service: Service; group: ServiceGroup }) {
  return (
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
            <Badge icon={<Icon name={service.icon} size={14} />}>{group.name}</Badge>
            <h1 id="hero-h" className="display-l">{service.name}</h1>
            <p className="body-l muted">{service.intro ?? service.line}</p>
            <div className="btn-row">
              <Button href="#quote">{PRIMARY}<Icon name="arrow" size={18} /></Button>
              <Button variant="outline" href={contact.whatsapp} external icon={<WhatsAppLogo />}>WhatsApp us</Button>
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

/* ---------------------------------------------------------------- service page: what's included + how it works */
export function ServiceDetails({ service, tint = false }: { service: Service; tint?: boolean }) {
  return (
    <section className={`section ${tint ? "section--tint" : ""}`} aria-labelledby="details-h">
      <div className="container details">
        <div className="details__card">
          <h2 id="details-h" className="heading-2">What&rsquo;s included</h2>
          <ul className="checklist">
            {(service.includes ?? []).map((item) => (
              <li key={item}>
                <span className="checklist__tick"><Icon name="check" size={16} /></span>
                {item}
              </li>
            ))}
          </ul>
          <p className="small muted">Need something not listed? Tell us in the form or on WhatsApp.</p>
        </div>
        <div className="details__steps">
          <h2 className="heading-2">How it works</h2>
          <ol className="steps">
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
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- service page: services & prices (Supabase `site_price_items`) */
/** "S$90", "From S$90 / visit", or "Quote on request". */
function formatPrice(item: PriceItem): string {
  if (item.price === undefined) return "Quote on request";
  const amount = `S$${item.price.toLocaleString("en-SG", { minimumFractionDigits: item.price % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
  return `${item.from ? "From " : ""}${amount}${item.unit ? ` / ${item.unit}` : ""}`;
}

export function PriceList({ service, list, tint = false }: { service: Service; list?: ServicePrices; tint?: boolean }) {
  if (!list || list.items.length === 0) return null;
  return (
    <section className={`section ${tint ? "section--tint" : ""}`} id="prices" aria-labelledby="prices-h">
      <div className="container">
        <SectionHead id="prices-h" eyebrow={service.name} title="Services & prices" />
        <ul className="price-list">
          {list.items.map((item) => (
            <li key={item.name} className="price-item">
              <div className="price-item__text">
                <h3 className="price-item__name">{item.name}</h3>
                <p className="price-item__desc">{item.description}</p>
              </div>
              <p className={`price-item__price ${item.price === undefined ? "price-item__price--quote" : ""}`}>{formatPrice(item)}</p>
            </li>
          ))}
        </ul>
        <p className="price-note small muted">
          {list.note ? `${list.note} ` : ""}
          <a href="#quote">Ask for a quote</a> or <a href={contact.whatsapp} target="_blank" rel="noopener">WhatsApp us</a> for your space.
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- "Show more" on phones */
// Long lists show their first items on phones, with a button for the rest. No JavaScript: a
// visually hidden checkbox sits just before the list; items past the limit carry `more__item`,
// and CSS (globals.css, "show more") hides them until it is ticked. Desktop shows everything.
export function ShowMore({ id, hidden, label, children }: { id: string; hidden: number; label: string; children: ReactNode }) {
  if (hidden <= 0) return <>{children}</>;
  return (
    <>
      <input type="checkbox" id={id} className="more__toggle" aria-label={label} />
      {children}
      <label htmlFor={id} className="more__btn" aria-hidden="true">{label}</label>
    </>
  );
}

/** className for item i of a list that shows `limit` items on phones. */
export const moreItem = (i: number, limit?: number) => (limit !== undefined && i >= limit ? "more__item" : "");

/* ---------------------------------------------------------------- FAQ (Supabase `site_faqs`): home page and service pages */
// Each question is a <details>: it opens and closes without JavaScript, by mouse, touch or keyboard.
// Residential pages pass `blocks` (from app/residential/policies.ts) to render site_faqs.block after
// the answer, and `whatsapp` so the closing line points at their own pre-filled message.
const BLOCK_IDS: Partial<Record<FaqBlock, string>> = {
  cancellation_standard: "faq-cancel",
  cancellation_housekeeping: "faq-cancel",
  damage_claims: "faq-damage",
};

export function Faqs({
  faqs, service, tint = false, blocks, openFirst = false, whatsapp, phoneLimit,
}: {
  faqs?: Faq[]; service?: Service; tint?: boolean;
  blocks?: Partial<Record<FaqBlock, ReactNode>>; openFirst?: boolean; whatsapp?: string;
  /** On phones, show this many questions and a "Show all" button for the rest. */
  phoneLimit?: number;
}) {
  if (!faqs || faqs.length === 0) return null;
  return (
    <section className={`section ${tint ? "section--tint" : ""}`} id="faq" aria-labelledby="faq-h">
      <div className="container">
        <SectionHead id="faq-h" eyebrow={service ? service.name : "FAQ"} title="Frequently asked questions" />
        <ShowMore id="faq-more" hidden={phoneLimit ? faqs.length - phoneLimit : 0} label={`Show all ${faqs.length} questions`}>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <details key={f.question} className={`faq ${moreItem(i, phoneLimit)}`} id={f.block ? BLOCK_IDS[f.block] : undefined} open={openFirst && i === 0}>
              <summary className="faq__q">
                <span>{f.question}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <div className="faq__a">
                {f.answer.split(/\n\s*\n/).map((para, j) => <p key={j}>{para}</p>)}
                {f.block && blocks?.[f.block]}
              </div>
            </details>
          ))}
        </div>
        </ShowMore>
        <p className="price-note small muted">
          {whatsapp ? (
            <>Another question? <a href={whatsapp} target="_blank" rel="noopener">Ask us on WhatsApp</a>.</>
          ) : (
            <>Another question? <a href="#quote">Ask us in the form</a> or <a href={contact.whatsapp} target="_blank" rel="noopener">on WhatsApp</a>.</>
          )}
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- service page: the other services in the group */
export function OtherServices({ service, group, tint = false }: { service: Service; group: ServiceGroup; tint?: boolean }) {
  const others = group.services.filter((s) => s.key !== service.key);
  return (
    <section className={`section ${tint ? "section--tint" : ""}`} aria-labelledby="others-h">
      <div className="container">
        <SectionHead id="others-h" eyebrow={group.name} title={`More ${group.name.toLowerCase()} services`} />
        <div className="others-grid">
          {others.map((s) => (
            <ServiceCard key={s.key} title={s.name} description={s.line} icon={<Icon name={s.icon} />} href={serviceHref(s.key)} linkLabel="View service" bubbles={false} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- quote: contact details beside the form */
export function Quote({ service, tint = false }: { service?: { group: string; name: string }; tint?: boolean }) {
  return (
    <section className={`section ${tint ? "section--tint" : ""}`} id="quote" aria-labelledby="quote-h">
      <div className="container quote">
        <div className="quote__info">
          <p className="label eyebrow">Free quote</p>
          <h2 id="quote-h" className="heading-1">{service ? `Get a quote for ${service.name.toLowerCase()}` : "Tell us about your space"}</h2>
          <p className="lead">Share the service, the space and how often. We reply with a detailed quote.</p>
          <ul className="contact-list">
            <li>
              <a href={contact.whatsapp} target="_blank" rel="noopener">
                <WhatsAppLogo size={24} />
                <span><strong>WhatsApp</strong>{contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={contact.phoneHref}>
                <span className="contact-list__icon"><Icon name="phone" size={18} /></span>
                <span><strong>Call</strong>{contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={contact.email}>
                <span className="contact-list__icon"><Icon name="mail" size={18} /></span>
                <span><strong>Email</strong>{contact.emailDisplay}</span>
              </a>
            </li>
          </ul>
        </div>
        <form className="quote__form" action={contact.email} method="post" encType="text/plain">
          <div className="form-row">
            <TextField label="Name" id="f-name" name="name" autoComplete="name" required />
            <TextField label="Phone" id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="e.g. 9123 4567" required />
          </div>
          <TextField label="Email" id="f-email" name="email" type="email" autoComplete="email" placeholder="e.g. name@company.com" required />
          <div className="oj-field">
            <label className="oj-field__label" htmlFor="f-service">Service</label>
            <select id="f-service" name="service" className="oj-field__input" defaultValue={service ? `${service.group}: ${service.name}` : ""}>
              <option value="" disabled>Choose a service</option>
              {serviceGroups.map((g) => (
                <optgroup key={g.key} label={g.name}>
                  {g.services.map((s) => (
                    <option key={s.key}>{`${g.name}: ${s.name}`}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <TextField label="The space and how often" id="f-space" name="message" multiline placeholder="e.g. 3-room HDB, deep clean once" />
          <Button type="submit">{PRIMARY}</Button>
        </form>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- footer */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo footer />
            <p>Cleaning for homes, restaurants, supermarkets, offices and event spaces across Singapore.</p>
            <WhatsAppNumber className="wa-number--footer" />
          </div>
          {serviceGroups.map((g) => (
            <div key={g.key} className="footer__col">
              <h3 className="label">{g.name}</h3>
              <ul>
                {g.services.map((s) => (
                  <li key={s.key}><a href={serviceHref(s.key)}>{s.name}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <div className="footer__col">
            <h3 className="label">Contact</h3>
            <ul>
              <li><a href={contact.phoneHref}>Call {contact.phoneDisplay}</a></li>
              <li><a href={contact.email}>Email us</a></li>
              <li><a href={contact.map} target="_blank" rel="noopener">{contact.address}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__legal">
          <span>&copy; 2026 {contact.legalName}</span>
          <div className="socials">
            <a href={contact.facebook} target="_blank" rel="noopener" aria-label="Octo Jet on Facebook">
              <svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" /></svg>
            </a>
            <a href={contact.instagram} target="_blank" rel="noopener" aria-label="Octo Jet on Instagram">
              <svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" /></svg>
            </a>
          </div>
          <span>Client names and logos are trademarks of their owners.</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------- floating WhatsApp button */
export function FloatingWhatsApp({ href = contact.whatsapp, className }: { href?: string; className?: string }) {
  return (
    <a className={`wa-float ${className ?? ""}`} href={href} target="_blank" rel="noopener" aria-label={`Chat with Octo Jet on WhatsApp, ${contact.phoneDisplay}`}>
      <WhatsAppLogo size={56} />
      <span className="wa-float__label">WhatsApp us</span>
    </a>
  );
}
