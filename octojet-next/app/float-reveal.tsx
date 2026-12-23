"use client";

import { useEffect } from "react";

// Shows the floating WhatsApp bubble (.wa-float) once the visitor has scrolled past the first
// section of the page, so it doesn't sit beside the hero's own buttons. Without JavaScript the
// bubble always shows (the <noscript> style below).
export default function FloatReveal() {
  useEffect(() => {
    const bubble = document.querySelector<HTMLElement>(".wa-float");
    const top = document.querySelector("main section");
    if (!bubble || !top) return;
    const io = new IntersectionObserver(([e]) => bubble.classList.toggle("wa-float--shown", !e.isIntersecting), { threshold: 0 });
    io.observe(top);
    return () => io.disconnect();
  }, []);
  return (
    <noscript>
      <style>{".wa-float{opacity:1;visibility:visible}"}</style>
    </noscript>
  );
}
