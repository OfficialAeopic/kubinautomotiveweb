/**
 * Staging access gate. The password lives in SITE_PASSWORD (Vercel env), never
 * in the repo. The cookie salt is namespaced `kubin-web:` so a session minted
 * on another preview can never validate here.
 */
export const ACCESS_COOKIE = "kubin_web_access";

export async function accessToken(password: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`kubin-web:${password}`));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Only same-origin relative paths. Never absolute or protocol-relative. */
export function safeNext(value: string | null | undefined): string {
  if (!value) return "/";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/";
  return value;
}
