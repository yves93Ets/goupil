"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function HtmlLang() {
  const pathname = usePathname();
  
  useEffect(() => {
    // Extract locale from pathname
    const match = pathname.match(/^\/(en|fr)(\/|$)/);
    const locale = match ? match[1] : "en";
    
    // Update the html lang attribute
    if (document.documentElement) {
      document.documentElement.lang = locale;
    }
  }, [pathname]);

  return null;
}

