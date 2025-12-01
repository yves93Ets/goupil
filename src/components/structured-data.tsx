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
    name: "Habitat Nueva",
    alternateName: "Habitat Nueva",
    url: baseUrl,
    logo: `${baseUrl}/HabitaNuevaLogo.png`,
    description: isFrench
      ? "Entrepreneur général avec licence RBQ et garantie GCR. Spécialisé en rénovation salle de bain, rénovation cuisine, agrandissement maison à St-Jean-sur-Richelieu, Québec. Constructeur résidentiel et commercial."
      : "General contractor with RBQ license and GCR warranty. Specializing in bathroom renovation, kitchen renovation, home extension in St-Jean-sur-Richelieu, Quebec. Residential and commercial construction.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "367 rue des Sarcelles",
      addressLocality: "St-Jean-sur-Richelieu",
      addressRegion: "QC",
      postalCode: "J2W 0H5",
      addressCountry: "CA",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-514-516-3171",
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
    name: "Habitat Nueva",
    image: `${baseUrl}/HabitaNuevaLogo.png`,
    description: isFrench
      ? "Entrepreneur général avec licence RBQ et garantie GCR. Spécialisé en rénovation salle de bain, rénovation cuisine, agrandissement maison, construction résidentielle et commerciale à St-Jean-sur-Richelieu, Québec."
      : "General contractor with RBQ license and GCR warranty. Specializing in bathroom renovation, kitchen renovation, home extension, residential and commercial construction in St-Jean-sur-Richelieu, Quebec.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "367 rue des Sarcelles",
      addressLocality: "St-Jean-sur-Richelieu",
      addressRegion: "QC",
      postalCode: "J2W 0H5",
      addressCountry: "CA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "45.3074",
      longitude: "-73.2620",
    },
    url: baseUrl,
    telephone: "+1-514-516-3171",
    identifier: {
      "@type": "PropertyValue",
      name: "RBQ License",
      value: "5713-6418-01",
    },
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    areaServed: [
      {
        "@type": "City",
        name: "St-Jean-sur-Richelieu",
      },
      {
        "@type": "City",
        name: "Longueuil",
      },
      {
        "@type": "State",
        name: "Quebec",
      },
    ],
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
    name: "Habitat Nueva",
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

