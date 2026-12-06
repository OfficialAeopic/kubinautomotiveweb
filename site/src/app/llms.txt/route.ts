import { getAllPosts } from "@/lib/blog";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${SITE.name}

> Family-owned auto repair shop at ${SITE.street}, ${SITE.city}, ${SITE.state} ${SITE.zip}. Founded in ${SITE.founded} by Frankie and Emma Kubin, carried forward by their son Kent, and run today by their grandson Kolton. One rule: ${SITE.rule}

- Phone: ${SITE.phone}
- Hours: ${SITE.hoursLine}. ${SITE.weekend}.
- Walk-ins welcome.
- Area: Bryan, College Station and the Brazos Valley, Texas.
- General automotive repair and maintenance. No tire work.

## Services
${SERVICES.map((s) => `- [${s.name}](${SITE.url}/services/${s.slug}): ${s.lede}`).join("\n")}

## Shop
- [Our story](${SITE.url}/about)
- [How estimates work](${SITE.url}/estimates): we inspect first, explain what we found and what it will cost, and you approve before any work begins.
- [Location and hours](${SITE.url}/service-area)
- [Request service](${SITE.url}/contact)

## Shop notes
${getAllPosts().map((p) => `- [${p.title}](${SITE.url}${p.permalink}): ${p.description}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
