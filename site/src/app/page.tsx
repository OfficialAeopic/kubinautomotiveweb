import type { Metadata } from "next";
import Link from "next/link";
import { BrakeExploded } from "@/components/brake-exploded";
import { PhoneIcon } from "@/components/call-bar";
import { CtaBand } from "@/components/cta-band";
import { DitherField } from "@/components/effects/dither";
import { Hero } from "@/components/hero";
import { JsonLd, LOCAL_BUSINESS } from "@/components/json-ld";
import { OpenNow } from "@/components/open-now";
import { PostCard } from "@/components/post-card";
import { ServicesAccordion } from "@/components/services-accordion";
import { SymptomPicker } from "@/components/symptom-picker";
import { ThenNow } from "@/components/then-now";
import { getAllPosts } from "@/lib/blog";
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

const GENERATIONS = [
  ["1978", "Frankie & Emma open the doors", "Frankie and Emma Kubin opened the doors on South College Avenue in 1978 with a simple belief: people deserve to know exactly what is wrong with their car and exactly what it will cost to fix it."],
  ["Second", "Kent carries the standard", "Their son Kent Kubin came up alongside the shop and carried the standard through the second generation, raising the bar on the technical side as cars got more complex."],
  ["Today", "Kolton runs it now", "Today Kolton Kubin, Kent's son and the third generation, runs the shop. The equipment has been updated. The methods have evolved. The honesty has never changed."],
];

// Every item is a fact from the shop's own site. Nothing here is a count, a rating or a promise.
const FACTS = ["Family owned since 1978", SITE.street, "Walk-ins welcome", SITE.hoursShort, "Three generations", "Not a franchise", "You approve before any work begins", SITE.phone];

function SectionHead({ no, kicker, title, children }: { no: string; kicker: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
      <div>
        <p className="tag flex items-center gap-3 text-sign">
          <span className="rounded-full bg-ink px-2.5 py-1 text-white">Bay {no}</span>
          {kicker}
        </p>
        <h2 className="mt-4 text-[clamp(2.4rem,6.4vw,4.75rem)]">{title}</h2>
      </div>
      {children && <div className="max-w-xl text-lg text-ink-2">{children}</div>}
    </div>
  );
}

export default function Home() {
  const posts = getAllPosts().slice(0, 2);
  return (
    <>
      <JsonLd data={LOCAL_BUSINESS} />
      <Hero />

      {/* A strip of true facts, like the lettering along the bottom of the sign. */}
      <div className="overflow-hidden border-b-2 border-ink bg-sign py-3 text-white" aria-label="About the shop">
        <div className="marquee">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
              {FACTS.map((f) => (
                <li key={f} className="tag flex items-center gap-6 whitespace-nowrap px-3 text-[0.78rem]">
                  {f}
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-bollard" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* BAY 01: what's it doing */}
      <section id="whats-it-doing" className="scroll-mt-20 py-16 lg:py-24">
        <div className="wrap">
          <SectionHead no="01" kicker="Start here" title={<>Tell us what it&rsquo;s doing.</>}>
            <p>We&rsquo;ll tell you what it needs, and nothing more. Pick what you have noticed and see what we would look at first.</p>
          </SectionHead>
          <div className="mt-10">
            <SymptomPicker />
          </div>
        </div>
      </section>

      {/* BAY 02: the exploded brake */}
      <section className="border-y-2 border-ink bg-white py-16 lg:py-24">
        <div className="wrap">
          <SectionHead no="02" kicker="We inspect first" title={<>We take it apart <span className="text-sign">before we talk price.</span></>}>
            <p>
              Your brakes are non-negotiable. We inspect every component of the braking system and give you a straight answer on what needs
              replacing and what can wait. Keep scrolling: this is what we look at with the wheel off.
            </p>
          </SectionHead>
        </div>
        <div className="wrap mt-8">
          <BrakeExploded />
          <p className="mt-8">
            <Link href="/services/brakes" className="btn btn-white">
              Brake service <span aria-hidden>→</span>
            </Link>
          </p>
        </div>
      </section>

      {/* BAY 03: services */}
      <section className="py-16 lg:py-24">
        <div className="wrap">
          <SectionHead no="03" kicker="Work performed" title="Full-service auto repair">
            <p>From oil changes to major engine work, our family handles it all. No upsells, no surprises. Just straight talk from people who know cars.</p>
          </SectionHead>
          <div className="mt-10">
            <ServicesAccordion />
          </div>
          <p className="mt-6 flex flex-wrap items-center gap-4">
            <Link href="/services" className="btn btn-ink">
              All eight services <span aria-hidden>→</span>
            </Link>
            <span className="tag text-ink-2">We do not do tire work.</span>
          </p>
        </div>
      </section>

      {/* The rule */}
      <section className="on-dark relative overflow-hidden border-y-2 border-ink bg-ink py-16 text-white lg:py-24">
        <DitherField className="pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-60" variant="fade-down" color="#8e2b3a" cell={5} strength={0.5} />
        <div className="wrap relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="tag tag-box text-bollard">Shop rule No. 1 · In force since {SITE.founded}</p>
            <h2 className="mt-5 text-[clamp(2.7rem,7.4vw,5.75rem)]">
              Fix what needs fixing.
              <br />
              Charge a fair price.
              <br />
              <span className="text-bollard">Never oversell.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg text-silver">
              That reputation is earned one honest repair at a time. It is why customers who first brought their vehicles here decades ago now
              bring their children&rsquo;s vehicles. It is why word-of-mouth has always been our best advertisement.
            </p>
            <Link href="/estimates" className="link mt-6 inline-block text-lg">
              See how an estimate works here →
            </Link>
          </div>
          <div>
            <p className="tag text-silver">Not a franchise</p>
            <ul className="mt-3">
              {STANDARDS.map(([title, body], i) => (
                <li key={title} className="spec-row">
                  <span className="tag text-bollard">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[1.5rem]">{title}</h3>
                    <p className="mt-1.5 text-silver">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.95rem] text-silver">These are not marketing words. They are the standards Kolton and his team hold themselves to every single day.</p>
          </div>
        </div>
      </section>

      {/* BAY 04: three generations, and the sign then and now */}
      <section className="py-16 lg:py-24">
        <div className="wrap">
          <SectionHead no="04" kicker="Same address · Same family" title={<>Three generations. <span className="text-sign">One standard.</span></>}>
            <p>The same shop that opened on South College Avenue in 1978 is still here, still owned by the same family, still holding to the same standard.</p>
          </SectionHead>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-14">
            <ThenNow />
            <div>
              <ol>
                {GENERATIONS.map(([era, title, body]) => (
                  <li key={title} className="spec-row !grid-cols-[4.5rem_1fr]">
                    <span className="tag pt-1 text-sign">{era}</span>
                    <div>
                      <h3 className="text-[1.6rem]">{title}</h3>
                      <p className="mt-2 text-ink-2">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href="/about" className="btn btn-white mt-7">
                Read the whole story <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shop notes */}
      {posts.length > 0 && (
        <section className="border-t-2 border-ink bg-door-2 py-16 lg:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="tag text-sign">From the shop</p>
                <h2 className="mt-3 text-[clamp(2.4rem,6vw,4.25rem)]">Shop notes</h2>
              </div>
              <Link href="/blog" className="link">
                All shop notes →
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Visit */}
      <section className="border-t-2 border-ink bg-white py-16 lg:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <p className="tag tag-box text-sign">Walk-ins welcome</p>
            <h2 className="mt-5 text-[clamp(2.3rem,5.6vw,4rem)]">We are not hard to find, and never hard to reach.</h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={SITE.phoneHref} className="btn btn-yellow">
                <PhoneIcon /> {SITE.phone}
              </a>
              <Link href="/contact" className="btn btn-white">
                Request service
              </Link>
            </div>
          </div>
          <dl>
            <div className="spec-row !grid-cols-[5rem_1fr]">
              <dt className="tag pt-1 text-sign">Shop</dt>
              <dd className="text-lg font-semibold">
                {SITE.street}, {SITE.city}, {SITE.state} {SITE.zip}
                <br />
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="link text-base">
                  Get directions
                </a>
              </dd>
            </div>
            <div className="spec-row !grid-cols-[5rem_1fr]">
              <dt className="tag pt-1 text-sign">Hours</dt>
              <dd className="text-lg font-semibold">
                {SITE.hoursLine}
                <br />
                <span className="text-base font-normal text-ink-2">{SITE.weekend}</span>
                <br />
                <OpenNow className="mt-2 text-ink-2" />
              </dd>
            </div>
            <div className="spec-row !grid-cols-[5rem_1fr]">
              <dt className="tag pt-1 text-sign">Phone</dt>
              <dd>
                <a href={SITE.phoneHref} className="font-display text-[2.2rem] font-extrabold leading-none tracking-tight text-sign [font-stretch:80%]">
                  {SITE.phone}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
