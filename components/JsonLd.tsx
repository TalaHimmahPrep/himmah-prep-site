type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": "https://www.himmahprep.com/#organization",
  name: "Himmah Prep",
  alternateName: ["himmahPREP", "Himmah"],
  url: "https://www.himmahprep.com",
  logo: "https://www.himmahprep.com/logo.webp",
  description:
    "Premium college admissions consulting, standardized test prep, leadership coaching, and summer planning for Gulf students. Founded in 2020 by Harvard and UPenn graduates.",
  foundingDate: "2020",
  foundingLocation: { "@type": "Place", name: "Riyadh, Saudi Arabia" },
  email: "connect@himmahprep.com",
  address: { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: "SA" },
  slogan: "Ivy League college counseling for Gulf students.",
  knowsLanguage: ["en", "ar"],
  priceRange: "$$$",
  areaServed: [
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Qatar" },
    { "@type": "Country", name: "Kuwait" },
    { "@type": "Country", name: "Bahrain" },
    { "@type": "Country", name: "Oman" },
  ],
  sameAs: [
    "https://www.instagram.com/himmahprep",
    "https://www.linkedin.com/company/himmah-prep",
    "https://www.facebook.com/profile.php?id=61574378304650",
  ],
  knowsAbout: [
    "US college admissions",
    "Ivy League admissions",
    "UK university admissions (UCAS, Oxford and Cambridge)",
    "Digital SAT preparation",
    "ACT preparation",
    "IELTS and TOEFL preparation",
    "Common App essays",
    "Summer programme applications",
    "College admissions for students in Saudi Arabia and the Gulf",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Himmah Prep services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Full college counseling programme (Foundation, Signature, Elite plans)", url: "https://www.himmahprep.com/apply" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "One-on-one SAT, ACT, IELTS and TOEFL preparation", url: "https://www.himmahprep.com/sat-prep" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital SAT bootcamp (eight-week cohort)", url: "https://www.himmahprep.com/sat-bootcamp" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Essay and activities review", url: "https://www.himmahprep.com/review" } },
      { "@type": "Offer", itemOffered: { "@type": "Product", name: "The Himmah Prep Application Guide", url: "https://www.himmahprep.com/shop/p/guide" } },
    ],
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "admissions",
    email: "connect@himmahprep.com",
    url: "https://www.himmahprep.com/apply",
    availableLanguage: ["English", "Arabic"],
    areaServed: ["SA", "AE", "QA", "KW", "BH", "OM"],
  },
};
