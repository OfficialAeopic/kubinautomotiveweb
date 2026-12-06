import { SITE } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** No aggregateRating and no review markup: we have no verified reviews to cite. */
export const LOCAL_BUSINESS = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": `${SITE.url}/#shop`,
  name: SITE.name,
  url: SITE.url,
  telephone: "+1-979-779-7484",
  email: SITE.email,
  foundingDate: "1978",
  image: `${SITE.url}/photos/kubin-sign-today.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.street,
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    postalCode: SITE.zip,
    addressCountry: "US",
  },
  areaServed: ["Bryan, TX", "College Station, TX", "Brazos Valley"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:30",
      closes: "17:30",
    },
  ],
  sameAs: [SITE.facebook],
};

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE.url}${it.path}` })),
  };
}
