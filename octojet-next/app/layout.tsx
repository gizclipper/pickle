import type { Metadata, Viewport } from "next";
import "./tokens.css";
import "./globals.css";
import { CampaignBars, CampaignHead } from "./campaign-ui";
import { Footer, Nav } from "./sections";

// Styled with the Octo Jet design system ("Octo Jet" folder): tokens.css is copied from it
// unchanged; globals.css carries its component classes (oj-btn, oj-badge, oj-card, oj-field)
// and the page layout.

const title = "Octo Jet: commercial and home cleaning in Singapore";
const description =
  "Insured cleaning crews for homes, offices, shops, restaurants and warehouses anywhere in Singapore. Part-time cleaners, deep cleans, upholstery and commercial cleaning.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", title, description },
  twitter: { card: "summary_large_image" },
  // canonical: add alternates.canonical once the client's domain is confirmed.
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5fafb",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the campaign script sets data-campaign on <html> before React loads.
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Rethink+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <CampaignHead />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla's cz-shortcut-listen) add
          attributes to <body> before React loads. Only this element's own attributes are exempt. */}
      <body suppressHydrationWarning>
        <CampaignBars />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        {/* FloatingWhatsApp is rendered by each page: residential pages pre-fill its message. */}
      </body>
    </html>
  );
}
