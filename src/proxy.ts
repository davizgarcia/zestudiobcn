import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["es", "en", "ca"];
const defaultLocale = "es";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirect if there is no locale
  request.nextUrl.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Excluye rutas internas y cualquier archivo con extension (favicon, icon.png, og-image.jpg...)
    '/((?!_next|images|logos|audio|.*\\..*).*)',
  ],
};
