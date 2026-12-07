import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fie-pa-homes-dave-da3c.vercel.app"),
  icons: { icon: "/favicon.svg" },
  title: {
    default: "Fie Pa Homes — Find your dream home in Accra | SAMPLE DEMO",
    template: "%s | Fie Pa Homes (SAMPLE DEMO)",
  },
  description:
    "Fictional Accra real estate agency demo: verified houses, apartments and land for sale, rent and short stay across East Legon, Osu, Airport Residential and more. Prices in GH₵.",
  openGraph: {
    type: "website",
    siteName: "Fie Pa Homes",
    title: "Fie Pa Homes — Find your dream home in Accra",
    description:
      "Buy, rent or stay a while — verified homes across Accra, from East Legon to Tse Addo. Prices in GH₵.",
  },
};

/** RealEstateAgent structured data (schema-markup): fictional demo agency. */
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Fie Pa Homes",
  description:
    "Fictional Accra property agency demo — houses, apartments and land for sale, rent and short stay. Not a real business.",
  areaServed: "Accra, Ghana",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 7 Pineapple Street, East Legon",
    addressLocality: "Accra",
    addressCountry: "GH",
  },
  telephone: "+233-24-000-0001",
  priceRange: "GH₵",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {/* If JS never runs, reveal-on-scroll content must still show (premium-animated: no ghost text). */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
