import { approved } from "./owner-approvals";

// Every fact on the page, from octojet.net (December 2026) and the client's service list
// (December 2026). No prices, reviews or figures beyond the ones the client states.

export const contact = {
  phoneDisplay: "+65 87427866",
  phoneHref: "tel:+6587427866",
  whatsapp: "https://wa.me/6587427866",
  email: "mailto:sales_enquiry@octojet.com.sg",
  emailDisplay: "sales_enquiry@octojet.com.sg",
  // Street and district only on the page.
  address: "IMM Building, Jurong East Street 21",
  district: "Jurong East",
  map: "https://www.openstreetmap.org/search?query=IMM%20Building%20Jurong%20East%20Street%2021%20Singapore",
  facebook: "https://www.facebook.com/profile.php?id=61566542667509",
  instagram: "https://www.instagram.com/octojetcleaning/",
  legalName: "Octo-Jet Building Maintenance Services Pte Ltd",
};

// Icon names map to the line icons in sections.tsx.
export type IconName =
  | "home" | "sofa" | "sparkles" | "curtain" | "carpet" | "box" | "hammer" | "bed"
  | "utensils" | "cart" | "building" | "calendar";

export type Photo = { src: string; srcSet: string; w: number; h: number; alt: string; pos?: string };

// Every client photograph, by name, so pages can share them.
export const photos = {
  residential: { src: "/img/svc-residential-903.webp", srcSet: "/img/svc-residential-800.webp 800w, /img/svc-residential-903.webp 903w", w: 903, h: 1600, alt: "A cleaner in gloves wiping a balcony railing of a high-rise flat", pos: "50% 45%" },
  restaurant: { src: "/img/svc-restaurant-1200.webp", srcSet: "/img/svc-restaurant-800.webp 800w, /img/svc-restaurant-1200.webp 1200w, /img/svc-restaurant-1536.webp 1536w", w: 1536, h: 2048, alt: "An Octo Jet cleaner wiping down the counter of a cafe kitchen", pos: "50% 55%" },
  kitchen: { src: "/img/hero-kitchen-1200.webp", srcSet: "/img/hero-kitchen-800.webp 800w, /img/hero-kitchen-1200.webp 1200w, /img/hero-kitchen-1536.webp 1536w", w: 1536, h: 2048, alt: "An Octo Jet cleaner in a branded shirt scrubbing a wok burner in a restaurant kitchen", pos: "50% 42%" },
  cabinet: { src: "/img/menu-cabinet-800.webp", srcSet: "/img/menu-cabinet-800.webp 800w, /img/menu-cabinet-1152.webp 1152w", w: 1152, h: 2048, alt: "A cleaner on a stepladder wiping the top of a wardrobe", pos: "50% 30%" },
  condo: { src: "/img/close-condo-1200.webp", srcSet: "/img/close-condo-800.webp 800w, /img/close-condo-1200.webp 1200w, /img/close-condo-1600.webp 1600w", w: 3051, h: 1373, alt: "Two Octo Jet cleaners in a condo living room, one vacuuming the floor, one wiping a TV cabinet", pos: "50% 55%" },
  windows: { src: "/img/quote-windows-1200.webp", srcSet: "/img/quote-windows-800.webp 800w, /img/quote-windows-1200.webp 1200w, /img/quote-windows-1600.webp 1600w", w: 3051, h: 1373, alt: "Two cleaners in a condo living room, one squeegeeing the balcony glass, one wiping a cabinet", pos: "45% 50%" },
  pharmacy: { src: "/img/svc-commercial-719.webp", srcSet: "/img/svc-commercial-719.webp 719w", w: 719, h: 1600, alt: "An Octo Jet cleaner on a ladder wiping a high shelf in a pharmacy store", pos: "50% 35%" },
  office: { src: "/img/svc-office-903.webp", srcSet: "/img/svc-office-800.webp 800w, /img/svc-office-903.webp 903w", w: 903, h: 1600, alt: "A cleaner using an extension squeegee on a tall window high above the city", pos: "50% 45%" },
  ceiling: { src: "/img/work-ceiling-737.webp", srcSet: "/img/work-ceiling-737.webp 737w", w: 737, h: 1600, alt: "A cleaner in a hard hat and harness on a scaffold tower, cleaning a high ceiling", pos: "50% 30%" },
} satisfies Record<string, Photo>;

export type ResidentialTemplate = "deep" | "upholstery" | "housekeeping";

export type Service = {
  key: string;
  name: string;
  line: string;
  icon: IconName;
  photo: Photo;
  /** Residential pages only: which page layout (app/residential) renders it. Their copy
      lives in app/residential/config/<key>.ts, so they have no intro here. */
  template?: ResidentialTemplate;
  /** Commercial service page: its opening paragraph. */
  intro?: string;
};

export type ServiceGroup = { key: "residential" | "commercial"; name: string; line: string; img: Photo; services: Service[] };

export const serviceGroups: ServiceGroup[] = [
  {
    key: "residential",
    name: "Residential",
    line: "Homes, condos and HDB flats, cleaned room by room.",
    img: photos.residential,
    services: [
      { key: "housekeeping", name: "Housekeeping", icon: "home", template: "housekeeping", line: "A part-time cleaner for 2, 3 or 4 hours.", photo: photos.cabinet },
      { key: "spring-cleaning", name: "Spring cleaning", icon: "sparkles", template: "deep", line: "A team deep cleans your lived-in home in one visit.", photo: photos.windows },
      { key: "move-in-out-cleaning", name: "Move in / out cleaning", icon: "box", template: "deep", line: "Every cabinet in an empty home, ready for move-in or handover.", photo: photos.condo },
      { key: "post-renovation-cleaning", name: "Post renovation cleaning", icon: "hammer", template: "deep", line: "Fine renovation dust off every surface and track.", photo: photos.condo },
      { key: "sofa-cleaning", name: "Sofa cleaning", icon: "sofa", template: "upholstery", line: "Deep foam extraction for sofas of every size.", photo: photos.condo },
      { key: "mattress-cleaning", name: "Mattress cleaning", icon: "bed", template: "upholstery", line: "Deep foam extraction, from baby cot to super king.", photo: photos.cabinet },
      { key: "carpet-cleaning", name: "Carpet cleaning", icon: "carpet", template: "upholstery", line: "Loose carpets and rugs, priced by size.", photo: photos.condo },
      { key: "curtain-blind-cleaning", name: "Curtain and blind cleaning", icon: "curtain", template: "upholstery", line: "Steamed on the rail, $20 a piece.", photo: photos.residential },
    ],
  },
  {
    key: "commercial",
    name: "Commercial",
    line: "Daily, weekly or after hours, fitted around your opening times.",
    img: photos.restaurant,
    services: [
      {
        key: "commercial-cleaning", name: "Commercial cleaning", icon: "building",
        line: "Offices, shops, restaurants, warehouses and events. Daily, weekly or one-off.",
        intro: "For offices, shops, restaurants and warehouses. Daily, weekly or one-off.",
        photo: photos.kitchen,
      },
    ],
  },
];

export const allServices = serviceGroups.flatMap((g) => g.services.map((s) => ({ ...s, group: g })));

export const serviceHref = (key: string) => `/services/${key}`;

/** Old service URLs and the page that replaced each one (static redirect stubs). */
export const movedServices: Record<string, string> = {
  "deep-cleaning": "spring-cleaning",
  "sofa-mattress": "sofa-cleaning",
  curtain: "curtain-blind-cleaning",
  carpet: "carpet-cleaning",
  offices: "commercial-cleaning",
  supermarket: "commercial-cleaning",
  restaurants: "commercial-cleaning",
  "event-space": "commercial-cleaning",
};

// How a commercial job goes, from the facts octojet.net states. Residential pages use
// their own booking steps (app/residential).
export const steps = [
  { title: "Tell us about the space", line: "Send a WhatsApp message or fill in the form: the service, the space and how often." },
  { title: "Get a detailed quote", line: "Every space is different, so we quote each job after hearing about it." },
  { title: "We start cleaning", line: "On the days and times we agree with you." },
];

export const work = [
  { src: "/img/work-dishes-736.webp", srcSet: "/img/work-dishes-736.webp 736w", w: 736, h: 1000, pos: "50% 45%", alt: "Two cleaners in Octo Jet shirts at work in a restaurant dishwashing area" },
  { src: "/img/work-washroom-1200.webp", srcSet: "/img/work-washroom-800.webp 800w, /img/work-washroom-1200.webp 1200w", w: 1200, h: 1231, pos: "50% 50%", alt: "Two cleaners scrubbing a washroom sink and tap" },
  { src: "/img/work-retail-981.webp", srcSet: "/img/work-retail-800.webp 800w, /img/work-retail-981.webp 981w", w: 981, h: 720, pos: "50% 50%", alt: "An Octo Jet cleaner wiping a ceiling air vent in a shop, a second cleaner working behind him" },
];

export const clients = [
  { file: "coldstorage", name: "Cold Storage", w: 385 },
  { file: "giant", name: "Giant", w: 189 },
  { file: "haidilao", name: "Haidilao", w: 251 },
  { file: "ippudo", name: "Ippudo", w: 160 },
  { file: "gyukaku", name: "Gyu-Kaku Japanese BBQ", w: 72 },
  { file: "bacha", name: "Bacha Coffee", w: 107 },
];

// Trust points. "Insured" and "background-checked" wait for the owners (owner-approvals.ts).
export const trust = [
  ...(approved.insured
    ? [{ icon: "shield" as const, title: "Insured", line: approved.backgroundChecked ? "Every cleaner is background-checked and insured." : "Our cleaners are insured while they work." }]
    : []),
  { icon: "clock" as const, title: "Fitted around your hours", line: "After closing, or at a set time in the day." },
  { icon: "pin" as const, title: "Island-wide", line: "Homes and businesses anywhere in Singapore." },
];
