import type { ReactNode } from "react";
import { CAMPAIGN_MODE, campaigns, type Campaign, type Motif } from "./campaigns";
import { photos } from "./content";
import CopyCode from "./copy-code";

/* How campaigns reach the page. The site is static, so every campaign's bar, hero copy and promo
   are in the HTML, hidden. A small script in <head> runs before the page paints: it picks the
   campaign (preview link, then CAMPAIGN_MODE, then today's date in Singapore) and sets
   <html data-campaign="key">. CSS generated below shows that campaign's blocks, hides the
   defaults and applies its colours. Without JavaScript the normal page shows. */

/* ---------------------------------------------------------------- build-time checks */
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const KEY = /^[a-z0-9-]+$/;
const HEX = /^#[0-9a-fA-F]{6}$/;
{
  const seen = new Set<string>();
  const fail = (c: Campaign, msg: string) => { throw new Error(`campaigns.ts: "${c.key}": ${msg}`); };
  for (const c of campaigns) {
    if (!KEY.test(c.key)) fail(c, "the key may only use lowercase letters, numbers and dashes.");
    if (seen.has(c.key)) fail(c, "this key is used twice.");
    seen.add(c.key);
    for (const d of [c.start, c.end, c.promo?.ends]) {
      if (d !== undefined && (!DATE.test(d) || Number.isNaN(Date.parse(d)))) fail(c, `"${d}" is not a date like 2027-02-06.`);
    }
    if (c.end < c.start) fail(c, `ends (${c.end}) before it starts (${c.start}).`);
    for (const [name, v] of Object.entries(c.theme)) {
      if (name !== "motif" && !HEX.test(v)) fail(c, `theme.${name} "${v}" is not a colour like #b91c1c.`);
    }
    if (c.hero.image && !(c.hero.image in photos)) fail(c, `hero.image "${c.hero.image}" is not a photo in content.ts.`);
  }
  if (CAMPAIGN_MODE !== "auto" && CAMPAIGN_MODE !== "off" && !seen.has(CAMPAIGN_MODE)) {
    throw new Error(`campaigns.ts: CAMPAIGN_MODE "${CAMPAIGN_MODE}" is not "auto", "off" or a campaign key.`);
  }
}

/* ---------------------------------------------------------------- <head>: the picker script and the CSS */
function pickerScript() {
  const list = campaigns.map((c) => [c.key, c.start, c.end]);
  return `(function(){try{
var L=${JSON.stringify(list)},M=${JSON.stringify(CAMPAIGN_MODE)},k=null;
var q=new URLSearchParams(location.search).get("campaign");
if(q){try{sessionStorage.setItem("oj-campaign",q)}catch(e){}}else{try{q=sessionStorage.getItem("oj-campaign")}catch(e){}}
var m=q||M;
if(m==="off"){k=null}
else if(m!=="auto"){for(var i=0;i<L.length;i++)if(L[i][0]===m)k=m}
else{var t=new Date(Date.now()+8*36e5).toISOString().slice(0,10);for(var j=0;j<L.length;j++)if(t>=L[j][1]&&t<=L[j][2]){k=L[j][0];break}}
if(k)document.documentElement.setAttribute("data-campaign",k);
}catch(e){}})();`;
}

function campaignCss() {
  const rules = [
    // Hidden by default; the active campaign's blocks show as if their wrapper were not there.
    `.cb{display:none}`,
    `.cb-default{display:contents}`,
    `html[data-campaign] .cb-default{display:none}`,
  ];
  for (const c of campaigns) {
    const on = `html[data-campaign="${c.key}"]`;
    rules.push(`${on} .cb[data-campaign="${c.key}"]{display:contents}`);
    rules.push(`${on}{--c-accent:${c.theme.accent};--c-soft:${c.theme.accentSoft};--c-accent2:${c.theme.accent2}}`);
    if (c.hero.image) rules.push(`${on} .cb-img-default{display:none}`);
  }
  return rules.join("\n");
}

export function CampaignHead() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: pickerScript() }} />
      <style dangerouslySetInnerHTML={{ __html: campaignCss() }} />
    </>
  );
}

/* ---------------------------------------------------------------- a campaign's block */
function Block({ c, children }: { c: Campaign; children: ReactNode }) {
  return <div className="cb" data-campaign={c.key}>{children}</div>;
}

const MOTIFS: Record<Motif, ReactNode> = {
  star: <path d="M11.53 2.3a.53.53 0 0 1 .95 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.01a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .3-.91l5.16-.75a2.12 2.12 0 0 0 1.6-1.16z" />,
  lantern: (<><path d="M12 2v2M9 4h6" /><ellipse cx="12" cy="12" rx="6.5" ry="7" /><path d="M12 5v14M8.2 6.4c-1.6 3.2-1.6 8 0 11.2M15.8 6.4c1.6 3.2 1.6 8 0 11.2M9 19h6M12 19v3" /></>),
  moon: (<><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /><path d="M19 3v4M17 5h4" /></>),
  flame: <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z" />,
  flag: (<><path d="M4 22V4" /><path d="M4 4h15l-2.5 4.5L19 13H4" /></>),
  gift: (<><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" /><path d="M7.5 8a2.5 2.5 0 0 1 0-5C9.5 3 11 5 12 8c1-3 2.5-5 4.5-5a2.5 2.5 0 0 1 0 5" /></>),
  tag: (<><path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z" /><circle cx="7.5" cy="7.5" r="1" /></>),
};

export function MotifIcon({ motif, size = 18 }: { motif: Motif; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {MOTIFS[motif]}
    </svg>
  );
}

/* ---------------------------------------------------------------- announcement bar (every page) */
export function CampaignBars() {
  return (
    <>
      {campaigns.filter((c) => c.bar).map((c) => (
        <Block key={c.key} c={c}>
          <div className="cbar" role="region" aria-label={`${c.name} announcement`}>
            <div className="container cbar__inner">
              <MotifIcon motif={c.theme.motif} size={16} />
              <span>{c.bar!.text}</span>
              {c.bar!.link && <a href={c.bar!.link.href}>{c.bar!.link.label} →</a>}
            </div>
          </div>
        </Block>
      ))}
    </>
  );
}

/* ---------------------------------------------------------------- home hero: copy and photo per campaign */
export function CampaignHeroCopy({ renderButtons }: { renderButtons: (button?: { label: string; href: string }) => ReactNode }) {
  return (
    <>
      {campaigns.map((c) => (
        <Block key={c.key} c={c}>
          <div className="hero__text">
            <span className="c-badge"><MotifIcon motif={c.theme.motif} size={14} />{c.name}</span>
            <h1 className="display-xl">{c.hero.headline}</h1>
            <p className="body-l muted">{c.hero.lead}</p>
            {renderButtons(c.hero.button)}
          </div>
        </Block>
      ))}
    </>
  );
}

export function CampaignHeroImages() {
  return (
    <>
      {campaigns.filter((c) => c.hero.image).map((c) => {
        const p = photos[c.hero.image!];
        return (
          <Block key={c.key} c={c}>
            <img src={p.src} srcSet={p.srcSet} sizes="(max-width: 1023px) 100vw, 560px" width={p.w} height={p.h} alt={p.alt} style={{ objectPosition: p.pos }} loading="lazy" decoding="async" />
          </Block>
        );
      })}
    </>
  );
}

/* ---------------------------------------------------------------- home promotion card */
function formatDate(d: string) {
  return new Date(`${d}T00:00:00+08:00`).toLocaleDateString("en-SG", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Singapore" });
}

export function CampaignPromos() {
  return (
    <>
      {campaigns.filter((c) => c.promo).map((c) => {
        const p = c.promo!;
        return (
          <Block key={c.key} c={c}>
            <section className="promo-wrap" aria-labelledby={`promo-${c.key}`}>
              <div className="container">
                <div className="promo">
                  <span className="promo__bubble" style={{ width: 180, height: 180, right: -60, top: -70 }} aria-hidden="true" />
                  <span className="promo__bubble promo__bubble--2" style={{ width: 36, height: 36, right: 150, top: 26 }} aria-hidden="true" />
                  <div className="promo__icon"><MotifIcon motif={c.theme.motif} size={26} /></div>
                  <div className="promo__text">
                    <p className="label promo__label">{c.name} promotion</p>
                    <h2 id={`promo-${c.key}`} className="heading-2">{p.title}</h2>
                    <p>{p.text}</p>
                    {(p.ends || p.terms) && (
                      <p className="promo__small">
                        {p.ends && <>Offer ends {formatDate(p.ends)}.</>} {p.terms}
                      </p>
                    )}
                  </div>
                  <div className="promo__actions">
                    {p.code && <CopyCode code={p.code} />}
                    {p.button && <a className="oj-btn promo__btn" href={p.button.href}>{p.button.label}</a>}
                  </div>
                </div>
              </div>
            </section>
          </Block>
        );
      })}
    </>
  );
}
