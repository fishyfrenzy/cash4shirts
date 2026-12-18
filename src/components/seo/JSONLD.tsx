import {
  BUYER_PHONE_TEL,
  CONTACT_EMAIL,
  FB_PAGE_URL,
  SITE_URL,
} from "@/lib/config";

export default function JSONLD() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: "Cash 4 Shirts",
    alternateName: "Cash4Shirts",
    image: `${SITE_URL}/founders.jpg`,
    logo: `${SITE_URL}/founders.jpg`,
    url: SITE_URL,
    telephone: BUYER_PHONE_TEL,
    email: CONTACT_EMAIL,
    priceRange: "$$",
    sameAs: [FB_PAGE_URL],
    areaServed: [
      {
        "@type": "Country",
        name: "United States",
      },
      {
        "@type": "State",
        name: "Indiana",
      },
      {
        "@type": "State",
        name: "Florida",
      },
    ],
    description:
      "Direct cash buyer of authentic 1970s–1990s vintage Harley-Davidson, classic rock, metal, grunge, and concert t-shirts. Free prepaid insured shipping nationwide and local in-person cash pickup in Indiana and Florida.",
    knowsAbout: [
      "Vintage Harley-Davidson T-Shirts",
      "3D Emblem and Holoubek T-Shirts",
      "1970s–1990s Band and Concert T-Shirts",
      "Single-Stitch Vintage Authentication",
      "Estate Vintage T-Shirt Buyouts",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "21:00",
      },
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Cash 4 Shirts",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
