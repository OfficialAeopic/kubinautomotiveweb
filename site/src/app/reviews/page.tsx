import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews on Google",
  description: "Read what customers say about Kubin Automotive Service on Google, or leave a review if we have earned it.",
  alternates: { canonical: "/reviews" },
};

/**
 * No review text is quoted on this page on purpose. We only publish a review
 * we can trace to its source with the customer's permission.
 */
export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Reviews", path: "/reviews" }])} />
      <PageHead
        form="Reviews · In customers' own words"
        title="We would rather you read them where they were written."
        lede="Kubin Automotive has served Bryan and College Station since 1978. See what customers say on Google."
        crumbs={[{ name: "Reviews" }]}
      />
      <section className="bg-door">
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:py-24">
          <div>
            <p className="tag text-sign">Straight from the source</p>
            <h2 className="mt-4 text-[clamp(2.6rem,6.5vw,5rem)]">Reviews on Google</h2>
            <p className="mt-6 max-w-xl text-lg">
              Read our reviews on Google, exactly as customers wrote them, or leave one if we have earned it.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                Read our reviews on Google
              </a>
            </div>
            <div className="mt-12 border-2 border-ink bg-white/55 p-6 sm:p-8">
              <p className="tag">Happy with your visit?</p>
              <p className="font-display font-extrabold tracking-tight [font-stretch:82%] mt-3 text-[2rem] leading-tight">Your feedback helps neighbors find a shop they can trust.</p>
              <p className="mt-3 text-ink-2">
                Honest reviews only, good or bad. We never offer anything in exchange for a review.
              </p>
              <a href={SITE.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block text-lg">
                Review us on Google →
              </a>
            </div>
          </div>
          <figure className="photo mx-auto w-full max-w-[30rem] rotate-[2deg]">
            <Image
              src="/photos/happy-customer.jpg"
              alt="Two men in the Kubin shop holding up an old Kubin Automotive invoice"
              width={750}
              height={554}
              priority
              sizes="(min-width: 1024px) 30rem, 88vw"
            />
            <figcaption className="font-display font-extrabold tracking-tight [font-stretch:82%] pt-2 text-center text-[1.4rem]">An old Kubin invoice, held up in the shop.</figcaption>
          </figure>
        </div>
      </section>
      <CtaBand title="Ready to see for yourself?" body="Honest, no-upsell auto repair for Bryan, College Station, and the Brazos Valley." />
    </>
  );
}
