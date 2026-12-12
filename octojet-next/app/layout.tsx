import type { Metadata, Viewport } from "next";
import KitScripts from "./kit-scripts";
import "./globals.css";

// tasteskill 2.5.1, kind service (people are hired: a cleaning firm).
// deal: hero photo (data-calm right), nav-mega, footer-columns, close-photo, rhythm surface-pairs,
// buttons arrow, mark: the client's own logo. palette: the client's brand (start.mjs brand: logo navy
// #1C386C as ink, logo orange #E8442C as the one accent). type: zilla (Zilla Slab / Rethink Sans).
// moment: word-highlight in #about.

const title = "Octo Jet: commercial and home cleaning in Singapore";
const description =
  "Trained, insured cleaning crews for shops, offices, restaurant kitchens and homes anywhere in Singapore, usually booked within 24 to 48 hours.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/favicon.png" },
  openGraph: { type: "website", title, description: "Cleaning crews for shops, offices, restaurant kitchens and homes across Singapore.", images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" },
  // canonical: add alternates.canonical once the client's domain is confirmed.
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5f4f0",
};

// The kit's stylesheets load as plain files from /public/assets, in the order system.md gives.
const KIT_CSS = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
];

// Set before first paint: the hero's words wait for motion.js (700ms fallback), and the moments guard.
const ENTER = "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const MOMENTS = "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-type="service" data-radius="soft" data-buttons="arrow" data-motion="" suppressHydrationWarning>
      <head>
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@400;500;600&family=Rethink+Sans:wght@400..600&display=swap" rel="stylesheet" />
        {KIT_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style
          dangerouslySetInnerHTML={{
            __html: `:root {
  --p-bg: #f5f4f0; --p-surface: #eae8e1; --p-ink: #1c386c; --p-muted: #4e648e;
  --p-accent: #e8442c; --p-accent-ink: #111111; --p-action: #e8442c; --p-action-ink: #111111;
  --p-inv-bg: #1c386c; --p-inv-surface: #2a4475; --p-inv-ink: #f5f4f0; --p-inv-muted: #afb9c9;
  --p-inv-accent: #f5f4f0; --p-inv-accent-ink: #1c386c; --p-inv-action: #f5f4f0; --p-inv-action-ink: #1c386c;
  --font-display: "Zilla Slab", Georgia, serif;
  --font-text: "Rethink Sans", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.018em;
  --display-tracking-xl: -0.024em;
  --ly-scale: 1.02;
}`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      </head>
      <body>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
