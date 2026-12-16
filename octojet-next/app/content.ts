// Every fact on the page, from octojet.net (December 2026) and the client's service list
// (December 2026). No prices, reviews or figures beyond the ones the client states.

export const contact = {
  phoneDisplay: "+65 9146 5447",
  phoneHref: "tel:+6591465447",
  whatsapp: "https://wa.me/6591465447",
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
  | "home" | "sofa" | "sparkles" | "curtain" | "carpet"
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

export type Service = {
  key: string;
  name: string;
  line: string;
  icon: IconName;
  /** Service page: an opening paragraph, what the crew covers, and a photograph. */
  intro: string;
  includes: string[];
  photo: Photo;
};

export type ServiceGroup = { key: "residential" | "commercial"; name: string; line: string; img: Photo; services: Service[] };

export const serviceGroups: ServiceGroup[] = [
  {
    key: "residential",
    name: "Residential",
    line: "Homes, condos and HDB flats, cleaned room by room.",
    img: photos.residential,
    services: [
      {
        key: "housekeeping", name: "Housekeeping", icon: "home",
        line: "A part-time maid for the general upkeep of your home.",
        intro: "A trained cleaner who comes in on a schedule that suits you, weekly or a few times a month, and keeps your home in order between deep cleans.",
        includes: ["Dusting and wiping of surfaces and furniture", "Sweeping, vacuuming and mopping of floors", "Kitchen and bathroom cleaning", "Tidying of bedrooms and living areas"],
        photo: photos.cabinet,
      },
      {
        key: "sofa-mattress", name: "Sofa & mattress cleaning", icon: "sofa",
        line: "Fabric and upholstery cleaned of dust, stains and odour.",
        intro: "Sofas and mattresses hold on to dust, sweat and spills. We clean them in your home, so the pieces you sit and sleep on are fresh again.",
        includes: ["Fabric, leather and upholstered sofas", "Mattresses of every size", "Treatment of spots and stains", "Removal of dust and odour"],
        photo: photos.condo,
      },
      {
        key: "deep-cleaning", name: "Deep cleaning", icon: "sparkles",
        line: "A top-to-bottom clean for move-ins, move-outs and spring cleans.",
        intro: "A thorough clean of every room, out to the balcony: the corners, tops and insides a regular clean leaves alone. Good before you move in, after you move out, or once a year.",
        includes: ["Every room, from ceiling fans to skirting", "Kitchen cabinets, appliances and tiles", "Bathrooms scrubbed and sanitised", "Windows, grilles and balcony glass"],
        photo: photos.windows,
      },
      {
        key: "curtain", name: "Curtain cleaning", icon: "curtain",
        line: "Curtains taken down, cleaned and rehung.",
        intro: "Curtains collect dust from every open window. We take them down, clean them and hang them back up, so you don't have to climb a ladder.",
        includes: ["Taking down and rehanging", "Day curtains, night curtains and sheers", "Removal of dust and odour", "Homes and offices"],
        photo: photos.residential,
      },
      {
        key: "carpet", name: "Carpet cleaning", icon: "carpet",
        line: "Rugs and carpets cleaned deep into the fibres.",
        intro: "Vacuuming only lifts the surface. We clean rugs and carpets deep into the fibres, lifting the dirt, stains and smells that settle in over time.",
        includes: ["Rugs and wall-to-wall carpet", "Treatment of spots and stains", "Removal of dust and odour", "Homes and offices"],
        photo: photos.condo,
      },
    ],
  },
  {
    key: "commercial",
    name: "Commercial",
    line: "Daily, weekly or after hours, fitted around your opening times.",
    img: photos.restaurant,
    services: [
      {
        key: "restaurants", name: "Restaurants", icon: "utensils",
        line: "Kitchens, dining areas and restrooms, kept to health standards.",
        intro: "Cleaning crews for restaurant kitchens, dining rooms and restrooms, working after service so your outlet is ready for the next one.",
        includes: ["Kitchen surfaces, hoods, burners and floors", "Dishwashing and back-of-house areas", "Dining areas, tables and seating", "Restrooms, cleaned and restocked"],
        photo: photos.kitchen,
      },
      {
        key: "supermarket", name: "Supermarkets", icon: "cart",
        line: "Aisles, shelves and floors, cleaned around your trading hours.",
        intro: "Supermarkets and retail stores, cleaned before opening, after closing or in quiet hours, so customers find clean aisles and shelves.",
        includes: ["Aisles and floors", "Shelves, chillers and displays", "Ceilings, vents and high areas", "Storerooms and staff areas"],
        photo: photos.pharmacy,
      },
      {
        key: "offices", name: "Offices", icon: "building",
        line: "After hours or in the day. A standard clean takes 2 to 3 hours.",
        intro: "Office cleaning after hours or during the day. A standard clean takes 2 to 3 hours, depending on the size of the space.",
        includes: ["Workstations, desks and meeting rooms", "Pantries and restrooms", "Floors, carpets and glass", "Windows, including high glass"],
        photo: photos.office,
      },
      {
        key: "event-space", name: "Event spaces", icon: "calendar",
        line: "Venues cleaned before the doors open and after the last guest.",
        intro: "Halls, function rooms and event venues cleaned before the doors open and after the last guest leaves, sized to the event.",
        includes: ["Set-up cleaning before the event", "Clean-up after the event", "Floors, seating and stages", "Restrooms and back-of-house"],
        photo: photos.ceiling,
      },
    ],
  },
];

export const allServices = serviceGroups.flatMap((g) => g.services.map((s) => ({ ...s, group: g })));

export const serviceHref = (key: string) => `/services/${key}`;

// How a job goes, from the facts octojet.net states.
export const steps = [
  { title: "Tell us about the space", line: "Send a WhatsApp message or fill in the form: the service, the space and how often." },
  { title: "Get a detailed quote", line: "Every space is different, so we quote each job after hearing about it." },
  { title: "The crew arrives", line: "Most jobs start within 24 to 48 hours, at a time that suits you." },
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

// Trust points, from the facts the old FAQ stated.
export const trust = [
  { icon: "shield", title: "Trained & insured", line: "Every cleaner is background-checked and covered." },
  { icon: "clock", title: "Starts in 24–48 hours", line: "Most jobs begin within two days of your enquiry." },
  { icon: "pin", title: "Island-wide", line: "Homes and businesses anywhere in Singapore." },
] as const;
