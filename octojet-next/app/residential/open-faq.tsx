"use client";

import { useEffect } from "react";

// The promise cards link to #faq-cancel and #faq-damage, which are <details>: open the one the
// link points at, on load and on every hash change, so the answer shows when the page jumps.
export function OpenFaqOnHash() {
  useEffect(() => {
    const open = () => {
      const el = location.hash ? document.getElementById(location.hash.slice(1)) : null;
      if (!(el instanceof HTMLDetailsElement)) return;
      if (el.classList.contains("more__item")) {
        const toggle = document.getElementById("faq-more");
        if (toggle instanceof HTMLInputElement) toggle.checked = true;
      }
      el.open = true;
      el.scrollIntoView({ block: "start" });
    };
    open();
    window.addEventListener("hashchange", open);
    // A second click on the same link doesn't change the hash, so listen for clicks too.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#faq-"]');
      if (a) setTimeout(open);
    };
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", open);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
