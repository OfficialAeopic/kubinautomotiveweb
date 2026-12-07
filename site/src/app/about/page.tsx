import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story: Three Generations on South College Avenue",
  description:
    "Founded in 1978 by Frankie and Emma Kubin, carried forward by their son Kent, and run today by their grandson Kolton. The story of Kubin Automotive Service in Bryan, TX.",
  alternates: { canonical: "/about" },
};

const TIMELINE = [
  ["1978", "Frankie and Emma Kubin open Kubin Automotive Service on South College Avenue in Bryan, TX. They establish the no-upsell standard that defines the shop to this day."],
  ["1990s", "Kent Kubin, son of Frankie and Emma, joins the family trade as the second generation. The shop expands its service capabilities and builds a loyal base of repeat customers across Bryan and College Station."],
  ["2000s", "Computer diagnostics and modern systems become standard. Kubin Automotive invests in updated equipment while maintaining the same family-first service model."],
  ["2010s", "Fleet service expands as local businesses in the Brazos Valley trust Kubin Automotive for commercial vehicle maintenance and repair."],
  ["Today", "Kolton Kubin, grandson of Frankie and Emma and son of Kent, leads the third generation and carries forward the family tradition of honest, no-upsell service that has defined this shop since 1978."],
];

const VALUES = [
  ["Honest diagnosis", "We tell you what is actually wrong. If a repair is not necessary, we will tell you that too."],
  ["Fair pricing", "No inflated labor hours, no unnecessary parts. You pay for what your vehicle needs, nothing more."],
  ["Community roots", "We are a Bryan business, not a franchise. The Brazos Valley is our home and our customers are our neighbors."],
  ["Quality work", "We stand behind every repair. If something is not right, we make it right."],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Our Story", path: "/about" }])} />
      <PageHead
        form="Our story · Since 1978"
        title={
          <>
            Three generations.
            <br />
            One family. <span className="text-gold">One standard.</span>
          </>
        }
        lede="Founded in 1978 by Frankie and Emma Kubin, carried forward by their son Kent, and run today by their grandson Kolton."
        crumbs={[{ name: "Our Story" }]}
      />

      {/* Where it started */}
      <section className="bg-door">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-24">
          <figure className="photo mx-auto w-full max-w-[24rem] rotate-[-2deg] self-start">
            <Image
              src="/photos/kubin-auto-business-open.jpg"
              alt="Newspaper clipping from The Eagle, Bryan-College Station, Tuesday July 4, 1978: two men in work shirts standing in front of the Kubin Automotive Service building"
              width={750}
              height={1065}
              priority
              sizes="(min-width: 1024px) 24rem, 88vw"
            />
            <figcaption className="font-display font-extrabold tracking-tight [font-stretch:82%] pt-2 text-center text-[1.4rem]">The Eagle. Tuesday, July 4, 1978.</figcaption>
          </figure>
          <div>
            <p className="tag text-sign">Founded 1978</p>
            <h2 className="mt-4 text-[clamp(2.8rem,7vw,5.5rem)]">Where it started</h2>
            <div className="mt-6 space-y-5 text-lg">
              <p>
                Frankie and Emma Kubin opened the doors on South College Avenue in 1978 with a simple belief: people deserve to know
                exactly what is wrong with their car and exactly what it will cost to fix it. No hidden fees. No unnecessary repairs.
                No runaround.
              </p>
              <p>
                That belief became the foundation of a shop that would outlast trends, competition, and decades of change in the
                automotive industry. Customers who first walked in as young adults brought their children. Their children now bring
                their own vehicles.
              </p>
              <p>
                Their son Kent Kubin came up alongside the shop and carried the standard through the second generation, raising the
                bar on the technical side as cars got more complex.
              </p>
              <p>
                Today Kolton Kubin, Kent&rsquo;s son and the third generation, runs the shop. The equipment has been updated. The
                methods have evolved. <span className="underline decoration-sign decoration-4 underline-offset-4 underline decoration-sky decoration-4 underline-offset-4 font-semibold">The honesty has never changed.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline as a service history log */}
      <section className="bg-night text-white">
        <div className="wrap py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="tag text-gold">Service history</p>
              <h2 className="mt-4 text-[clamp(2.8rem,7vw,5.5rem)]">On South College since</h2>
              <div className="mt-6">
                <p className="outline-type-light font-display text-[clamp(5rem,14vw,10rem)] font-extrabold leading-none tracking-[-0.04em] [font-stretch:76%]">{SITE.founded}</p>
              </div>
              <p className="mt-6 max-w-sm text-silver">
                The Kubin name has stood for honest automotive care in Bryan, TX for nearly five decades.
              </p>
            </div>
            <ol className="border-l-2 border-bollard/60">
              {TIMELINE.map(([when, what]) => (
                <li key={when} className="relative pb-10 pl-8 last:pb-0">
                  <span aria-hidden className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-bollard bg-night" />
                  <p className="font-display font-extrabold tracking-tight [font-stretch:82%] text-[3rem] text-gold">{when}</p>
                  <p className="mt-2 max-w-xl text-lg text-white/90">{what}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* The bays */}
      <section className="bg-door">
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div>
            <p className="tag text-sign">The people</p>
            <h2 className="mt-4 text-[clamp(2.8rem,7vw,5.5rem)]">The family behind the shop</h2>
            <p className="mt-6 text-lg">
              Three generations of mechanics. The vehicles change, the standard does not. Bryan customers have brought their cars and
              trucks through these bays since 1978.
            </p>
            <p className="mt-5 text-lg">
              When you bring your car to us, you are not handing your keys to a national chain. You are working with a family that
              lives here, roots for the same teams, and sees you again at the grocery store.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[34rem] pb-16 pr-6">
            <figure className="photo rotate-[2deg]">
              <Image src="/photos/classic-truck.jpg" alt="Two classic Ford pickup trucks parked in the Kubin Automotive shop bays" width={750} height={537} sizes="(min-width: 1024px) 32rem, 88vw" />
              <figcaption className="font-display font-extrabold tracking-tight [font-stretch:82%] pt-2 text-center text-[1.35rem]">Two old Fords in the bays.</figcaption>
            </figure>
            <figure className="photo absolute -bottom-2 right-0 w-[55%] rotate-[-5deg]">
              <Image src="/photos/kubin-auto-sign.jpg" alt="Older film photo of two men under the maroon Kubin Automotive Service sign at 3515 S. College" width={750} height={533} sizes="18rem" />
              <figcaption className="font-display font-extrabold tracking-tight [font-stretch:82%] pt-1 text-center text-[1.1rem]">The old sign.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-door border-t-2 border-dashed border-ink/25">
        <div className="wrap py-16 lg:py-24">
          <p className="tag text-sign">What we stand for</p>
          <h2 className="mt-4 max-w-4xl text-[clamp(2.8rem,7vw,5.5rem)]">These are not marketing words.</h2>
          <p className="mt-5 max-w-2xl text-lg text-ink-2">
            They are the standards Kolton and his team hold themselves to every single day.
          </p>
          <ul className="mt-10 grid gap-px border-2 border-ink bg-ink md:grid-cols-2">
            {VALUES.map(([t, b], i) => (
              <li key={t} className="bg-door p-6 sm:p-8">
                <span className="text-sm text-sign">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-[2.4rem]">{t}</h3>
                <p className="mt-3 text-lg text-ink-2">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Community */}
      <section className="bg-night text-white">
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:py-24">
          <div>
            <p className="tag text-gold">Part of the community</p>
            <h2 className="mt-4 text-[clamp(2.8rem,7vw,5.5rem)]">Proud to serve the Brazos Valley</h2>
            <p className="mt-6 text-lg text-silver">
              Bryan and College Station are not just our market, they are our home. We have watched this community grow for nearly
              five decades and have serviced vehicles for students, families, and everyone in between.
            </p>
            <p className="font-display font-extrabold tracking-tight [font-stretch:82%] mt-6 text-[2rem] !text-gold-light">Family owned in Aggieland since 1978.</p>
          </div>
          <figure className="photo mx-auto w-full max-w-[34rem] rotate-[1.5deg]">
            <Image
              src="/photos/kubin-sign-today.jpg"
              alt="The Kubin Automotive roadside sign: General Automotive Repair and Maintenance, Family Owned and Operated Since 1978"
              width={1250}
              height={520}
              sizes="(min-width: 1024px) 34rem, 88vw"
            />
            <figcaption className="font-display font-extrabold tracking-tight [font-stretch:82%] pt-2 text-center text-[1.35rem]">Family Owned &amp; Operated Since 1978.</figcaption>
          </figure>
        </div>
      </section>
      <CtaBand title="Come see us." body="Schedule your service or stop by the shop. We are on South College Avenue in Bryan, open Monday through Friday." />
    </>
  );
}
