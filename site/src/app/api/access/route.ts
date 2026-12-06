import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, accessToken, safeNext } from "@/lib/access";

const THIRTY_DAYS = 60 * 60 * 24 * 30;

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const submitted = String(form.get("password") ?? "");
  const next = safeNext(String(form.get("next") ?? "/"));
  const password = process.env.SITE_PASSWORD;

  if (!password || submitted !== password) {
    const denied = new URL("/access", request.url);
    denied.searchParams.set("next", next);
    denied.searchParams.set("error", "1");
    return NextResponse.redirect(denied, 303);
  }

  const response = NextResponse.redirect(new URL(next, request.url), 303);
  response.cookies.set(ACCESS_COOKIE, await accessToken(password), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: THIRTY_DAYS,
  });
  return response;
}
