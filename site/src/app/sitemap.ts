import type { MetadataRoute } from "next";
import { AREAS } from "@/lib/areas";
import { getAllPosts, getCategories, getPostsByCategory } from "@/lib/blog";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE.url}${p}`;
  const posts = getAllPosts();
  const newest = posts[0] ? new Date(posts[0].date) : undefined;
  return [
    { url: u("/"), priority: 1 },
    { url: u("/services"), priority: 0.9 },
    ...SERVICES.map((s) => ({ url: u(`/services/${s.slug}`), priority: 0.8 })),
    { url: u("/estimates"), priority: 0.6 },
    { url: u("/about"), priority: 0.6 },
    { url: u("/reviews"), priority: 0.5 },
    { url: u("/service-area"), priority: 0.8 },
    ...AREAS.map((a) => ({ url: u(`/service-area/${a.slug}`), priority: 0.7 })),
    { url: u("/contact"), priority: 0.8 },
    { url: u("/careers"), priority: 0.3 },
    { url: u("/blog"), priority: 0.7, lastModified: newest },
    // Only categories that have posts.
    ...getCategories()
      .filter((c) => getPostsByCategory(c).length > 0)
      .map((c) => ({ url: u(`/blog/category/${c}`), priority: 0.4 })),
    ...posts.map((p) => ({ url: u(p.permalink), lastModified: new Date(p.date), priority: 0.6 })),
  ];
}
