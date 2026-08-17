import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = request.headers.get("host") || "";
  const proto = request.headers.get("x-forwarded-proto");

  // Force 301 Permanent Redirect from http:// to https:// in production
  if (proto === "http" && !host.includes("localhost") && !host.includes("127.0.0.1")) {
    const httpsUrl = `https://${host}${pathname}${search}`;
    return NextResponse.redirect(httpsUrl, 301);
  }

  const response = NextResponse.next();

  // Enforce HSTS (HTTP Strict Transport Security) Preload Header
  response.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload"
  );

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (svg, images, models)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|fbx|obj)$).*)",
  ],
};
