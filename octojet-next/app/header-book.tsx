"use client";

import { usePathname } from "next/navigation";
import { allServices } from "./content";
import { waLink } from "./residential/whatsapp";

// The header's "Book Now" button. On a residential service page it jumps to the prices, where
// every Book button pre-fills the item and price; everywhere else it opens WhatsApp.
const residential = new Set(allServices.filter((s) => s.template).map((s) => `/services/${s.key}`));
const generic = waLink(["Hi Octo Jet, I'd like to book a clean.", "Service:", "Postal code:", "Preferred date:"]);

export default function HeaderBook() {
  const path = (usePathname() ?? "").replace(/\/$/, "");
  const onResidential = residential.has(path);
  return (
    <a
      className="oj-btn oj-btn--primary oj-btn--sm nav__book"
      href={onResidential ? "#prices" : generic}
      {...(onResidential ? {} : { target: "_blank", rel: "noopener" })}
    >
      <img src="/img/whatsapp.svg" alt="" width={18} height={18} className="wa-logo" />
      Book Now
    </a>
  );
}
