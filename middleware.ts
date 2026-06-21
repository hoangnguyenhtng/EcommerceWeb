import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // Legacy route: /products → /shop
  if (pathname === "/products" || pathname.startsWith("/products/")) {
    const shopPath = pathname.replace(/^\/products/, "/shop") || "/shop";
    return NextResponse.redirect(new URL(shopPath, request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
