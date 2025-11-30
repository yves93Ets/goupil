import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";
import { HtmlLang } from "@/components/html-lang";
import type { Metadata } from "next";

const inter = Inter({ subsets: ["latin"] });

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://goupil.example.com";

export const metadata: Metadata = {
  title: "Goupil Construction - Professional Construction Services | Renovation & Extension",
  description: "General contractor with RBQ license and GCR warranty in Longueuil. Specializing in bathroom renovation, kitchen renovation, home extension, residential work. Quebec builder. Building excellence since 1999.",
  keywords: "RBQ license, GCR construction, home extension, residential work, GCR warranty, construction, renovation, general contractor, Longueuil, kitchen renovation, bathroom renovation, Quebec builder, house renovation, residential construction",
  alternates: {
    languages: {
      en: "/en",
      fr: "/fr",
      "x-default": "/en",
    },
    canonical: baseUrl,
  },
  openGraph: {
    title: "Goupil Construction - Professional Construction Services",
    description: "Professional construction and renovation services. Licensed general contractor with RBQ license, GCR warranty.",
    type: "website",
    url: baseUrl,
    siteName: "Goupil Construction",
    images: [
      {
        url: `${baseUrl}/HabitaNuevaLogo.png`,
        width: 1200,
        height: 630,
        alt: "Goupil Construction - Professional Construction Services",
      },
    ],
    locale: "en_CA",
    alternateLocale: "fr_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Goupil Construction - Professional Construction Services",
    description: "Professional construction and renovation services. Licensed general contractor with RBQ license, GCR warranty.",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="alternate" hrefLang="en" href="/en" />
        <link rel="alternate" hrefLang="fr" href="/fr" />
        <link rel="alternate" hrefLang="x-default" href="/en" />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <HtmlLang />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
