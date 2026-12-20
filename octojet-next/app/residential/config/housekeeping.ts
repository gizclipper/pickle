import type { ResidentialConfig } from "../types";

const config: ResidentialConfig = {
  key: "housekeeping",
  meta: {
    title: "Part-Time Cleaner Singapore, 2 / 3 / 4 Hours | Octo Jet Housekeeping",
    description: "Book a trained part-time cleaner for 2, 3 or 4 hours. One price, no platform or weekend fees, the same cleaner reserved for you on weekly and fortnightly plans. WhatsApp to book.",
  },
  hero: { eyebrow: "Housekeeping · Part-time cleaner", headline: "A trained cleaner for 2, 3 or 4 hours.", emphasis: "One price. No surprises.", fromLabel: "no platform or weekend fees" },
  strip: [
    { icon: "tag", title: "Transparent prices", text: "No platform, weekend or festive fees." },
    { icon: "repeat", title: "Your own cleaner, reserved", text: "Same pro, same slot, weekly or fortnightly." },
    { icon: "calendar", title: "Free rescheduling", text: "Move your visit for free up to 48h ahead." },
  ],
  pricing: {
    component: "HourlyPlans",
    title: "Housekeeping prices",
    lead: "Priced by the hours you book, not the size of your home. GST included.",
  },
  sections: [
    {
      kind: "included",
      eyebrow: "What's included",
      title: "What your cleaner can do",
      rooms: [
        { title: "All rooms", items: ["Vacuum and mop floors", "Dust and wipe surfaces", "Windows, inside only"] },
        { title: "Tidying", items: ["Bedrooms and living areas"] },
        { title: "Bathroom", items: ["Toilet bowl and sink", "Shower area and glass", "Floor and mirrors"] },
        { title: "Kitchen", items: ["Wash the dishes", "Stove top and counters", "Appliance exteriors"] },
        { title: "Bedroom", items: ["Change bedsheets", "Make the bed"] },
        { title: "Ironing and more", items: ["Ironing and folding", "Laundry into and out of the machine", "Balcony sweep"] },
      ],
      note: "Not everything may fit in a shorter booking. Tell your cleaner what matters most and they'll start there.",
    },
    {
      kind: "notIncluded",
      items: [
        { text: "Work above 3m", note: "needs a safety harness under Singapore's Work at Heights rules" },
        { text: "Exterior windows" },
        { text: "Cooking" },
        { text: "Childcare or elderly care" },
        { text: "Moving heavy furniture" },
        { text: "Mould, paint or cement stains" },
      ],
      link: { label: "Home needs more than a tidy-up? See spring cleaning", href: "/services/spring-cleaning" },
    },
    {
      kind: "prepKit",
      lead: "Your cleaner uses your tools, so nothing from another home comes into yours. Most homes already have these.",
      items: [
        { title: "Vacuum or broom", text: "with a dustpan" },
        { title: "Mop and pail", text: "with a wringer, or a spray mop" },
        { title: "Brushes", text: "toilet brush and a stiff floor brush" },
        { title: "Cloths and sponges", text: "3 to 4 microfibre cloths" },
        { title: "Cleaning liquids", text: "floor, bathroom, kitchen degreaser, glass, dish soap" },
        { title: "Iron and board", text: "only if you want ironing" },
      ],
    },
  ],
  arrival: { title: "Day before", text: "Your cleaner's name and arrival time on WhatsApp." },
  promise: ["pricing", "reschedule", "damage"],
  stickyLine: "",
  waGeneric: [
    "Hi Octo Jet, I'd like to book a part-time cleaner.",
    "Hours (2, 3 or 4):",
    "Weekly, fortnightly or one-off:",
    "Postal code:",
    "Preferred day and time:",
  ],
  final: { title: "Book your cleaner", text: "Tell us the hours, how often, your postal code and a time on WhatsApp. We reserve your cleaner." },
};

export default config;
