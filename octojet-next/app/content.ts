// Every fact on the page, from octojet.net (December 2026). Nothing here is invented: no prices
// (the site quotes on request), no reviews, no figures beyond the ones the site states.

export const contact = {
  phoneDisplay: "+65 9146 5447",
  phoneHref: "tel:+6591465447",
  whatsapp: "https://wa.me/6591465447",
  email: "mailto:sales_enquiry@octojet.com.sg",
  // taste-skill rule 9: street and district only on the page.
  address: "IMM Building, Jurong East Street 21",
  district: "Jurong East",
  map: "https://www.openstreetmap.org/search?query=IMM%20Building%20Jurong%20East%20Street%2021%20Singapore",
  facebook: "https://www.facebook.com/profile.php?id=61566542667509",
  instagram: "https://www.instagram.com/octojetcleaning/",
  legalName: "Octo-Jet Building Maintenance Services Pte Ltd",
};

export type Service = {
  key: string;
  name: string;
  line: string;
  value: string;
  menuLine: string;
  img: { src: string; srcSet: string; w: number; h: number; alt: string; pos?: string };
};

export const services: Service[] = [
  {
    key: "commercial",
    name: "Commercial cleaning",
    line: "Shops and commercial buildings, kept clean for staff and customers.",
    value: "Daily or weekly",
    menuLine: "Shops and commercial buildings",
    img: {
      src: "/img/svc-commercial-719.webp",
      srcSet: "/img/svc-commercial-719.webp 719w",
      w: 719, h: 1600,
      alt: "An Octo Jet cleaner on a ladder wiping a high shelf in a pharmacy store",
      pos: "50% 35%",
    },
  },
  {
    key: "office",
    name: "Office cleaning",
    line: "After hours or in the day. A standard clean takes 2 to 3 hours.",
    value: "Day or night",
    menuLine: "After hours or in the day",
    img: {
      src: "/img/svc-office-903.webp",
      srcSet: "/img/svc-office-800.webp 800w, /img/svc-office-903.webp 903w",
      w: 903, h: 1600,
      alt: "A cleaner using an extension squeegee on a tall window high above the city",
      pos: "50% 45%",
    },
  },
  {
    key: "restaurant",
    name: "Restaurant cleaning",
    line: "Kitchens, dining areas and restrooms, kept to health standards.",
    value: "After service",
    menuLine: "Kitchens, dining rooms, restrooms",
    img: {
      src: "/img/svc-restaurant-1200.webp",
      srcSet: "/img/svc-restaurant-800.webp 800w, /img/svc-restaurant-1200.webp 1200w, /img/svc-restaurant-1536.webp 1536w",
      w: 1536, h: 2048,
      alt: "An Octo Jet cleaner wiping down the counter of a cafe kitchen",
      pos: "50% 60%",
    },
  },
  {
    key: "residential",
    name: "Residential cleaning",
    line: "Dusting, mopping, vacuuming and sanitising, out to the balcony.",
    value: "Room by room",
    menuLine: "Dusting, mopping, sanitising",
    img: {
      src: "/img/svc-residential-903.webp",
      srcSet: "/img/svc-residential-800.webp 800w, /img/svc-residential-903.webp 903w",
      w: 903, h: 1600,
      alt: "A cleaner in gloves wiping a balcony railing of a high-rise flat",
      pos: "50% 45%",
    },
  },
];

export const work = [
  { src: "/img/work-dishes-736.webp", srcSet: "/img/work-dishes-736.webp 736w", w: 736, h: 1000, pos: "50% 45%", alt: "Two cleaners in Octo Jet shirts at work in a restaurant dishwashing area" },
  { src: "/img/work-washroom-1200.webp", srcSet: "/img/work-washroom-800.webp 800w, /img/work-washroom-1200.webp 1200w", w: 1200, h: 1231, pos: "50% 50%", alt: "Two cleaners scrubbing a washroom sink and tap" },
];

export const clients = [
  { file: "coldstorage", name: "Cold Storage", w: 385 },
  { file: "giant", name: "Giant", w: 189 },
  { file: "haidilao", name: "Haidilao", w: 251 },
  { file: "ippudo", name: "Ippudo", w: 160 },
  { file: "gyukaku", name: "Gyu-Kaku Japanese BBQ", w: 72 },
  { file: "bacha", name: "Bacha Coffee", w: 107 },
];

export const faq = [
  {
    q: "Do you bring cleaning equipment and supplies?",
    a: "No. You provide the cleaning tools and chemicals; our crew brings the training and does the work.",
  },
  {
    q: "Are your cleaners trained and insured?",
    a: "Yes. Every cleaner is trained, background-checked and covered by insurance.",
  },
  {
    q: "How soon can a cleaning crew start?",
    a: "Usually within 24 to 48 hours, depending on where you are and what the job needs.",
  },
  {
    q: "Which parts of Singapore do you cover?",
    a: "The whole island, residential and commercial districts alike.",
  },
  {
    q: "How long does office cleaning take?",
    a: "It depends on the size of the space. A standard office clean takes 2 to 3 hours; a deep home clean takes longer.",
  },
  {
    q: "Can you clean large commercial spaces?",
    a: "Yes. We clean offices, retail outlets, warehouses and other large properties, and size the crew to the space.",
  },
];
