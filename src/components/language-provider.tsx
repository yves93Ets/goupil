"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname } from "next/navigation";

type Language = "en" | "fr";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      title: "Building Your Dreams Into Reality",
      subtitle: "Professional construction and renovation services",
      cta: "Get Started",
      badge: "Professional Construction Services",
      stats: {
        projects: "150+",
        projectsLabel: "Projects Completed",
        experience: "25+",
        experienceLabel: "Years Experience",
        satisfaction: "98%",
        satisfactionLabel: "Client Satisfaction",
      },
    },
    about: {
      title: "About Us",
      subtitle: "Building excellence since 1999",
      description:
        "We specialize in creating exceptional spaces that blend modern design with sustainable construction practices.",
    },
    services: {
      title: "Our Services",
      subtitle: "Comprehensive construction solutions",
      residential: "Residential Construction",
      commercial: "Commercial Projects",
      renovation: "Renovation & Remodeling",
    },
    projects: {
      title: "Our Projects",
      subtitle: "Discover our latest work",
      viewAll: "View All Projects",
      description:
        "Modern construction with sustainable materials and innovative design solutions.",
      items: {
        office: {
          title: "Modern Office Complex",
          category: "Commercial",
        },
        villa: {
          title: "Luxury Residential Villa",
          category: "Residential",
        },
        warehouse: {
          title: "Industrial Warehouse",
          category: "Industrial",
        },
        bathroom: {
          title: "Modern Bathroom Renovation",
          category: "Renovation",
        },
        kitchen: {
          title: "Kitchen Renovation",
          category: "Renovation",
        },
        extension: {
          title: "Home Extension",
          category: "Residential",
        },
      },
    },
    contact: {
      title: "Get in Touch",
      subtitle: "Let's discuss your project",
      name: "Full Name",
      email: "Email",
      message: "Message",
      send: "Send Message",
      infoTitle: "Contact Information",
      address: "Address",
      phone: "Phone",
      rbqLicense: "RBQ License",
      addressValue: "367 rue des Sarcelles\nSt-Jean-sur-Richelieu, QC J2W 0H5",
      phoneValue: "(514) 516-3171",
      rbqValue: "5713-6418-01",
    },
    footer: {
      companyName: "Habitat Nueva",
      description: "General contractor | Construction and Renovation",
      copyright: "© 2024 Habitat Nueva. All rights reserved.",
      address: "Address",
      phone: "Phone",
      rbqLicense: "RBQ License",
      addressValue: "367 rue des Sarcelles\nSt-Jean-sur-Richelieu, QC J2W 0H5",
      phoneValue: "(514) 516-3171",
      rbqValue: "5713-6418-01",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Services",
      projects: "Projets",
      contact: "Contact",
    },
    hero: {
      title: "Construisons vos rêves",
      subtitle: "Services professionnels de construction et rénovation",
      cta: "Commencer",
      badge: "Services de Construction Professionnels",
      stats: {
        projects: "150+",
        projectsLabel: "Projets Réalisés",
        experience: "25+",
        experienceLabel: "Années d'Expérience",
        satisfaction: "98%",
        satisfactionLabel: "Satisfaction Client",
      },
    },
    about: {
      title: "À propos",
      subtitle: "Excellence en construction depuis 1999",
      description:
        "Nous nous spécialisons dans la création d'espaces exceptionnels qui allient design moderne et pratiques de construction durables.",
    },
    services: {
      title: "Nos Services",
      subtitle: "Solutions de construction complètes",
      residential: "Construction Résidentielle",
      commercial: "Projets Commerciaux",
      renovation: "Rénovation & Transformation",
    },
    projects: {
      title: "Nos Projets",
      subtitle: "Découvrez nos derniers travaux",
      viewAll: "Voir tous les projets",
      description:
        "Construction moderne avec des matériaux durables et des solutions de design innovantes.",
      items: {
        office: {
          title: "Complexe de Bureaux Moderne",
          category: "Commercial",
        },
        villa: {
          title: "Villa Résidentielle de Luxe",
          category: "Résidentiel",
        },
        warehouse: {
          title: "Entrepôt Industriel",
          category: "Industriel",
        },
        bathroom: {
          title: "Rénovation de Salle de Bain Moderne",
          category: "Rénovation",
        },
        kitchen: {
          title: "Rénovation de Cuisine",
          category: "Rénovation",
        },
        extension: {
          title: "Agrandissement de Maison",
          category: "Résidentiel",
        },
      },
    },
    contact: {
      title: "Contactez-nous",
      subtitle: "Discutons de votre projet",
      name: "Nom complet",
      email: "Email",
      message: "Message",
      send: "Envoyer",
      infoTitle: "Informations de contact",
      address: "Adresse",
      phone: "Téléphone",
      rbqLicense: "Licence RBQ",
      addressValue: "367 rue des Sarcelles\nSt-Jean-sur-Richelieu, QC J2W 0H5",
      phoneValue: "(514) 516-3171",
      rbqValue: "5713-6418-01",
    },
    footer: {
      companyName: "Habitat Nueva",
      description: "Entrepreneur général | Construction et Rénovation",
      copyright: "© 2024 Habitat Nueva. Tous droits réservés.",
      address: "Adresse",
      phone: "Téléphone",
      rbqLicense: "Licence RBQ",
      addressValue: "367 rue des Sarcelles\nSt-Jean-sur-Richelieu, QC J2W 0H5",
      phoneValue: "(514) 516-3171",
      rbqValue: "5713-6418-01",
    },
  },
};

// Helper function to get translation
const getTranslation = (key: string, lang: Language): string => {
  const keys = key.split(".");
  let value: any = translations[lang];

  for (const k of keys) {
    value = value?.[k];
  }

  return value || key;
};

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: (key: string) => getTranslation(key, "en"),
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Extract locale from pathname (e.g., /en/... or /fr/...)
  const match = pathname.match(/^\/(en|fr)(\/|$)/);
  const localeFromUrl = (match ? match[1] : "en") as Language;
  
  const [language, setLanguage] = useState<Language>(localeFromUrl);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Sync language with URL locale
    if (localeFromUrl && localeFromUrl !== language) {
      setLanguage(localeFromUrl);
    }
  }, [localeFromUrl]);

  // Debug language changes
  useEffect(() => {
    console.log("LanguageProvider - Language changed to:", language);
  }, [language]);

  const t = (key: string): string => {
    const translation = getTranslation(key, language);
    console.log(
      `LanguageProvider - Translation for "${key}" in "${language}":`,
      translation
    );
    return translation;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  return context;
}
