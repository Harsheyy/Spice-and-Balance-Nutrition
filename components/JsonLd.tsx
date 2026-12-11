import { CONTACT_EMAIL, PHONE_E164, SITE_URL, cities } from "@/lib/site";

const practiceId = `${SITE_URL}/#practice`;
const personId = `${SITE_URL}/#ashka`;

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MedicalBusiness", "ProfessionalService"],
      "@id": practiceId,
      name: "Spice and Balance Nutrition",
      legalName: "Spice and Balance Nutrition, L.L.C.",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/opengraph-image.png`,
      description:
        "Virtual nutrition counseling across North Carolina with a registered dietitian. Personalized, culturally aware plans for weight management, diabetes, PCOS, plant-based and South Asian diets.",
      telephone: PHONE_E164,
      email: CONTACT_EMAIL,
      priceRange: "$35-$75",
      currenciesAccepted: "USD",
      paymentAccepted: "Credit Card, Health Insurance",
      medicalSpecialty: "DietNutrition",
      knowsAbout: [
        "Medical nutrition therapy",
        "Weight management",
        "Diabetes and blood sugar management",
        "PCOS and hormonal health",
        "Vegan and vegetarian nutrition",
        "South Asian and cultural diets",
      ],
      areaServed: [
        { "@type": "State", name: "North Carolina" },
        ...cities.map((name) => ({ "@type": "City", name: `${name}, NC` })),
      ],
      founder: { "@id": personId },
      potentialAction: {
        "@type": "ReserveAction",
        target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/book` },
        result: { "@type": "Reservation", name: "Book a virtual nutrition visit" },
      },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Ashka Shah",
      honorificSuffix: "MPH, RD, LDN",
      jobTitle: "Registered Dietitian",
      image: `${SITE_URL}/images/ashka-headshot.jpg`,
      url: SITE_URL,
      worksFor: { "@id": practiceId },
      alumniOf: { "@type": "CollegeOrUniversity", name: "University of North Carolina" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Spice and Balance Nutrition",
      publisher: { "@id": practiceId },
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
