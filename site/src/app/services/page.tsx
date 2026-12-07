import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Auto Repair Services in Bryan, TX",
  description:
    "Oil changes, brakes, engine diagnostics, A/C and heating, transmission, suspension, electrical and preventive maintenance. Full-service auto repair in Bryan, TX since 1978.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services" }])} />
      <PageHead
        form="Services · Work performed"
        title="Full-service auto repair"
        lede="From oil changes to major engine work, our family handles it all. No upsells, no surprises. Just straight talk from people who know cars."
        crumbs={[{ name: "Services" }]}
      />

      <section className="bg-door">
        <div className="wrap py-16 lg:py-24">
          <ol className="space-y-16 lg:space-y-24">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <figure className={`photo lg:col-span-5 ${i % 2 ? "lg:order-2 lg:rotate-[1.2deg]" : "lg:rotate-[-1.2deg]"}`}>
                  <div className="relative aspect-[3/2] overflow-hidden bg-ink">
                    <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
                  </div>
                </figure>
                <div className="lg:col-span-7">
                  <p className="text-sm text-sign">Service {s.no}</p>
                  <h2 className="mt-2 text-[clamp(2.4rem,6vw,4.4rem)]">
                    <Link href={`/services/${s.slug}`} className="hover:text-sign">
                      {s.name}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-2xl text-lg">{s.lede}</p>
                  <ul className="mt-5 grid max-w-2xl gap-x-8 border-t border-ink/25 sm:grid-cols-2">
                    {s.items.slice(0, 4).map((it) => (
                      <li key={it} className="py-2 text-[0.88rem]">
                        {it}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.slug}`} className="link mt-5 inline-block text-lg">
                    {s.name}: everything it covers →
                  </Link>
                </div>
              </li>
            ))}
          </ol>

          <div id="fleet" className="mt-20 scroll-mt-24 border-2 border-ink bg-white/50 p-6 sm:p-10 lg:mt-28">
            <p className="tag text-sign">Also worth knowing</p>
            <h2 className="mt-3 text-[clamp(2.2rem,5.5vw,4rem)]">Fleet and business vehicles</h2>
            <p className="mt-4 max-w-3xl text-lg">
              We work on fleet and business vehicles. Which van or truck has been making a noise? Which one is due for service? Which
              one are you not sure about? Call us, tell us what you run and what it is used for, and we will talk through what makes
              sense.
            </p>
            <p className="mt-5">
              <a href="tel:+19797797484" className="font-display font-extrabold tracking-tight [font-stretch:82%] text-[2.4rem] text-sign underline decoration-sign decoration-4 underline-offset-4">
                (979) 779-7484
              </a>
            </p>
          </div>
        </div>
      </section>
      <CtaBand title="Not sure which one it is?" body="Tell us what the car is doing. We will figure out which of these it falls under, and tell you before any work begins." />
    </>
  );
}
