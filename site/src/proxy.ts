import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, accessToken } from "@/lib/access";

/**
 * STAGING GATE. Next 16 uses proxy.ts (not middleware.ts).
 * SITE_PASSWORD unset = gate off, so local dev and the live site are unaffected.
 * The live site must NOT set SITE_PASSWORD.
 */
export async function proxy(request: NextRequest) {
  const password = process.env.SITE_PASSWORD;
  if (!password) return NextResponse.next();

  const expected = await accessToken(password);
  if (request.cookies.get(ACCESS_COOKIE)?.value === expected) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/access";
  url.search = "";
  url.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(url);
}

export const config = {
  // Static media, robots.txt and the gate itself are exempt. Every page is gated.
  matcher: [
    "/((?!access|api/access|_next/static|_next/image|favicon.png|apple-touch-icon.png|robots.txt|.*\\.(?:png|jpg|jpeg|svg|ico|webp|avif|woff2?)$).*)",
  ],
};
