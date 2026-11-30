import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["es", "en", "ca"];
const defaultLocale = "es";

/** Compara sin delatar por el tiempo cuantos caracteres coinciden */
function igual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diferencia = 0;
  for (let i = 0; i < a.length; i++) diferencia |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diferencia === 0;
}

/** El panel va con usuario y contrasena del navegador (autenticacion basica) */
function panelAutorizado(request: NextRequest): boolean {
  const usuario = process.env.PANEL_USUARIO;
  const clave = process.env.PANEL_CLAVE;
  // sin credenciales configuradas, el panel queda cerrado
  if (!usuario || !clave) return false;

  const cabecera = request.headers.get("authorization");
  if (!cabecera?.startsWith("Basic ")) return false;

  try {
    const descifrado = atob(cabecera.slice(6));
    const separador = descifrado.indexOf(":");
    if (separador < 0) return false;
    return (
      igual(descifrado.slice(0, separador), usuario) &&
      igual(descifrado.slice(separador + 1), clave)
    );
  } catch {
    return false;
  }
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/panel")) {
    if (panelAutorizado(request)) return NextResponse.next();
    return new NextResponse("Acceso restringido", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Panel Z Estudio BCN", charset="UTF-8"' },
    });
  }

  // la API no lleva idioma delante
  if (pathname.startsWith("/api")) return;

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
