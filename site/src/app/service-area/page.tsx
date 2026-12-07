import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, LOCAL_BUSINESS, breadcrumbs } from "@/components/json-ld";
import { MapReveal } from "@/components/map-reveal";
import { OpenNow } from "@/components/open-now";
import { PageHead } from "@/components/page-head";
import { AREAS } from "@/lib/areas";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Location, Hours and Service Area",
  description:
    "Kubin Automotive Service is at 3515 S College Ave, Bryan, TX 77801. Open Monday to Friday, 7:30am to 5:30pm. Serving Bryan, College Station and the Brazos Valley.",
  alternates: { canonical: "/service-area" },
};

export default function ServiceAreaPage() {
  return (
    <>
      <JsonLd data={LOCAL_BUSINESS} />
      <JsonLd data={breadcrumbs([{ name: "Find Us", path: "/service-area" }])} />
      <PageHead
        form="Find us · Location and hours"
        title="Same address on S. College since 1978"
        lede="We are not hard to find, and we are never hard to reach. Bryan, College Station, campus-area drivers and the whole Brazos Valley."
        crumbs={[{ name: "Find Us" }]}
      />

      <section className="bg-door">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-24">
          <div>
            <figure className="photo rotate-[-1.5deg]">
              <Image
                src="/photos/kubin-auto-sign.jpg"
                alt="Older film photo of two men under the maroon Kubin Automotive Service sign at 3515 S. College"
                width={750}
                height={533}
                priority
                sizes="(min-width: 1024px) 36rem, 88vw"
              />
              <figcaption className="font-display font-extrabold tracking-tight [font-stretch:82%] pt-2 text-center text-[1.4rem]">Same address, same family. South College Avenue since 1978.</figcaption>
            </figure>
            <dl className="mt-10 border-t-2 border-ink">
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-ink/25 py-4">
                <dt className="tag pt-1">Shop</dt>
                <dd className="text-lg">
                  {SITE.name}
                  <br />
                  {SITE.street}, {SITE.city}, {SITE.state} {SITE.zip}
                  <br />
                  <span className="text-ink-2">Parking in front of the shop.</span>
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-ink/25 py-4">
                <dt className="tag pt-1">Hours</dt>
                <dd className="text-lg">
                  <table className="w-full max-w-xs">
                    <tbody>
                      <tr>
                        <th scope="row" className="py-0.5 text-left font-normal">Monday to Friday</th>
                        <td className="text-right">7:30am to 5:30pm</td>
                      </tr>
                      <tr>
                        <th scope="row" className="py-0.5 text-left font-normal">Saturday</th>
                        <td className="text-right">Closed</td>
                      </tr>
                      <tr>
                        <th scope="row" className="py-0.5 text-left font-normal">Sunday</th>
                        <td className="text-right">Closed</td>
                      </tr>
                    </tbody>
                  </table>
                  <OpenNow className="mt-3 text-ink" />
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-ink/25 py-4">
                <dt className="tag pt-1">Phone</dt>
                <dd>
                  <a href={SITE.phoneHref} className="font-display font-extrabold tracking-tight [font-stretch:82%] text-[2.6rem] text-sign underline decoration-sign decoration-4 underline-offset-4">
                    {SITE.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="space-y-8">
            <MapReveal />
            <p className="text-lg">
              Walk-ins are welcome. If you prefer to plan ahead,{" "}
              <Link href="/contact" className="link">
                send a service request
              </Link>{" "}
              or call us to confirm availability.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-night text-white">
        <div className="wrap py-16 lg:py-24">
          <p className="tag text-gold">Who we see in the shop</p>
          <h2 className="mt-4 text-[clamp(2.8rem,7vw,5.5rem)]">Bryan, College Station and the Brazos Valley</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {AREAS.map((a) => (
              <Link key={a.slug} href={`/service-area/${a.slug}`} className="group block border border-white/20 p-6 transition-colors hover:border-bollard hover:bg-night-2 sm:p-8">
                <p className="tag text-gold">{a.kicker}</p>
                <h3 className="mt-3 text-[clamp(2.4rem,6vw,4rem)] group-hover:text-gold-light">{a.name}</h3>
                <p className="mt-3 text-silver">{a.intro[0]}</p>
                <p className="font-display font-extrabold tracking-tight [font-stretch:82%] mt-5 text-xl text-gold">Auto repair for {a.name} drivers →</p>
              </Link>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-lg text-silver">
            Coming from elsewhere in the Brazos Valley? We have serviced vehicles for students, families, and everyone in between. Call
            ahead and tell us what the car is doing.
          </p>
        </div>
      </section>
      <CtaBand title="Come see us this week." />
    </>
  );
}
