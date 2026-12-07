import type { Metadata } from "next";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { OpenNow } from "@/components/open-now";
import { PageHead } from "@/components/page-head";
import { RequestForm } from "@/components/request-form";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request Service or Call the Shop",
  description:
    "Request auto service at Kubin Automotive in Bryan, TX, or call (979) 779-7484. Walk-ins welcome, Monday to Friday, 7:30am to 5:30pm.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Request Service", path: "/contact" }])} />
      <PageHead
        form="Request service"
        title="Tell us about your vehicle"
        lede="Fill out the form and we will call you within one business day to confirm your service. No obligation, no pressure. Prefer to call? We are here Monday through Friday."
        crumbs={[{ name: "Request Service" }]}
      />
      <section className="bg-door">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:py-24">
          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <div>
              <p className="tag text-sign">Sometimes a quick conversation is faster</p>
              <a href={SITE.phoneHref} className="font-display font-extrabold tracking-tight [font-stretch:82%] mt-3 block text-[clamp(3rem,9vw,5rem)] text-sign underline decoration-sign decoration-4 underline-offset-8">
                {SITE.phone}
              </a>
              <OpenNow className="mt-4 text-ink" />
            </div>
            <dl className="border-t-2 border-ink">
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-ink/25 py-4">
                <dt className="tag pt-1">Shop</dt>
                <dd>
                  {SITE.street}
                  <br />
                  {SITE.city}, {SITE.state} {SITE.zip}
                  <br />
                  <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="link">
                    Get directions
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-ink/25 py-4">
                <dt className="tag pt-1">Hours</dt>
                <dd>
                  {SITE.hoursLine}
                  <br />
                  {SITE.weekend}
                </dd>
              </div>
              <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-ink/25 py-4">
                <dt className="tag pt-1">Email</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`} className="link break-all">
                    {SITE.email}
                  </a>
                </dd>
              </div>
            </dl>
            <p className="font-display font-extrabold tracking-tight [font-stretch:82%] text-[1.9rem] leading-tight">We are a walk-in-friendly shop. If you prefer to plan ahead, use the form or give us a call.</p>
          </aside>
          <RequestForm />
        </div>
      </section>
    </>
  );
}
