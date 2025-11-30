import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  const staticFileExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico', '.webp', '.woff', '.woff2', '.ttf', '.eot', '.css', '.js', '.json', '.xml', '.pdf'];
  const isStaticFile = staticFileExtensions.some(ext => pathname.toLowerCase().endsWith(ext));
  
  if (isStaticFile) {
    return NextResponse.next();
  }
  
  // Check if the pathname already starts with a locale
  const pathnameHasLocale = /^\/(en|fr)(\/|$)/.test(pathname);
  
  // If the root path is accessed, redirect to default locale (en)
  if (pathname === "/") {
    const locale = getLocale(request) || "en";
    return NextResponse.redirect(new URL(`/${locale}`, request.url));
  }
  
  // If pathname doesn't have a locale and it's not the root, redirect to add locale
  if (!pathnameHasLocale && pathname !== "/") {
    const locale = getLocale(request) || "en";
    return NextResponse.redirect(new URL(`/${locale}${pathname}`, request.url));
  }
  
  return NextResponse.next();
}

function getLocale(request: NextRequest): string | null {
  // Check Accept-Language header
  const acceptLanguage = request.headers.get("accept-language");
  if (acceptLanguage) {
    // Parse Accept-Language header
    const languages = acceptLanguage
      .split(",")
      .map((lang) => {
        const [locale, q = "q=1"] = lang.trim().split(";");
        const quality = parseFloat(q.replace("q=", ""));
        return { locale: locale.toLowerCase().split("-")[0], quality };
      })
      .sort((a, b) => b.quality - a.quality);
    
    // Check if French is preferred
    if (languages.some((lang) => lang.locale === "fr")) {
      return "fr";
    }
    // Default to English
    if (languages.some((lang) => lang.locale === "en")) {
      return "en";
    }
  }
  
  return null;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - sitemap.xml (sitemap)
     * - robots.txt (robots file)
     * Note: Static files are handled in the middleware function itself
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};

