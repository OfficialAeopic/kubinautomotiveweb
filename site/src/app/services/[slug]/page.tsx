import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { SERVICES, getService } from "@/lib/services";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.name} in Bryan, TX`,
    description: s.lede.slice(0, 155),
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  const idx = SERVICES.findIndex((x) => x.slug === s.slug);
  const next = SERVICES[(idx + 1) % SERVICES.length];

  const photo = (
    <figure className={`print tape ${s.layout === "left" ? "rotate-[-1.4deg]" : "rotate-[1.4deg]"}`}>
      <div className={`relative overflow-hidden bg-ink ${s.layout === "band" ? "aspect-[16/7]" : "aspect-[4/3]"}`}>
        <Image src={s.image} alt={s.alt} fill priority sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
      </div>
      <figcaption className="pen px-1 pt-2 text-[1.5rem]">{s.aside}</figcaption>
    </figure>
  );

  const signs = (
    <div className="border-2 border-ink bg-white/55 p-5 sm:p-6">
      <p className="label">Customer states</p>
      <ul className="mt-3 space-y-2">
        {s.signs.map((x) => (
          <li key={x} className="pen text-[1.6rem] leading-tight">
            &ldquo;{x}.&rdquo;
          </li>
        ))}
      </ul>
      <p className="typed mt-4 text-[0.8rem] text-ink-soft">
        If any of that sounds familiar, call and tell us what you are seeing. We will explain it in plain words.
      </p>
    </div>
  );

  const lines = (
    <div>
      <div className="flex items-baseline justify-between border-b-2 border-ink pb-2">
        <p className="label">What this covers</p>
        <p className="typed text-sm text-stamp">Line {s.no}</p>
      </div>
      <ol>
        {s.items.map((it, i) => (
          <li key={it} className="grid grid-cols-[2.25rem_1fr] items-baseline border-b border-rule py-3">
            <span className="typed text-sm text-ink-soft">{i + 1}.</span>
            <span className="text-lg font-medium">{it}</span>
          </li>
        ))}
      </ol>
    </div>
  );

  const body = (
    <div className="space-y-5 text-lg">
      {s.body.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.lede,
          areaServed: ["Bryan, TX", "College Station, TX", "Brazos Valley"],
          provider: { "@id": `${SITE.url}/#shop` },
          url: `${SITE.url}/services/${s.slug}`,
        }}
      />
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }])} />
      <PageHead
        form={`Line ${s.no} · ${s.name}`}
        title={s.headline}
        lede={s.lede}
        crumbs={[{ name: "Services", path: "/services" }, { name: s.name }]}
      />

      <section className="paper on-paper perf-top">
        <div className="wrap py-16 lg:py-24">
          {s.layout === "band" ? (
            <div className="space-y-12">
              {photo}
              <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr_0.9fr] lg:gap-10">
                {body}
                {lines}
                {signs}
              </div>
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div className={`space-y-10 ${s.layout === "right" ? "lg:order-2" : ""}`}>
                {photo}
                {signs}
              </div>
              <div className="space-y-10">
                {body}
                {lines}
              </div>
            </div>
          )}

          <div className="mt-16 grid gap-6 border-t-2 border-dashed border-rule pt-10 md:grid-cols-[1fr_auto] md:items-center">
            <div className="flex flex-wrap items-center gap-6">
              <span className="stamp stamp-lg">You approve first</span>
              <p className="max-w-lg text-lg">
                We inspect first, then we explain what we found and what it will cost. You approve before any work begins.{" "}
                <Link href="/estimates" className="link-pen">
                  How estimates work
                </Link>
              </p>
            </div>
            <Link href={`/contact?service=${s.slug}`} className="btn btn-ink">
              Schedule this service
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-counter-2 text-paper">
        <div className="wrap py-14 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(2rem,5vw,3.4rem)]">Other lines on the order</h2>
            <Link href={`/services/${next.slug}`} className="label text-gold hover:text-gold-light">
              Next: {next.name} →
            </Link>
          </div>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-sm bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="flex h-full flex-col bg-counter-2 p-5 transition-colors hover:bg-counter-3">
                  <span className="typed text-xs text-gold">{o.no}</span>
                  <span className="display mt-1 text-[1.7rem]">{o.name}</span>
                  <span className="mt-1 text-sm text-silver">{o.short}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="flex h-full flex-col justify-center bg-gold p-5 text-counter transition-colors hover:bg-gold-light">
                <span className="display text-[1.7rem]">All services →</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <CtaBand title={`Call about ${s.name.toLowerCase().replace("a/c", "A/C")}.`} concern={s.slug} />
    </>
  );
}
