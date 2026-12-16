/* =====================================================================================
   FESTIVE SEASONS & PROMOTIONS: edit this file to change the home page for a season.

   HOW IT SWITCHES
   - "auto" (default): the site checks today's date in Singapore whenever someone opens it,
     and shows the first campaign below whose dates include today. Campaigns switch on
     and off by themselves on their dates: no rebuild needed. Outside every campaign,
     the normal home page shows.
   - A campaign's key, e.g. "cny-2027": always show that campaign, whatever the date.
   - "off": never show a campaign.
   Changing CAMPAIGN_MODE needs a rebuild and redeploy (npm run build).

   PREVIEW (no rebuild): add ?campaign=<key> to any page address, e.g.
     https://your-site/?campaign=cny-2027     shows that campaign
     https://your-site/?campaign=off          shows the normal page
     https://your-site/?campaign=auto         back to the normal date-based behaviour
   A preview sticks while you click around the site, until you close the tab.

   WHAT A CAMPAIGN CHANGES
   - bar:   a coloured announcement bar above the header, on every page.
   - hero:  the home page's badge, headline, text and main button (and, optionally, photo).
   - promo: a promotion card under the home page hero: title, text, optional code with a
            copy button, optional end date and terms.
   - theme: the festive colours used by the bar, badge, promo card and hero decorations.
            The orange "Get a free quote" buttons keep the brand colour.
   Leave out bar, promo or hero.image to skip them. A campaign can be a festival, or a
   promotion on its own (e.g. a mid-year offer).

   DATES are "YYYY-MM-DD", Singapore time, and both days are included. If two campaigns
   overlap, the one higher in the list wins. A mistake (a bad date, an end before its start,
   a repeated key) stops the build with a message, so nothing broken goes live.

   The campaigns below are STARTERS: none carries a discount or a code. Add your offers
   (and check the wording) before each one starts. Christmas 2026 is live now.
   ===================================================================================== */

import type { photos } from "./content";

export type Motif = "star" | "lantern" | "moon" | "flame" | "flag" | "gift" | "tag";

export type Campaign = {
  /** Short id, used in the preview link: lowercase letters, numbers and dashes. */
  key: string;
  /** Shown as the hero badge, e.g. "Chinese New Year". */
  name: string;
  start: string;
  end: string;
  /** Festive colours. accent: bar, badge and promo card (white text must read on it, 4.5:1).
      accentSoft: a pale tint for decorations. accent2: a second colour for decorations. */
  theme: { accent: string; accentSoft: string; accent2: string; motif: Motif };
  bar?: { text: string; link?: { label: string; href: string } };
  hero: {
    headline: string;
    lead: string;
    button?: { label: string; href: string };
    /** A photo name from content.ts (photos), to replace the hero photo. */
    image?: keyof typeof photos;
  };
  promo?: {
    title: string;
    text: string;
    /** A promo code shown with a copy button. */
    code?: string;
    /** Shown as "Offer ends 8 Feb 2027". Use "YYYY-MM-DD". */
    ends?: string;
    terms?: string;
    button?: { label: string; href: string };
  };
};

export const CAMPAIGN_MODE: "auto" | "off" | string = "auto";

export const campaigns: Campaign[] = [
  {
    key: "christmas-2026",
    name: "Christmas",
    start: "2026-12-01",
    end: "2026-12-26",
    theme: { accent: "#14633f", accentSoft: "#e4f2ea", accent2: "#c8102e", motif: "star" },
    bar: { text: "Hosting this Christmas? Book a deep clean before your guests arrive.", link: { label: "Get a quote", href: "#quote" } },
    hero: {
      headline: "A spotless home, ready for Christmas.",
      lead: "Deep cleaning, sofa and curtain cleaning before the festive visits, anywhere in Singapore. Most jobs start within 24 to 48 hours.",
      button: { label: "Book a festive clean", href: "#quote" },
      image: "condo",
    },
    promo: {
      title: "Get ready for the holidays",
      text: "Book a deep clean, sofa or curtain clean before 25 December, so your home is ready to host.",
      button: { label: "Book a festive clean", href: "#quote" },
    },
  },
  {
    key: "cny-2027",
    name: "Chinese New Year",
    // Spring cleaning before the New Year (6 Feb 2027).
    start: "2027-01-11",
    end: "2027-02-08",
    theme: { accent: "#b91c1c", accentSoft: "#fdecea", accent2: "#e0a100", motif: "lantern" },
    bar: { text: "Chinese New Year spring cleaning: book early, before the reunion dinner.", link: { label: "Get a quote", href: "#quote" } },
    hero: {
      headline: "Spring clean before the New Year.",
      lead: "Sweep out the old year: a top-to-bottom clean of your home, curtains and sofas before the reunion dinner.",
      button: { label: "Book a spring clean", href: "/services/deep-cleaning" },
      image: "windows",
    },
    promo: {
      title: "Chinese New Year spring cleaning",
      text: "Deep cleaning, curtains, sofas and carpets, booked before 6 February 2027.",
      button: { label: "See deep cleaning", href: "/services/deep-cleaning" },
    },
  },
  {
    key: "hari-raya-2027",
    name: "Hari Raya Puasa",
    // Hari Raya Puasa is 10 Mar 2027 (date may shift on official confirmation).
    start: "2027-02-22",
    end: "2027-03-11",
    theme: { accent: "#0f6b4f", accentSoft: "#e2f3ec", accent2: "#c99a2e", motif: "moon" },
    bar: { text: "Selamat Hari Raya: get your home ready for visiting.", link: { label: "Get a quote", href: "#quote" } },
    hero: {
      headline: "A fresh home for Hari Raya.",
      lead: "Deep cleaning, sofas, carpets and curtains, done before the visiting begins.",
      button: { label: "Book a Raya clean", href: "#quote" },
      image: "condo",
    },
    promo: {
      title: "Hari Raya cleaning",
      text: "Book a deep clean, sofa, carpet or curtain clean before 10 March 2027.",
      button: { label: "Book a Raya clean", href: "#quote" },
    },
  },
  {
    key: "national-day-2027",
    name: "National Day",
    start: "2027-07-27",
    end: "2027-08-10",
    theme: { accent: "#c8102e", accentSoft: "#fdeaed", accent2: "#c8102e", motif: "flag" },
    bar: { text: "Happy National Day, Singapore!" },
    hero: {
      headline: "Keeping Singapore's homes and businesses spotless.",
      lead: "Trained, insured crews for homes, restaurants, supermarkets, offices and event spaces, island-wide.",
    },
  },
  {
    key: "deepavali-2027",
    name: "Deepavali",
    // CHECK: Deepavali 2027 is a Thursday in October; confirm the date on mom.gov.sg.
    start: "2027-10-11",
    end: "2027-10-28",
    theme: { accent: "#7a2e8c", accentSoft: "#f4e9f6", accent2: "#e39b0b", motif: "flame" },
    bar: { text: "Getting ready for Deepavali? Book your home clean early.", link: { label: "Get a quote", href: "#quote" } },
    hero: {
      headline: "A bright, clean home for Deepavali.",
      lead: "Deep cleaning, curtains and sofas, done before the Festival of Lights.",
      button: { label: "Book a festive clean", href: "#quote" },
      image: "windows",
    },
    promo: {
      title: "Deepavali cleaning",
      text: "Book a deep clean, curtain or sofa clean before Deepavali.",
      button: { label: "Book a festive clean", href: "#quote" },
    },
  },
];
