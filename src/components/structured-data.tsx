import Script from "next/script";

type StructuredDataProps = {
  locale: string;
};

export function StructuredData({ locale }: StructuredDataProps) {
  const isFrench = locale === "fr";
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://goupil.example.com";

  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Goupil Construction",
    alternateName: "Habitat Nueva",
    url: baseUrl,
    logo: `${baseUrl}/HabitaNuevaLogo.png`,
    description: isFrench
      ? "Entrepreneur général avec licence RBQ et garantie GCR. Spécialisé en rénovation salle de bain, rénovation cuisine, agrandissement maison à Longueuil, Québec. Constructeur résidentiel et commercial."
      : "General contractor with RBQ license and GCR warranty. Specializing in bathroom renovation, kitchen renovation, home extension in Longueuil, Quebec. Residential and commercial construction.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Longueuil",
      addressRegion: "QC",
      addressCountry: "CA",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      availableLanguage: ["en", "fr"],
    },
    sameAs: [
      "https://www.instagram.com/habitatnueva/",
      "https://www.facebook.com/habitatnueva",
    ],
  };

  // LocalBusiness Schema
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#organization`,
    name: "Goupil Construction",
    image: `${baseUrl}/HabitaNuevaLogo.png`,
    description: isFrench
      ? "Entrepreneur général avec licence RBQ et garantie GCR. Spécialisé en rénovation salle de bain, rénovation cuisine, agrandissement maison, construction résidentielle et commerciale à Longueuil, Québec."
      : "General contractor with RBQ license and GCR warranty. Specializing in bathroom renovation, kitchen renovation, home extension, residential and commercial construction in Longueuil, Quebec.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Longueuil",
      addressRegion: "QC",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "45.5369",
      longitude: "-73.5103",
    },
    url: baseUrl,
    telephone: "+1-XXX-XXX-XXXX", // Update with actual phone number
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    areaServed: {
      "@type": "City",
      name: "Longueuil",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: isFrench ? "Services de Construction" : "Construction Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: isFrench ? "Rénovation Résidentielle" : "Residential Renovation",
            description: isFrench
              ? "Rénovation complète de maisons, cuisines, salles de bain"
              : "Complete home, kitchen, and bathroom renovations",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: isFrench ? "Agrandissement" : "Home Extension",
            description: isFrench
              ? "Agrandissement et extension de maisons"
              : "Home extensions and additions",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: isFrench ? "Construction Commerciale" : "Commercial Construction",
            description: isFrench
              ? "Construction et rénovation de bâtiments commerciaux"
              : "Commercial building construction and renovation",
          },
        },
      ],
    },
  };

  // Website Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Goupil Construction",
    url: baseUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${baseUrl}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}

