import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { AREAS, getArea } from "@/lib/areas";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ city: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const a = getArea(city);
  if (!a) return {};
  return {
    title: `Auto Repair for ${a.name}, TX Drivers`,
    description: `Honest, family-owned auto repair for ${a.name} drivers. Kubin Automotive Service, 3515 S College Ave, Bryan, TX. Since 1978. Call (979) 779-7484.`,
    alternates: { canonical: `/service-area/${a.slug}` },
  };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const a = getArea(city);
  if (!a) notFound();
  const other = AREAS.find((x) => x.slug !== a.slug);
  const isBryan = a.slug === "bryan";

  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Find Us", path: "/service-area" }, { name: a.name, path: `/service-area/${a.slug}` }])} />
      <PageHead form={`Service area · ${a.name}, Texas`} title={a.headline} crumbs={[{ name: "Find Us", path: "/service-area" }, { name: a.name }]} />

      <section className="bg-door">
        <div className={`wrap grid gap-12 py-16 lg:gap-20 lg:py-24 ${isBryan ? "lg:grid-cols-[1.2fr_1fr]" : "lg:grid-cols-[1fr_1.2fr]"}`}>
          <div className={isBryan ? "" : "lg:order-2"}>
            <div className="space-y-5 text-xl">
              {a.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="font-display font-extrabold tracking-tight [font-stretch:82%] mt-8 text-[2.2rem] leading-tight">{a.note}</p>
          </div>
          <div className="self-start border-2 border-ink bg-white/55 p-6 sm:p-8">
            <p className="tag text-sign">Directions</p>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3rem)]">{a.getting.title}</h2>
            <p className="mt-4 text-lg">{a.getting.body}</p>
            <div className="mt-6 border-t border-ink/25">
              <p className="flex justify-between gap-4 py-2">
                <span className="tag">Shop</span>
                <span className="text-right text-sm">
                  {SITE.street}, {SITE.city}, {SITE.state}
                </span>
              </p>
              <p className="flex justify-between gap-4 py-2">
                <span className="tag">Hours</span>
                <span className="text-right text-sm">{SITE.hoursShort}</span>
              </p>
            </div>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-6 w-full sm:w-auto">
              Get directions
            </a>
          </div>
        </div>
      </section>

      <section className={isBryan ? "on-dark bg-night text-white" : "on-dark bg-ink text-white"}>
        <div className="wrap py-16 lg:py-24">
          <p className="tag text-gold">Who comes in from {a.name}</p>
          <ul className={`mt-8 grid gap-px bg-white/15 ${isBryan ? "md:grid-cols-3" : "md:grid-cols-1"}`}>
            {a.who.map((w, i) => (
              <li key={w.title} className={`${isBryan ? "bg-night" : "bg-ink md:grid md:grid-cols-[4rem_1fr_1.5fr] md:items-baseline md:gap-8"} p-6 sm:p-8`}>
                <span className="text-sm text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-2 text-[clamp(1.9rem,4vw,2.8rem)]">{w.title}</h2>
                <p className="mt-3 text-lg text-silver">{w.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-door">
        <div className="wrap py-16 lg:py-24">
          <p className="tag text-sign">Work performed for {a.name} drivers</p>
          <ul className="mt-6 grid border-t-2 border-ink sm:grid-cols-2 sm:gap-x-12">
            {SERVICES.map((s) => (
              <li key={s.slug} className="border-b border-ink/25">
                <Link href={`/services/${s.slug}`} className="flex items-baseline justify-between gap-4 py-3.5 hover:text-sign">
                  <span className="font-display font-extrabold tracking-tight [font-stretch:82%] text-[1.8rem]">{s.name}</span>
                  <span className="text-xs text-sign">{s.no}</span>
                </Link>
              </li>
            ))}
          </ul>
          {other && (
            <p className="mt-10 text-lg">
              Also see:{" "}
              <Link href={`/service-area/${other.slug}`} className="link">
                auto repair for {other.name} drivers
              </Link>{" "}
              and{" "}
              <Link href="/service-area" className="link">
                location and hours
              </Link>
              .
            </p>
          )}
        </div>
      </section>
      <CtaBand title={isBryan ? "See you on South College." : "Just up College Avenue."} />
    </>
  );
}
