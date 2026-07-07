import type { Metadata } from "next";
import "./globals.css";
import { MAP_URL, OPENING_HOURS_SCHEMA, PHONE_E164 } from "@/lib/site-contact";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title:
    "Midlands Bedrooms and Kitchens — Bespoke fitted kitchens and bedrooms, Leicester",
  description:
    "Bespoke fitted kitchens, fitted bedrooms, and joinery installation in Leicester. Made-to-measure furniture, professionally installed. Free quotes.",
  openGraph: {
    title: "Midlands Bedrooms and Kitchens",
    description:
      "Bespoke fitted kitchens and bedrooms, made to measure and professionally installed. Leicester specialists — free design visit and quote.",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "/images/gmaps/kitchen-navy-handleless-island.jpg",
        width: 1200,
        height: 675,
        alt: "Handleless navy fitted kitchen with oak-top island by Midlands Bedrooms and Kitchens",
      },
    ],
  },
  icons: {
    icon: [{ url: "/images/logo.png", type: "image/png" }],
    apple: [{ url: "/images/logo.png", type: "image/png" }],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Midlands Bedrooms and Kitchens",
  telephone: PHONE_E164,
  description:
    "Manufacture of kitchen furniture, joinery installation, fitted bedrooms, fitted kitchens, custom storage, and home interior solutions.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Victoria Rd E",
    addressLocality: "Leicester",
    postalCode: "LE5 0LG",
    addressCountry: "GB",
  },
  hasMap: MAP_URL,
  openingHours: OPENING_HOURS_SCHEMA,
  priceRange: "££",
  image: "/images/gmaps/workshop-storefront.jpg",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
