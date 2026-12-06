import type { Metadata } from "next";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Now Hiring: General Automotive Technician",
  description:
    "Kubin Automotive Service in Bryan, TX is hiring a General Automotive Technician. Family-owned since 1978. No sales quotas, honest work.",
  alternates: { canonical: "/careers" },
};

const LISTS: [string, string[]][] = [
  [
    "Responsibilities",
    [
      "Diagnose mechanical and electrical issues using scan tools and hands-on inspection",
      "Perform brake service: pads, rotors, calipers, and fluid",
      "Service suspension and steering: shocks, struts, tie rods, and ball joints",
      "Handle engine and A/C repair, from diagnostics to component replacement",
      "Complete fluid services, filters, belts, hoses, and general maintenance",
      "Keep clear notes so we can explain the work honestly to each customer",
    ],
  ],
  [
    "What we look for",
    [
      "Automotive repair experience, or a genuine willingness to learn the trade",
      "A valid driver's license and a clean, safe driving habit",
      "Your own basic hand tools are a plus, not a requirement",
      "ASE certification is a plus and not required to apply",
      "Reliable, honest, and comfortable talking straight with customers",
      "Able to work Monday through Friday during shop hours",
    ],
  ],
  [
    "What Kubin offers",
    [
      "Steady, year-round work in a busy, established shop",
      "A hometown team, not a corporate chain with quotas",
      "A shop that has built its name on doing right by customers",
      "Room to grow your skills across every kind of general repair",
      "Straightforward management that backs its technicians",
      "A workplace three generations of the Kubin family stand behind",
    ],
  ],
];

export default function CareersPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Careers", path: "/careers" }])} />
      <PageHead
        form="Help wanted · Posted at the counter"
        title="Now hiring: general automotive technician"
        lede="We are a family-owned shop in Bryan looking for a dependable technician who takes pride in fixing cars right. If that is how you like to work, we want to meet you."
        crumbs={[{ name: "Careers" }]}
      />
      <section className="paper on-paper perf-top">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <p className="label text-stamp">The role</p>
            <h2 className="mt-4 text-[clamp(2.6rem,6.5vw,5rem)]">What you would do</h2>
            <p className="mt-6 text-lg">
              As a General Automotive Technician at Kubin, you handle a little bit of everything that rolls through the bay. This is
              hands-on general repair work, not a specialty desk. You diagnose the problem, explain what you found, and do the job the
              right way the first time. No sales quotas, no pressure to upsell.
            </p>
            {LISTS.map(([title, items]) => (
              <div key={title} className="mt-12">
                <h3 className="border-b-2 border-ink pb-2 text-[2.2rem]">{title}</h3>
                <ol>
                  {items.map((it, i) => (
                    <li key={it} className="grid grid-cols-[2.25rem_1fr] items-baseline border-b border-rule py-3">
                      <span className="typed text-sm text-ink-soft">{i + 1}.</span>
                      <span className="text-lg">{it}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <aside className="self-start lg:sticky lg:top-28">
            <div className="ticket-stack">
              <div className="ticket paper p-6 sm:p-8">
                <span className="stamp">Now hiring</span>
                <h2 className="mt-6 text-[2.4rem]">Apply to Kubin Automotive</h2>
                <p className="mt-3">Call the shop, email your resume, or stop by and ask for Kolton.</p>
                <div className="ruled mt-5 border-t border-rule">
                  <p className="py-3">
                    <span className="label block">Phone</span>
                    <a href={SITE.phoneHref} className="display text-[2.2rem] text-pen">
                      {SITE.phone}
                    </a>
                  </p>
                  <p className="py-3">
                    <span className="label block">Email your resume</span>
                    <a href={`mailto:${SITE.email}?subject=General%20Automotive%20Technician`} className="link-pen break-all">
                      {SITE.email}
                    </a>
                  </p>
                  <p className="py-3">
                    <span className="label block">Shop</span>
                    {SITE.street}, {SITE.city}, {SITE.state} {SITE.zip}
                    <br />
                    {SITE.hoursShort}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
