import type { Metadata } from "next";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://goupil.example.com";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam || "en";
  const isFrench = locale === "fr";

  const title = isFrench
    ? "Goupil Construction - Services de Construction Professionnels | Rénovation & Agrandissement"
    : "Goupil Construction - Professional Construction Services | Renovation & Extension";
  
  const description = isFrench
    ? "Entrepreneur général avec licence RBQ et garantie GCR à Longueuil. Spécialisé en rénovation salle de bain, rénovation cuisine, agrandissement maison. Constructeur Québec. Excellence depuis 1999."
    : "General contractor with RBQ license and GCR warranty in Longueuil. Specializing in bathroom renovation, kitchen renovation, home extension, residential work. Quebec builder. Building excellence since 1999.";

  return {
    title,
    description,
    keywords: isFrench
      ? "maison, licence RBQ, entrepreneur général, rénovation salle de bain, rénovation cuisine, agrandissement maison, garantie GCR, constructeur Québec, rénovation Longueuil, construction, rénovation, Longueuil, GCR construction, entrepreneur général Longueuil, rénovation maison, construction résidentielle"
      : "RBQ license, GCR construction, home extension, residential work, GCR warranty, construction, renovation, general contractor, Longueuil, kitchen renovation, bathroom renovation, Quebec builder, house renovation, residential construction",
    alternates: {
      languages: {
        en: "/en",
        fr: "/fr",
        "x-default": "/en",
      },
      canonical: `${baseUrl}/${locale}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: isFrench ? "fr_CA" : "en_CA",
      alternateLocale: isFrench ? "en_CA" : "fr_CA",
      url: `${baseUrl}/${locale}`,
      siteName: "Goupil Construction",
      images: [
        {
          url: `${baseUrl}/HabitaNuevaLogo.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}/HabitaNuevaLogo.png`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  await params; // Ensure params is awaited (even though we don't use it here)
  return <>{children}</>;
}
