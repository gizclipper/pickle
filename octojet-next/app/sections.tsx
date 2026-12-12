import type { CSSProperties } from "react";
import { clients, contact, faq, services, work } from "./content";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const PRIMARY = "Request a quote";

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

function Chev() {
  return (
    <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Logo({ lazy = false }: { lazy?: boolean }) {
  return (
    <a className="nav__logo" href="#top" aria-label="Octo Jet, back to the top">
      <picture>
        <source media="(max-width: 399px)" srcSet="/img/octojet-mark.png" width={57} height={30} />
        <img src="/img/octojet-logo.png" alt="Octo Jet" width={190} height={30} loading={lazy ? "lazy" : undefined} />
      </picture>
    </a>
  );
}

/* ---------------------------------------------------------------- nav-mega */
export function Nav() {
  const biz = services.filter((s) => s.key !== "residential");
  const home = services.filter((s) => s.key === "residential");
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="#services">Services <Chev /></a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">For businesses</p>
                  {biz.map((s) => (
                    <a key={s.key} href={`#${s.key}`}>{s.name}<span>{s.menuLine}</span></a>
                  ))}
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">For homes</p>
                  {home.map((s) => (
                    <a key={s.key} href={`#${s.key}`}>{s.name}<span>{s.menuLine}</span></a>
                  ))}
                </div>
                <a className="menu-card span-3 start-10" href="#work">
                  <div className="panel"><img className="frame__img" src="/img/menu-cabinet-800.webp" alt="A cleaner on a stepladder wiping the top of a wardrobe" width={800} height={1422} style={{ objectPosition: "50% 30%" }} loading="lazy" decoding="async" /></div>
                  <span className="t-card">See the crews at work</span>
                  <span className="t-small muted">Kitchens, stores, ceilings</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href="#about">About</a></div>
          <div className="nav__item"><a className="nav__link" href="#work">Work</a></div>
          <div className="nav__item"><a className="nav__link" href="#faq">Questions</a></div>
        </nav>
        <div className="nav__actions">
          <a className="nav__link" href={contact.phoneHref}>{contact.phoneDisplay}</a>
          <a className="btn btn--primary" href="#quote">{PRIMARY}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}

/* ---------------------------------------------------------------- hero: photo, words on the calm right */
export function Hero() {
  return (
    <section className="hero hero--photo" data-enter="" data-calm="right" aria-labelledby="hero-h">
      <picture className="hero__bg" style={{ "--ly-pos": "50% 42%", "--ly-pos-phone": "30% 40%" } as Vars}>
        <source media="(max-width: 639px)" srcSet="/img/hero-kitchen-phone.webp" width={780} height={975} />
        <img
          src="/img/hero-kitchen-1536.webp"
          srcSet="/img/hero-kitchen-800.webp 800w, /img/hero-kitchen-1200.webp 1200w, /img/hero-kitchen-1536.webp 1536w"
          sizes="100vw"
          width={1536}
          height={2048}
          alt="An Octo Jet cleaner in a branded shirt scrubbing a wok burner in a restaurant kitchen"
          fetchPriority="high"
          data-source="client"
          data-subject="restaurant kitchen cleaning"
        />
      </picture>
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__text">
            <h1 id="hero-h">Commercial cleaning in Singapore</h1>
            <p className="hero__lead">
              Trained, insured crews for shops, offices, kitchens and homes. Most jobs start within 24 to 48 hours.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="#quote">{PRIMARY}<Arrow /></a>
              <a className="btn btn--secondary" href="#services">See our services</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- services: peek-list */
export function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-h" style={{ "--hm": 2 } as Vars}>
      <div className="wrap">
        <div className="section-head">
          <h2 id="services-h">Cleaning services</h2>
          <p>For businesses and homes, daily, weekly or one job at a time.</p>
        </div>
        <div className="grid grid--top fill" data-peek="">
          <ul className="rows span-6">
            {services.map((s) => (
              <li key={s.key} id={s.key} data-peek-to={s.key} tabIndex={0}>
                <span className="rows__name">{s.name}</span>
                <p>{s.line}</p>
                <span className="rows__value">{s.value}</span>
              </li>
            ))}
          </ul>
          <div className="frame frame--photo frame--fill span-6 start-7">
            {services.map((s, i) => (
              <img
                key={s.key}
                className="frame__img"
                data-peek-for={s.key}
                src={s.img.src}
                srcSet={s.img.srcSet}
                sizes="(max-width: 1023px) 100vw, 628px"
                width={s.img.w}
                height={s.img.h}
                alt={s.img.alt}
                style={{ objectPosition: s.img.pos }}
                hidden={i > 0}
                loading="lazy"
                decoding="async"
                data-source="client"
                data-subject={s.name.toLowerCase()}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- about: the word-highlight statement */
export function About() {
  return (
    <section className="section statement" id="about" data-moment="word-highlight" aria-label="About Octo Jet">
      <div className="wrap">
        <p className="t-label">About Octo Jet</p>
        <p className="mo-wh__text">
          Octo Jet is a cleaning company based in Jurong East. Every cleaner we send is trained, background-checked and insured, and we fit each job around your{" "}
          <strong>opening hours</strong>: after closing, or at a set time in the day.
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- work: photo-pair, then the clients */
export function Work() {
  return (
    <section className="section ground-surface" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-h">Cleaning crews on the job</h2>
          <p>A restaurant dish area and a washroom, photographed by our own crews.</p>
        </div>
        <div className="grid">
          {work.map((p) => (
            <div key={p.src} className="frame frame--photo span-6" style={{ "--ratio": "75%" } as Vars}>
              <img
                className="frame__img"
                src={p.src}
                srcSet={p.srcSet}
                sizes="(max-width: 639px) 100vw, 628px"
                width={p.w}
                height={p.h}
                alt={p.alt}
                style={{ objectPosition: p.pos }}
                loading="lazy"
                decoding="async"
                data-source="client"
                data-subject="cleaning crew at work"
              />
            </div>
          ))}
        </div>
        <div className="tw:mt-14 tw:grid tw:gap-5">
          <p className="t-small muted">Outlets we clean for include</p>
          <div className="logos">
            {clients.map((c) => (
              <img key={c.file} src={`/img/clients/${c.file}.png`} alt={c.name} width={c.w} height={96} className="tw:!h-11" loading="lazy" decoding="async" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- faq: every answer open */
export function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="wrap grid grid--top">
        <div className="span-5 stack-4">
          <h2 id="faq-h">Questions before you book</h2>
          <p className="t-lead">Something else on your mind? Ask the team directly.</p>
          <p><a className="link" href={contact.whatsapp} target="_blank" rel="noopener">Send a WhatsApp message</a></p>
        </div>
        <div className="faq span-6 start-7">
          {faq.map((f) => (
            <div key={f.q} className="faq__item">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- quote: the booking form beside a photograph */
export function Quote() {
  return (
    <section className="section" id="quote" aria-labelledby="quote-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="quote-h">Request a cleaning quote</h2>
          <p>
            Tell us the space, the service and how often. We reply with a detailed quote, or call{" "}
            <a className="link" href={contact.phoneHref}>{contact.phoneDisplay}</a>.
          </p>
        </div>
        <div className="grid grid--top">
          <div className="frame frame--photo span-6 tw:h-full" style={{ "--ratio": "60%" } as Vars}>
            <img
              className="frame__img"
              src="/img/quote-windows-1200.webp"
              srcSet="/img/quote-windows-800.webp 800w, /img/quote-windows-1200.webp 1200w, /img/quote-windows-1600.webp 1600w"
              sizes="(max-width: 639px) 800px, 1060px"
              width={3051}
              height={1373}
              alt="Two cleaners in a condo living room, one squeegeeing the balcony glass, one wiping a cabinet"
              style={{ objectPosition: "45% 50%" }}
              loading="lazy"
              decoding="async"
              data-source="client"
              data-subject="condo window cleaning"
            />
          </div>
          <form
            className="form span-6 start-7 tw:rounded-[var(--r-lg)] tw:bg-oj-surface tw:p-10 tw:max-[639px]:p-6"
            action="mailto:sales_enquiry@octojet.com.sg"
            method="post"
            encType="text/plain"
            data-endpoint=""
            noValidate
          >
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
              <p className="field__error" id="f-name-err" hidden>Write the name we should ask for.</p>
            </div>
            <div className="field">
              <label htmlFor="f-phone">Phone</label>
              <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required aria-describedby="f-phone-err" />
              <p className="field__error" id="f-phone-err" hidden>Write a phone number we can call or WhatsApp.</p>
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
              <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@company.com.</p>
            </div>
            <div className="field">
              <label htmlFor="f-service">Service</label>
              <select id="f-service" name="service" defaultValue="Commercial cleaning">
                {services.map((s) => (
                  <option key={s.key}>{s.name}</option>
                ))}
              </select>
            </div>
            <div className="field field--full">
              <label htmlFor="f-space">The space and how often</label>
              <textarea id="f-space" name="message" rows={3} className="tw:!min-h-24" />
            </div>
            <div className="btn-row">
              <button className="btn btn--primary" type="submit">{PRIMARY}</button>
            </div>
            <p className="form__status" role="status" data-form-status=""></p>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- footer.closing: close-photo + footer-columns */
export function Footer() {
  const cols: { h: string; links: { label: string; href: string }[] }[] = [
    { h: "Services", links: services.map((s) => ({ label: s.name.replace(" cleaning", ""), href: `#${s.key}` })) },
    { h: "About", links: [{ label: "About Octo Jet", href: "#about" }, { label: "Crews on the job", href: "#work" }] },
    { h: "Questions", links: [{ label: "Before you book", href: "#faq" }, { label: PRIMARY, href: "#quote" }] },
    {
      h: "Contact",
      links: [
        { label: contact.phoneDisplay, href: contact.phoneHref },
        { label: "WhatsApp", href: contact.whatsapp },
        { label: "Email us", href: contact.email },
      ],
    },
  ];
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--photo">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">A cleaning crew for your shop, office or home</h2>
              <p className="t-lead">Most jobs start within 24 to 48 hours of your enquiry.</p>
            </div>
            <a className="btn btn--primary" href="#quote">{PRIMARY}<Arrow /></a>
          </div>
          <div className="close__media" style={{ "--pos": "50% 55%" } as Vars}>
            <img
              src="/img/close-condo-1600.webp"
              srcSet="/img/close-condo-800.webp 800w, /img/close-condo-1200.webp 1200w, /img/close-condo-1600.webp 1600w"
              sizes="(max-width: 639px) 1200px, 1280px"
              width={3051}
              height={1373}
              alt="Two Octo Jet cleaners on the floor of a condo living room, one vacuuming, one wiping a TV cabinet"
              loading="lazy"
              decoding="async"
              data-source="client"
              data-subject="condo deep clean"
            />
          </div>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Logo lazy />
              <p className="footer__lede">Cleaning for F&amp;B, hotels, offices, shops and homes.</p>
              <address className="tw:not-italic">
                <a className="link" href={contact.map} target="_blank" rel="noopener">{contact.address}, {contact.district}</a>
              </address>
            </div>
            {cols.map((c) => (
              <div key={c.h} className="span-2 footer__col">
                <h3>{c.h}</h3>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 {contact.legalName}</span>
            <div className="socials">
              <a href={contact.facebook} target="_blank" rel="noopener" aria-label="Octo Jet on Facebook">
                <svg className="ic ic-svg ic-24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" /></svg>
              </a>
              <a href={contact.instagram} target="_blank" rel="noopener" aria-label="Octo Jet on Instagram">
                <svg className="ic ic-svg ic-24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" /></svg>
              </a>
            </div>
            <span>Client names and logos are trademarks of their owners.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
