import type { Metadata } from "next";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = localeParam || "en";
  const isFrench = locale === "fr";

  return {
    title: isFrench
      ? "Habitat Nueva - Services de Construction Professionnels"
      : "Habitat Nueva - Professional Construction Services",
    description: isFrench
      ? "Services professionnels de construction et rénovation. Excellence en construction depuis 1999."
      : "Professional construction and renovation services. Building excellence since 1999.",
    alternates: {
      languages: {
        en: "/en",
        fr: "/fr",
        "x-default": "/en",
      },
      canonical: `/${locale}`,
    },
    openGraph: {
      title: isFrench
        ? "Habitat Nueva - Services de Construction Professionnels"
        : "Habitat Nueva - Professional Construction Services",
      description: isFrench
        ? "Services professionnels de construction et rénovation. Excellence en construction depuis 1999."
        : "Professional construction and renovation services. Building excellence since 1999.",
      type: "website",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  await params; // Ensure params is awaited (even though we don't use it here)
  return <>{children}</>;
}
