import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const isProdSite = process.env.NEXT_PUBLIC_DEPLOY_ENV === "production";
// Vercel's preview toolbar loads from vercel.live. Allow it on previews only.
const isVercelPreview = process.env.VERCEL_ENV === "preview";
const live = isVercelPreview ? " https://vercel.live" : "";
const liveWs = isVercelPreview ? " https://vercel.live wss://ws-us3.pusher.com" : "";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${live}`,
  `style-src 'self' 'unsafe-inline'${live}`,
  `img-src 'self' data: blob:${isVercelPreview ? " https://vercel.live https://vercel.com" : ""}`,
  `font-src 'self'${isVercelPreview ? " https://vercel.live https://assets.vercel.com" : ""}`,
  `connect-src 'self'${isDev ? " ws:" : ""}${liveWs}`,
  // The map on /service-area only loads after the visitor asks for it.
  `frame-src https://www.google.com${live}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const nextConfig: NextConfig = {
  turbopack: {},
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },

  async redirects() {
    // Old live-site URLs keep working after cutover.
    return [
      { source: "/get-started", destination: "/contact", statusCode: 301 },
      { source: "/location", destination: "/service-area", statusCode: 301 },
    ];
  },

  async headers() {
    // FAIL-CLOSED: every deploy that is not explicitly production says noindex.
    const noindex = isProdSite ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }];
    return [
      {
        source: "/:path*",
        headers: [
          ...noindex,
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
