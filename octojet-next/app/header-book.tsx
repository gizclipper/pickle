"use client";

import { usePathname } from "next/navigation";
import { allServices } from "./content";
import { bookNowLink } from "./residential/whatsapp";

// The header's "Book Now" button. On a residential service page it jumps to the prices, where
// every Book button pre-fills the item and price, and is hidden on phones (the bottom bar books there). Everywhere else it opens WhatsApp.
const residential = new Set(allServices.filter((s) => s.template).map((s) => `/services/${s.key}`));

export default function HeaderBook() {
  const path = (usePathname() ?? "").replace(/\/$/, "");
  const onResidential = residential.has(path);
  return (
    <a
      className={`oj-btn oj-btn--primary oj-btn--sm nav__book ${onResidential ? "nav__book--res" : ""}`}
      href={onResidential ? "#prices" : bookNowLink}
      {...(onResidential ? {} : { target: "_blank", rel: "noopener" })}
    >
      <img src="/img/whatsapp.svg" alt="" width={18} height={18} className="wa-logo" />
      Book Now
    </a>
  );
}
