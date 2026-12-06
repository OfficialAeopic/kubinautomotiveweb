import { blog } from "#velite";

export type Post = (typeof blog)[number];

export const CATEGORY_LABELS: Record<string, string> = {
  seasonal: "Seasonal",
  "warning-signs": "Warning Signs",
  maintenance: "Maintenance",
  local: "Bryan & College Station",
  "shop-news": "Shop News",
};

export const CATEGORY_BLURBS: Record<string, string> = {
  seasonal: "What the time of year asks of a car.",
  "warning-signs": "Sounds, smells, lights and shakes, in plain words.",
  maintenance: "The small services that keep big repairs away.",
  local: "Notes for drivers in Bryan, College Station and the Brazos Valley.",
  "shop-news": "News from 3515 S College Ave.",
};

export function getAllPosts(): Post[] {
  return blog
    .filter((p) => !p.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPost(slug: string) {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string) {
  return getAllPosts().filter((p) => p.category === category);
}

export function getCategories() {
  return Object.keys(CATEGORY_LABELS);
}

/** Dates are pinned to Bryan local time so server (UTC) and browser agree. */
export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}
