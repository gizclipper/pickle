"use client";

import { useEffect, useState } from "react";

type Link = { label: string; href: string };

// The header's menu button on narrow screens: opens a sheet under the bar with every service,
// split by group, then the page links. Closes on a link tap or Escape.
export default function MobileMenu({ groups, links }: { groups: { name: string; links: Link[] }[]; links: Link[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        className="nav__toggle"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      <nav id="mobile-menu" className="nav__sheet" hidden={!open} aria-label="Main">
        <div className="nav__sheet-groups">
          {groups.map((g) => (
            <div key={g.name}>
              <p className="label nav__sheet-label">{g.name}</p>
              {g.links.map((l) => (
                <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="nav__sheet-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
          ))}
        </div>
      </nav>
    </>
  );
}
