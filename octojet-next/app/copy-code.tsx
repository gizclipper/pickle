"use client";

import { useState } from "react";

// A promo code with a button that copies it.
export default function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="promo__code">
      <span className="promo__code-label">Code</span>
      <strong>{code}</strong>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {}
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" role="status">{copied ? `Code ${code} copied` : ""}</span>
    </div>
  );
}
