/* =====================================================================================
   THE LOADER: reads the site's editable content from Supabase while the site builds.

   What comes from Supabase (edit it in Supabase → Table Editor):
     campaigns          festive seasons and promotions (bar, hero, promo card)
     site_settings      campaign_mode: "auto" (by date), "off", or a campaign key
     site_price_items   the deals on each service page (site_service_pages)
     site_faqs          questions and answers: page empty = home page, else that service page
   Untick `active` on a row to hide it without deleting it.

   RESIDENTIAL PRICES: one table per service page, plus price_addons. Money is cents;
   is_quote with no price shows "Quote". sort_order sets the order on the page.
     price_spring_cleaning, price_move_in_out_cleaning, price_post_renovation_cleaning
                        by home size: size_label, sqft_min/max, team_size, hours, highlight
     price_mattress_cleaning   size_label, minutes
     price_sofa_cleaning       size_code (S/M/L/XL), label, seats, length_min/max_cm, minutes
     price_carpet_cleaning     size_label, max_dimensions, minutes
     price_curtain_blind_cleaning  item, unit ("piece"), minutes, description
     price_housekeeping        plan (regular, one_off, same_day) × hours (2, 3, 4), popular
     price_addons              extras per page: service_key, name, price_cents, unit ("each")
   site_faqs.block adds a block from the site's code after the answer: one of
   cancellation_standard, cancellation_housekeeping, damage_claims, spring_vs_regular.

   CAMPAIGNS
   - site_settings.campaign_mode "auto" shows the campaign whose dates include today in
     Singapore (both days included; lowest `priority` wins if two overlap), checked when
     someone opens the page. A campaign's key always shows that campaign; "off" shows none.
   - Preview without a rebuild: add ?campaign=<key> to any page address (or ?campaign=off,
     ?campaign=auto). It sticks while you click around, until you close the tab.
   - bar_text, promo_title and hero_image are optional: leave them empty to skip the bar,
     the promo card or the photo swap. hero_image is a photo name from content.ts.
   - accent must carry white text (4.5:1); the orange quote buttons keep the brand colour.

   DEALS: price_cents is Singapore cents (9000 = S$90); empty shows "Quote on request".
   is_from shows "From S$90"; unit "visit" shows "S$90 / visit". A page's `note` shows
   under its list.

   FAQS: a blank line in an answer starts a new paragraph.

   The tables are defined in octojet-backend (src/db/schema.ts and drizzle/).

   This runs only during `next build` (and `next dev`), never in a visitor's browser, so an
   edit shows on the site after the next build. If Supabase cannot be reached, or a row
   is wrong in a way the database cannot catch (a photo or service that does not exist),
   the build stops with a message and the live site keeps its last good version.

   Needs, in .env.local and in the host's build settings (Project Settings → API):
     SUPABASE_URL=https://<project>.supabase.co
     SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ===================================================================================== */

import { createClient } from "@supabase/supabase-js";
import { allServices, photos } from "./content";

/* ---------------------------------------------------------------- what the pages receive */
export type Motif = "star" | "lantern" | "moon" | "flame" | "flag" | "gift" | "tag";

export type Campaign = {
  /** Used in the preview link: lowercase letters, numbers and dashes. */
  key: string;
  /** Shown as the hero badge, e.g. "Chinese New Year". */
  name: string;
  /** "YYYY-MM-DD", Singapore dates, both included. */
  start: string;
  end: string;
  /** accent: bar, badge and promo card. accentSoft: a pale tint. accent2: decorations. */
  theme: { accent: string; accentSoft: string; accent2: string; motif: Motif };
  bar?: { text: string; link?: { label: string; href: string } };
  hero: {
    headline: string;
    lead: string;
    button?: { label: string; href: string };
    /** A photo name from content.ts, to replace the hero photo. */
    image?: keyof typeof photos;
  };
  promo?: {
    title: string;
    text: string;
    /** Shown with a copy button. */
    code?: string;
    /** "YYYY-MM-DD", shown as "Offer ends 8 Feb 2027". */
    ends?: string;
    terms?: string;
    button?: { label: string; href: string };
  };
};

/** A deal on a service page. price is in dollars; undefined shows "Quote on request". */
export type PriceItem = { name: string; description: string; price?: number; from?: boolean; unit?: string };

export type ServicePrices = { items: PriceItem[]; note?: string };

export const faqBlocks = ["cancellation_standard", "cancellation_housekeeping", "damage_claims", "spring_vs_regular"] as const;
export type FaqBlock = (typeof faqBlocks)[number];

export type Faq = { question: string; answer: string; block?: FaqBlock };

/* Residential prices: price is in dollars; undefined (a quote row) shows "Quote". */
export type HomeSizeRow = { label: string; sqftMin?: number; sqftMax?: number; team?: number; hours?: number; price?: number; quote: boolean; highlight: boolean };
export type MattressRow = { label: string; minutes?: number; price?: number; quote: boolean };
export type SofaRow = { code?: string; label: string; seats?: string; lengthMinCm?: number; lengthMaxCm?: number; minutes?: number; price?: number; quote: boolean };
export type CarpetRow = { label: string; maxDimensions?: string; minutes?: number; price?: number; quote: boolean };
export type CurtainRow = { item: string; unit?: string; minutes?: number; price?: number; quote: boolean; description?: string };
export type HousekeepingPlan = "regular" | "one_off" | "same_day";
export type HousekeepingRow = { plan: HousekeepingPlan; hours: number; price: number; popular: boolean };
export type Addon = { name: string; price: number; unit?: string };

export type ResidentialPrices = {
  "spring-cleaning": HomeSizeRow[];
  "move-in-out-cleaning": HomeSizeRow[];
  "post-renovation-cleaning": HomeSizeRow[];
  "mattress-cleaning": MattressRow[];
  "sofa-cleaning": SofaRow[];
  "carpet-cleaning": CarpetRow[];
  "curtain-blind-cleaning": CurtainRow[];
  housekeeping: HousekeepingRow[];
};
export type ResidentialKey = keyof ResidentialPrices;

/** The residential service pages and the table each one's prices come from. */
export const residentialTables: Record<ResidentialKey, string> = {
  housekeeping: "price_housekeeping",
  "spring-cleaning": "price_spring_cleaning",
  "move-in-out-cleaning": "price_move_in_out_cleaning",
  "post-renovation-cleaning": "price_post_renovation_cleaning",
  "sofa-cleaning": "price_sofa_cleaning",
  "mattress-cleaning": "price_mattress_cleaning",
  "carpet-cleaning": "price_carpet_cleaning",
  "curtain-blind-cleaning": "price_curtain_blind_cleaning",
};
export const residentialKeys = Object.keys(residentialTables) as ResidentialKey[];

export type SiteContent = {
  campaignMode: string;
  campaigns: Campaign[];
  prices: Record<string, ServicePrices>;
  /** FAQs by service key; "" holds the home page's. */
  faqs: Record<string, Faq[]>;
  /** Residential price rows, by service key, in sort_order. */
  residential: ResidentialPrices;
  /** Add-ons by service key (empty when a page has none). */
  addons: Partial<Record<ResidentialKey, Addon[]>>;
};

/* ---------------------------------------------------------------- rows, as Supabase returns them */
type CampaignRow = {
  key: string; name: string; starts_on: string; ends_on: string;
  accent: string; accent_soft: string; accent2: string; motif: Motif;
  bar_text: string | null; bar_link_label: string | null; bar_link_href: string | null;
  hero_headline: string; hero_lead: string; hero_button_label: string | null; hero_button_href: string | null; hero_image: string | null;
  promo_title: string | null; promo_text: string | null; promo_code: string | null; promo_ends_on: string | null;
  promo_terms: string | null; promo_button_label: string | null; promo_button_href: string | null;
};
type PageRow = {
  key: string; note: string | null;
  site_price_items: { name: string; description: string; price_cents: number | null; is_from: boolean; unit: string | null; active: boolean; sort_order: number }[];
};
type FaqRow = { question: string; answer: string; block: string | null; sort_order: number; site_service_pages: { key: string } | null };
/** Columns every residential price table shares; the rest vary by table. */
type PriceRow = { price_cents: number | null; is_quote: boolean } & Record<string, unknown>;
type HousekeepingDbRow = { plan: HousekeepingPlan; hours: number; price_cents: number; popular: boolean };
type AddonDbRow = { service_key: string; name: string; price_cents: number; unit: string | null };

/* ---------------------------------------------------------------- load once per build */
let loading: Promise<SiteContent> | undefined;

/** Different on every build: see the comment where the Supabase client is created. */
const BUILD_ID = `${Date.now()}`;

/** Everything the site shows from Supabase. Fetched once and shared by every page. */
export function getSiteContent(): Promise<SiteContent> {
  return (loading ??= load());
}

function fail(msg: string): never {
  throw new Error(`Supabase content: ${msg}`);
}

async function load(): Promise<SiteContent> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) fail("set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in .env.local (see app/data.ts).");

  // Next keeps fetch responses in .next/cache/fetch-cache and, without this, replays them on the
  // next build (hosts restore that folder), so Supabase edits would not show. The cache key
  // includes the headers, so a per-build header means every build reads Supabase afresh.
  // (cache: "no-store" is not an option: it makes the pages dynamic, which static export refuses.)
  const db = createClient(url, key, {
    auth: { persistSession: false },
    global: { headers: { "x-octojet-build": BUILD_ID } },
  });
  const priceTable = (table: string) => db.from(table).select("*").eq("active", true).order("sort_order");
  const [settings, campaignRows, pageRows, faqRows, addonRows, ...priceRows] = await Promise.all([
    db.from("site_settings").select("campaign_mode").maybeSingle(),
    db.from("campaigns").select("*").eq("active", true).order("priority").order("starts_on"),
    db.from("site_service_pages").select("key, note, site_price_items(name, description, price_cents, is_from, unit, active, sort_order)"),
    db.from("site_faqs").select("question, answer, block, sort_order, site_service_pages(key)").eq("active", true).order("sort_order"),
    db.from("price_addons").select("service_key, name, price_cents, unit").eq("active", true).order("sort_order"),
    ...residentialKeys.map((k) => priceTable(residentialTables[k])),
  ]);
  for (const [name, r] of [
    ["site_settings", settings], ["campaigns", campaignRows], ["site_service_pages", pageRows], ["site_faqs", faqRows], ["price_addons", addonRows],
    ...residentialKeys.map((k, i) => [residentialTables[k], priceRows[i]] as const),
  ] as const) {
    if (r.error) fail(`could not read ${name}: ${r.error.message}`);
  }

  const campaigns = (campaignRows.data as CampaignRow[]).map(toCampaign);
  const campaignMode = (settings.data?.campaign_mode as string | undefined) ?? "auto";
  if (campaignMode !== "auto" && campaignMode !== "off" && !campaigns.some((c) => c.key === campaignMode)) {
    fail(`site_settings.campaign_mode "${campaignMode}" is not "auto", "off" or an active campaign's key.`);
  }

  // Checks the database cannot make: these refer to things defined in the site's code.
  const known = new Set<string>([...allServices.map((s) => s.key), ...residentialKeys]);
  for (const c of campaigns) {
    if (c.hero.image && !(c.hero.image in photos)) {
      fail(`campaign "${c.key}": hero_image "${c.hero.image}" is not a photo. Use one of: ${Object.keys(photos).join(", ")}.`);
    }
  }

  const prices: Record<string, ServicePrices> = {};
  for (const p of pageRows.data as PageRow[]) {
    if (!known.has(p.key)) fail(`site_service_pages "${p.key}" is not a service. Use one of: ${[...known].join(", ")}.`);
    prices[p.key] = {
      note: p.note ?? undefined,
      items: p.site_price_items
        .filter((i) => i.active)
        .sort((a, b) => a.sort_order - b.sort_order)
        .map((i) => ({
          name: i.name,
          description: i.description,
          price: i.price_cents === null ? undefined : i.price_cents / 100,
          from: i.is_from,
          unit: i.unit ?? undefined,
        })),
    };
  }

  const faqs: Record<string, Faq[]> = {};
  for (const f of faqRows.data as unknown as FaqRow[]) {
    const page = f.site_service_pages?.key ?? "";
    if (f.block !== null && !(faqBlocks as readonly string[]).includes(f.block)) {
      fail(`site_faqs "${f.question}": block "${f.block}" is not one of ${faqBlocks.join(", ")}.`);
    }
    (faqs[page] ??= []).push({ question: f.question, answer: f.answer, block: (f.block ?? undefined) as FaqBlock | undefined });
  }

  const raw = Object.fromEntries(residentialKeys.map((k, i) => [k, priceRows[i].data as PriceRow[]])) as Record<ResidentialKey, PriceRow[]>;
  for (const k of residentialKeys) {
    const table = residentialTables[k];
    if (!raw[k].length) fail(`${table} has no active rows: the ${k} page needs at least one price.`);
    if (k === "housekeeping") continue;
    raw[k].forEach((r, i) => {
      if (!r.is_quote && r.price_cents === null) fail(`${table}, row ${i + 1}: no price_cents. Add a price or tick is_quote.`);
    });
  }

  const residential: ResidentialPrices = {
    "spring-cleaning": raw["spring-cleaning"].map(toHomeSize),
    "move-in-out-cleaning": raw["move-in-out-cleaning"].map(toHomeSize),
    "post-renovation-cleaning": raw["post-renovation-cleaning"].map(toHomeSize),
    "mattress-cleaning": raw["mattress-cleaning"].map((r) => ({ label: r.size_label as string, minutes: opt(r.minutes), price: dollars(r), quote: r.is_quote })),
    "sofa-cleaning": raw["sofa-cleaning"].map((r) => ({
      code: opt(r.size_code), label: r.label as string, seats: opt(r.seats),
      lengthMinCm: opt(r.length_min_cm), lengthMaxCm: opt(r.length_max_cm), minutes: opt(r.minutes), price: dollars(r), quote: r.is_quote,
    })),
    "carpet-cleaning": raw["carpet-cleaning"].map((r) => ({ label: r.size_label as string, maxDimensions: opt(r.max_dimensions), minutes: opt(r.minutes), price: dollars(r), quote: r.is_quote })),
    "curtain-blind-cleaning": raw["curtain-blind-cleaning"].map((r) => ({
      item: r.item as string, unit: opt(r.unit), minutes: opt(r.minutes), price: dollars(r), quote: r.is_quote, description: opt(r.description),
    })),
    housekeeping: (raw.housekeeping as unknown as HousekeepingDbRow[]).map((r) => ({ plan: r.plan, hours: r.hours, price: r.price_cents / 100, popular: r.popular })),
  };

  // The housekeeping toggle needs every plan at every hour.
  const hk = residential.housekeeping;
  const hours = [...new Set(hk.map((r) => r.hours))];
  for (const plan of ["regular", "one_off", "same_day"] as const) {
    for (const h of hours) {
      if (!hk.some((r) => r.plan === plan && r.hours === h)) fail(`price_housekeeping: no active ${plan} row for ${h} hours. Every plan needs every hour.`);
    }
  }

  const addons: SiteContent["addons"] = {};
  for (const a of addonRows.data as AddonDbRow[]) {
    if (!(residentialKeys as string[]).includes(a.service_key)) {
      fail(`price_addons "${a.name}": service_key "${a.service_key}" is not a residential page. Use one of: ${residentialKeys.join(", ")}.`);
    }
    (addons[a.service_key as ResidentialKey] ??= []).push({ name: a.name, price: a.price_cents / 100, unit: a.unit ?? undefined });
  }

  return { campaignMode, campaigns, prices, faqs, residential, addons };
}

function opt<T>(v: unknown): T | undefined {
  return v === null || v === undefined ? undefined : (v as T);
}

function dollars(r: PriceRow): number | undefined {
  return r.price_cents === null ? undefined : r.price_cents / 100;
}

function toHomeSize(r: PriceRow): HomeSizeRow {
  return {
    label: r.size_label as string,
    sqftMin: opt(r.sqft_min),
    sqftMax: opt(r.sqft_max),
    team: opt(r.team_size),
    // numeric comes back as a string or a number, depending on the client.
    hours: r.hours === null ? undefined : Number(r.hours),
    price: dollars(r),
    quote: r.is_quote,
    highlight: r.highlight as boolean,
  };
}

function link(label: string | null, href: string | null) {
  return label && href ? { label, href } : undefined;
}

function toCampaign(r: CampaignRow): Campaign {
  return {
    key: r.key,
    name: r.name,
    start: r.starts_on,
    end: r.ends_on,
    theme: { accent: r.accent, accentSoft: r.accent_soft, accent2: r.accent2, motif: r.motif },
    bar: r.bar_text ? { text: r.bar_text, link: link(r.bar_link_label, r.bar_link_href) } : undefined,
    hero: {
      headline: r.hero_headline,
      lead: r.hero_lead,
      button: link(r.hero_button_label, r.hero_button_href),
      image: (r.hero_image ?? undefined) as Campaign["hero"]["image"],
    },
    promo: r.promo_title
      ? {
          title: r.promo_title,
          text: r.promo_text ?? "",
          code: r.promo_code ?? undefined,
          ends: r.promo_ends_on ?? undefined,
          terms: r.promo_terms ?? undefined,
          button: link(r.promo_button_label, r.promo_button_href),
        }
      : undefined,
  };
}
