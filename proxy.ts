import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// parked: redirect that sent / and every public path to /en. English is the root.
// Restore by returning this redirect and removing the rewrite below.
// export function proxy(request: NextRequest) {
//   const { pathname } = request.nextUrl;
//   if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();
//   const url = request.nextUrl.clone();
//   url.pathname = `/en${pathname === "/" ? "" : pathname}`;
//   return NextResponse.redirect(url);
// }

const INTERNAL_LOCALE = "/en";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (["/buy", "/sell", "/en/buy", "/en/sell"].includes(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/properties";
    return NextResponse.redirect(url, 308);
  }

  if (pathname === INTERNAL_LOCALE || pathname.startsWith(`${INTERNAL_LOCALE}/`)) {
    const url = request.nextUrl.clone();
    const rest = pathname.slice(INTERNAL_LOCALE.length);
    url.pathname = rest === "" ? "/" : rest;
    // Permanent duplicate of the canonical root path: a 308 consolidates signals.
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `${INTERNAL_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
