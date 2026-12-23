import { siteUrl } from "@/content/site-url";

export function SchoolJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "School",
    name: "FIA – The Nalanda Campus",
    alternateName: "The Nalanda Campus",
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    image: `${siteUrl}/images/og-image.png`,
    telephone: "+91 95799 23959",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Zilla Parishad Road, Nagala Park",
      addressLocality: "Kolhapur",
      addressRegion: "Maharashtra",
      postalCode: "416003",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: 16.705, longitude: 74.2433 },
    areaServed: "Kolhapur",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
