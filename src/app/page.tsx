import React from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Goupil Construction - Professional Construction Services",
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
    title: "Goupil Construction - Professional Construction Services",
    description: "Professional construction and renovation services. Building excellence since 1999.",
    type: "website",
  },
};

// This page will be redirected by middleware, but we keep it for fallback
export default function Home() {
  // Fallback redirect in case middleware doesn't catch it
  redirect("/en");
}
