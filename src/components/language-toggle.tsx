"use client";


import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function LanguageToggle() {
  const pathname = usePathname();
  // Extract current locale from pathname (assumes /en/... or /fr/...)
  const match = pathname.match(/^\/(en|fr)(\/|$)/);
  const currentLocale = match ? match[1] : "en";
  const nextLocale = currentLocale === "en" ? "fr" : "en";
  // Replace the locale in the pathname
  const nextPath = pathname.replace(/^\/(en|fr)/, `/${nextLocale}`);

  return (
    <Link
      href={nextPath}
      className="px-3 py-2 text-sm font-medium text-gray-900 dark:text-white hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200"
      aria-label={`Switch language to ${nextLocale === "en" ? "English" : "Français"}`}
      prefetch={false}
    >
      {nextLocale.toUpperCase()}
    </Link>
  );
}
