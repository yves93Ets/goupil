import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";
import { HtmlLang } from "@/components/html-lang";
import type { Metadata } from "next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Habitat Nueva - Professional Construction Services",
  description: "Professional construction and renovation services. Building excellence since 1999.",
  alternates: {
    languages: {
      en: "/en",
      fr: "/fr",
      "x-default": "/en",
    },
    canonical: "/",
  },
  openGraph: {
    title: "Habitat Nueva - Professional Construction Services",
    description: "Professional construction and renovation services. Building excellence since 1999.",
    type: "website",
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
