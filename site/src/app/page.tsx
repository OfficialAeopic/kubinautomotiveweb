import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CarbonCopies } from "@/components/carbon-copies";
import { JsonLd, LOCAL_BUSINESS } from "@/components/json-ld";
import { Odometer } from "@/components/odometer";
import { OpenNow } from "@/components/open-now";
import { PhoneIcon } from "@/components/call-bar";
import { RepairOrder } from "@/components/repair-order";
import { ServiceLedger } from "@/components/service-ledger";
import { CATEGORY_LABELS, formatDate, getAllPosts } from "@/lib/blog";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const STANDARDS = [
  ["Honest diagnosis", "We tell you what is actually wrong. If a repair is not necessary, we will tell you that too."],
  ["Fair pricing", "No inflated labor hours, no unnecessary parts. You pay for what your vehicle needs, nothing more."],
  ["Community roots", "We are a Bryan business, not a franchise. Our customers are our neighbors."],
  ["Quality work", "We stand behind every repair. If something is not right, we make it right."],
];

export default function Home() {
  const posts = getAllPosts().slice(0, 2);
  const year = new Date().getFullYear();

  return (
    <>
      <JsonLd data={LOCAL_BUSINESS} />

      {/* ===== HERO: the counter and the repair order ===== */}
      <section className="relative isolate overflow-hidden bg-counter text-paper">
        <picture>
          <source media="(max-width: 767px)" srcSet="/shop/counter-tall.jpg" />
          <img
            src="/shop/counter.jpg"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
        </picture>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_30%_40%,rgb(13_27_42/0.35),rgb(13_27_42/0.82))]" />

        <div className="wrap grid items-start gap-10 pb-16 [&>*]:min-w-0 pt-8 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-14 lg:pb-24 lg:pt-14 xl:gap-20">
          <div>
            <p className="label rise text-gold lg:pt-6" style={{ "--d": 0 } as React.CSSProperties}>
              <span className="max-xs:hidden">{SITE.street} · </span>Bryan, Texas · Since {SITE.founded}
            </p>
            <h1 className="rise mt-5 text-[clamp(3.3rem,7.6vw,6.9rem)] leading-[0.86]" style={{ "--d": 90 } as React.CSSProperties}>
              Tell us what
              <br />
              it&rsquo;s doing.
              <span className="mt-3 block text-[0.56em] leading-[0.95] text-gold">
                We&rsquo;ll tell you what it needs.
              </span>
            </h1>
            <p className="pen rise mt-3 text-[clamp(2rem,5vw,3rem)] !text-paper" style={{ "--d": 220 } as React.CSSProperties}>
              <span className="pen-underline">And nothing more.</span>
            </p>
            <p className="rise mt-7 max-w-xl text-lg text-silver lg:text-xl" style={{ "--d": 300 } as React.CSSProperties}>
              Three generations of Kubins have run this shop on South College Avenue with one rule: fix what needs fixing, charge a
              fair price, never oversell.
            </p>

            <div className="rise mt-8 hidden flex-wrap items-center gap-4 lg:flex" style={{ "--d": 380 } as React.CSSProperties}>
              <a href={SITE.phoneHref} className="btn btn-gold !min-h-[3.75rem] !px-7 !text-[1.7rem]">
                <PhoneIcon /> {SITE.phone}
              </a>
              <OpenNow className="text-paper" />
            </div>

            <figure className="print tape rise mt-12 hidden w-[17rem] rotate-[-3deg] xl:block" style={{ "--d": 480 } as React.CSSProperties}>
              <Image
                src="/photos/happy-customer.jpg"
                alt="Two men in the Kubin shop holding up an old Kubin Automotive invoice"
                width={750}
                height={554}
                sizes="17rem"
              />
              <figcaption className="pen pt-1.5 text-center text-[1.2rem]">An old Kubin invoice, held up in the shop.</figcaption>
            </figure>
          </div>

          <div id="write-up" className="scroll-mt-24">
            <RepairOrder />
          </div>
        </div>
      </section>

      {/* ===== RULE NO. 1 ===== */}
      <section className="paper on-paper perf-top">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:py-28">
          <div>
            <p className="label text-stamp">Shop rule No. 1 · In force since {SITE.founded}</p>
            <h2 className="mt-5 text-[clamp(3rem,9vw,7rem)]">
              Fix what needs fixing.
              <br />
              Charge a fair price.
              <br />
              <span className="pen-underline pen-underline-blue">Never oversell.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg">
              That reputation is earned one honest repair at a time. It is why customers who first brought their vehicles here decades
              ago now bring their children&rsquo;s vehicles. It is why word-of-mouth has always been our best advertisement.
            </p>
            <Link href="/estimates" className="link-pen mt-6 inline-block text-lg">
              See how an estimate works here →
            </Link>
          </div>

          <div>
            <p className="mb-5 text-right">
              <span className="stamp stamp-lg">Not a franchise</span>
            </p>
            <ul className="border-t-2 border-ink">
              {STANDARDS.map(([title, body], i) => (
                <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-rule py-5">
                  <span className="typed pt-1 text-sm text-stamp">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[1.9rem]">{title}</h3>
                    <p className="mt-1.5 text-ink-soft">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="typed mt-4 text-sm text-ink-soft">
              These are not marketing words. They are the standards Kolton and his team hold themselves to every single day.
            </p>
          </div>
        </div>
      </section>

      {/* ===== LINE ITEMS: services ===== */}
      <section className="paper on-paper border-t-2 border-dashed border-rule">
        <div className="wrap py-20 lg:py-28">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
            <div>
              <p className="label text-stamp">Work performed</p>
              <h2 className="mt-4 text-[clamp(2.8rem,8vw,6rem)]">Full-service auto repair</h2>
            </div>
            <p className="max-w-md text-lg text-ink-soft">
              From oil changes to major engine work, our family handles it all. No upsells, no surprises. Just straight talk from people
              who know cars.
            </p>
          </div>
          <ServiceLedger />
        </div>
      </section>

      {/* ===== THREE GENERATIONS: carbon copies ===== */}
      <section className="relative bg-counter-2 text-paper">
        <div className="wrap py-20 lg:py-28">
          <div className="mb-10 grid gap-6 lg:mb-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="label text-gold">One order, three copies</p>
              <h2 className="mt-4 text-[clamp(2.8rem,8vw,6rem)]">
                Three generations.
                <br />
                <span className="text-gold">One standard.</span>
              </h2>
            </div>
            <p className="text-lg text-silver">
              A repair order comes in three sheets. So does this shop. Pick a copy: founded by Frankie and Emma, carried forward by
              their son Kent, run today by their grandson Kolton.
            </p>
          </div>
          <CarbonCopies />
          <p className="mt-8">
            <Link href="/about" className="display border-b-2 border-gold pb-1 text-2xl text-gold hover:text-gold-light">
              Read the whole story →
            </Link>
          </p>
        </div>
      </section>

      {/* ===== ODOMETER ===== */}
      <section className="bg-[#070d15] text-paper">
        <div className="wrap flex flex-col items-center gap-8 py-20 text-center lg:py-24">
          <p className="label text-gold">Same address · Same family · Since</p>
          <Odometer from={SITE.founded} to={year} />
          <p className="max-w-2xl text-lg text-silver">
            The same shop that opened on South College Avenue in 1978 is still here, still owned by the same family, still holding to
            the same standard.
          </p>
        </div>
      </section>

      {/* ===== SHOP NOTES: blog ===== */}
      {posts.length > 0 && (
        <section className="paper on-paper">
          <div className="wrap py-20 lg:py-28">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="label text-stamp">Pinned by the register</p>
                <h2 className="mt-4 text-[clamp(2.8rem,8vw,6rem)]">Shop notes</h2>
              </div>
              <Link href="/blog" className="link-pen text-lg">
                All shop notes →
              </Link>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {posts.map((p, i) => (
                <Link
                  key={p.slug}
                  href={p.permalink}
                  className={`group relative block border-2 border-ink bg-white/50 p-6 transition-transform hover:-translate-y-1 sm:p-8 ${
                    i % 2 ? "md:rotate-[0.6deg]" : "md:rotate-[-0.6deg]"
                  }`}
                >
                  <span aria-hidden className="absolute -top-3 left-8 h-6 w-16 rotate-[-3deg] bg-canary/80 shadow-sm" />
                  <p className="label flex flex-wrap gap-x-3 text-[0.68rem] text-ink-soft">
                    <span className="text-stamp">{CATEGORY_LABELS[p.category]}</span>
                    <span>{formatDate(p.date)}</span>
                    <span>{p.readingTime} min read</span>
                  </p>
                  <h3 className="mt-4 text-[clamp(1.9rem,4vw,2.7rem)] group-hover:text-pen">{p.title}</h3>
                  <p className="mt-3 text-ink-soft">{p.description}</p>
                  <p className="pen mt-5 text-[1.5rem]">Read the note →</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== VISIT ===== */}
      <section className="bg-counter text-paper">
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:py-28">
          <figure className="print tape mx-auto w-full max-w-[36rem] rotate-[-1.5deg]">
            <Image
              src="/photos/kubin-sign-today.jpg"
              alt="The Kubin Automotive roadside sign: General Automotive Repair and Maintenance, 979-779-7484, Family Owned and Operated Since 1978"
              width={1250}
              height={520}
              sizes="(min-width: 1024px) 36rem, 92vw"
            />
            <figcaption className="pen pt-2 text-center text-[1.4rem]">Look for the sign on South College.</figcaption>
          </figure>
          <div>
            <p className="label text-gold">Walk-ins welcome</p>
            <h2 className="mt-4 text-[clamp(2.8rem,8vw,6rem)]">
              We are not hard to find, and never hard to reach.
            </h2>
            <dl className="mt-8 divide-y divide-white/15 border-y border-white/15">
              <div className="grid grid-cols-[6rem_1fr] gap-4 py-4">
                <dt className="label pt-1 text-silver">Shop</dt>
                <dd className="text-lg">
                  {SITE.street}, {SITE.city}, {SITE.state} {SITE.zip}
                  <br />
                  <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4 hover:text-gold-light">
                    Get directions
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-4 py-4">
                <dt className="label pt-1 text-silver">Hours</dt>
                <dd className="text-lg">
                  {SITE.hoursLine}
                  <br />
                  <span className="text-silver">{SITE.weekend}</span>
                  <br />
                  <OpenNow className="mt-2 text-paper" />
                </dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-4 py-4">
                <dt className="label pt-1 text-silver">Phone</dt>
                <dd>
                  <a href={SITE.phoneHref} className="display whitespace-nowrap text-[clamp(2.3rem,7vw,4rem)] text-gold hover:text-gold-light">
                    {SITE.phone}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn btn-gold">
                Request service
              </Link>
              <Link href="/service-area" className="btn btn-line text-paper">
                Location and hours
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
