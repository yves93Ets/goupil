// Dynamic sitemap for Next.js App Router with enhanced SEO
import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://goupil.example.com";
  const locales = ["en", "fr"];
  const routes = [
    { path: "", priority: "1.0", changefreq: "weekly" },
    { path: "about", priority: "0.8", changefreq: "monthly" },
    { path: "services", priority: "0.9", changefreq: "monthly" },
    { path: "projects", priority: "0.9", changefreq: "weekly" },
    { path: "contact", priority: "0.7", changefreq: "monthly" },
  ];
  
  const now = new Date().toISOString();
  
  // Generate URLs for each locale and route combination
  const urls = locales
    .flatMap((locale) =>
      routes.map((route) => {
        const path = route.path ? `/${locale}/${route.path}` : `/${locale}`;
        const enPath = route.path ? `/en/${route.path}` : "/en";
        const frPath = route.path ? `/fr/${route.path}` : "/fr";
        
        return `<url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}${enPath}" />
    <xhtml:link rel="alternate" hreflang="fr" href="${baseUrl}${frPath}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${enPath}" />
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
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate",
    },
  });
}
