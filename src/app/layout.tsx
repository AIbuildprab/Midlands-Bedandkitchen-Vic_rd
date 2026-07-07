import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Midlands Bedrooms and Kitchens — Bespoke fitted kitchens and bedrooms, West Midlands",
  description:
    "Bespoke fitted kitchens, fitted bedrooms, and joinery installation across the West Midlands. Made-to-measure furniture, professionally installed. Free quotes.",
  openGraph: {
    title: "Midlands Bedrooms and Kitchens",
    description:
      "Bespoke fitted kitchens and bedrooms, made to measure and professionally installed. Local West Midlands specialists — free design visit and quote.",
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
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Midlands Bedrooms and Kitchens",
  telephone: "+447312094979",
  areaServed: "West Midlands, UK",
  description:
    "Manufacture of kitchen furniture, joinery installation, fitted bedrooms, fitted kitchens, custom storage, and home interior solutions.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "149 Spon Lane",
    addressLocality: "West Bromwich",
    addressRegion: "Birmingham",
    postalCode: "B70 6AS",
    addressCountry: "GB",
  },
  hasMap: "https://maps.app.goo.gl/1scTpk1e9vDS8do59",
  openingHours: "Mo-Sa 09:00-18:00",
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
