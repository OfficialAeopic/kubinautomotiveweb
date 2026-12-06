import type { MetadataRoute } from "next";
import { IS_PRODUCTION_SITE, SITE } from "@/lib/site";

/** FAIL-CLOSED: anything that is not explicitly the production deploy keeps every crawler out. */
export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION_SITE) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/access"] }], sitemap: `${SITE.url}/sitemap.xml` };
}
