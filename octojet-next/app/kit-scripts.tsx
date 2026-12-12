"use client";

import { useEffect } from "react";

// The taste-skill kit's behaviour layer (nav sheet, peek-list, form checks, hover and entrance
// motion, the word-highlight moment). These scripts rewrite parts of the DOM, so they must run only
// after React has hydrated the page; an effect in the root runs after that commit.
const MODULES = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];

export default function KitScripts() {
  useEffect(() => {
    for (const src of MODULES) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
