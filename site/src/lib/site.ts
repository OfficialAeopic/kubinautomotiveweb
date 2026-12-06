/**
 * Business facts. Every value here is taken from the live site
 * (kubinautomotive.com) or the client context file. Do not add a claim
 * (warranty, certification, financing, review count) that is not confirmed
 * by Kolton in writing.
 */
export const SITE = {
  name: "Kubin Automotive Service",
  shortName: "Kubin Automotive",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.kubinautomotive.com",
  phone: "(979) 779-7484",
  phoneHref: "tel:+19797797484",
  email: "Kubin.Automotive@yahoo.com",
  street: "3515 S College Ave",
  city: "Bryan",
  state: "TX",
  zip: "77801",
  founded: 1978,
  hoursLine: "Monday to Friday, 7:30am to 5:30pm",
  hoursShort: "Mon to Fri 7:30am to 5:30pm",
  weekend: "Saturday and Sunday: closed",
  rule: "Fix what needs fixing, charge a fair price, never oversell.",
  mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=3515+S+College+Ave,+Bryan,+TX+77801",
  mapsEmbed: "https://www.google.com/maps?q=3515+S+College+Ave,+Bryan,+TX+77801&output=embed",
  googleReviewsUrl: "https://www.google.com/search?q=Kubin+Automotive+Service+3515+S+College+Ave+Bryan+TX",
  facebook: "https://www.facebook.com/KubinAutomotiveService",
} as const;

export const IS_PRODUCTION_SITE = process.env.NEXT_PUBLIC_DEPLOY_ENV === "production";

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/estimates", label: "Estimates" },
  { href: "/about", label: "Our Story" },
  { href: "/blog", label: "Shop Notes" },
  { href: "/reviews", label: "Reviews" },
  { href: "/service-area", label: "Find Us" },
] as const;
