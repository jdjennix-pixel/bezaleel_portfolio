'use client';

export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Bezaleel Masterworks",
    "image": "https://www.bezaleelaicreation.com/images/og-index.jpg",
    "@id": "https://www.bezaleelaicreation.com",
    "url": "https://www.bezaleelaicreation.com",
    "telephone": "",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "",
      "addressLocality": "Global",
      "addressRegion": "",
      "postalCode": "",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 0,
      "longitude": 0
    },
    "description": "Bezaleel Masterworks is an artisanal digital studio specializing in high-performance AI integration, bespoke UX/UI design, and digital brand architecture.",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "sameAs": [
      "https://twitter.com/bezaleel",
      "https://linkedin.com/company/bezaleel"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
