import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "How Estimates Work: You Approve Before Any Work Begins",
  description:
    "At Kubin Automotive we inspect first, explain what we found and what it will cost, and you approve before any work begins. No hidden fees, no unnecessary repairs.",
  alternates: { canonical: "/estimates" },
};

const STEPS = [
  ["We inspect first", "We do not guess. We inspect first and show you what we find."],
  ["We explain it in plain words", "We tell you what is actually wrong, what needs attention now and what can wait. No jargon, no pressure."],
  ["We tell you what it will cost", "No inflated labor hours, no unnecessary parts. You pay for what your vehicle needs, nothing more."],
  ["You approve before any work begins", "You approve before any work begins. No surprises on your bill."],
];

/**
 * This page replaces a "financing" page. The shop has not published financing,
 * warranty terms or prices, so none are stated here.
 */
export default function EstimatesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Estimates", path: "/estimates" }])} />
      <PageHead
        form="Form 04 · Estimate and approval"
        title={
          <>
            No surprises <span className="text-gold">on your bill.</span>
          </>
        }
        lede="People deserve to know exactly what is wrong with their car and exactly what it will cost to fix it. That has been the idea since 1978."
        crumbs={[{ name: "Estimates" }]}
      />

      <section className="paper on-paper perf-top">
        <div className="wrap py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
            <div>
              <p className="label text-stamp">How it works here</p>
              <h2 className="mt-4 text-[clamp(2.6rem,6.5vw,5rem)]">Four lines, in this order</h2>
              <ol className="mt-8 border-t-2 border-ink">
                {STEPS.map(([t, b], i) => (
                  <li key={t} className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-b border-rule py-6">
                    <span className="display text-[3.4rem] leading-none text-stamp">{i + 1}</span>
                    <div>
                      <h3 className="text-[clamp(1.8rem,4vw,2.6rem)]">{t}</h3>
                      <p className="mt-2 text-lg text-ink-soft">{b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="self-start lg:sticky lg:top-28">
              <div className="ticket-stack">
                <div className="ticket paper p-6 sm:p-8">
                  <p className="label">Estimate</p>
                  <div className="ruled mt-3">
                    <p className="flex items-baseline justify-between py-2">
                      <span className="typed text-sm">Hidden fees</span>
                      <span className="pen text-[1.6rem]">none</span>
                    </p>
                    <p className="flex items-baseline justify-between py-2">
                      <span className="typed text-sm">Unnecessary repairs</span>
                      <span className="pen text-[1.6rem]">none</span>
                    </p>
                    <p className="flex items-baseline justify-between py-2">
                      <span className="typed text-sm">Sales quotas</span>
                      <span className="pen text-[1.6rem]">none</span>
                    </p>
                    <p className="flex items-baseline justify-between py-2">
                      <span className="typed text-sm">Pressure</span>
                      <span className="pen text-[1.6rem]">none</span>
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <p className="typed text-sm">Authorized by:</p>
                    <span className="stamp">You approve first</span>
                  </div>
                  <p className="pen mt-6 border-b border-rule pb-1 text-[1.7rem]">you, the customer</p>
                </div>
              </div>
            </aside>
          </div>

          <div className="mt-20 grid gap-px border-2 border-ink bg-ink md:grid-cols-3">
            <div className="paper p-6 sm:p-8">
              <h3 className="text-[2rem]">If it is not necessary</h3>
              <p className="mt-3 text-ink-soft">If a repair is not necessary, we will tell you that too.</p>
            </div>
            <div className="paper p-6 sm:p-8">
              <h3 className="text-[2rem]">If something is not right</h3>
              <p className="mt-3 text-ink-soft">We stand behind every repair. If something is not right, we make it right.</p>
            </div>
            <div className="paper p-6 sm:p-8">
              <h3 className="text-[2rem]">Prices and payment</h3>
              <p className="mt-3 text-ink-soft">
                Every car is different, so we do not post prices. For a price on your vehicle, or a question about payment, call{" "}
                <a href={SITE.phoneHref} className="link-pen whitespace-nowrap">
                  {SITE.phone}
                </a>{" "}
                or ask at the counter.
              </p>
            </div>
          </div>

          <p className="mt-10 max-w-3xl text-lg">
            No sales quotas, no upsell bonuses. The Kubin family runs the shop the same way they always have: do the job right and send
            you home.{" "}
            <Link href="/about" className="link-pen">
              Read our story
            </Link>
          </p>
        </div>
      </section>
      <CtaBand title="Want a straight answer?" />
    </>
  );
}
