// Simple dynamic sitemap for Next.js App Router
import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://goupil.example.com"; // Change to your real domain
  const locales = ["en", "fr"];
  const routes = ["", "about", "services", "projects", "contact"];
  
  // Generate URLs for each locale and route combination
  const urls = locales
    .flatMap((locale) =>
      routes.map((route) => {
        const path = route ? `/${locale}/${route}` : `/${locale}`;
        return `<url>
    <loc>${baseUrl}${path}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}/en${route ? `/${route}` : ""}" />
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}/fr${route ? `/${route}` : ""}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/en${route ? `/${route}` : ""}" />
  </url>`;
      })
    )
    .join("\n");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  ${urls}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
