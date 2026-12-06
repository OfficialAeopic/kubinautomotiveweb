"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SERVICES } from "@/lib/services";

/** The services as line items on the order. Hovering a line clips its photo to the page. */
export function ServiceLedger() {
  const [active, setActive] = useState(0);
  const s = SERVICES[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
      <div>
        <div className="grid grid-cols-[3.25rem_1fr_auto] gap-x-3 border-b-2 border-ink pb-2">
          <span className="label">No.</span>
          <span className="label">Description of work</span>
          <span className="label">Details</span>
        </div>
        {SERVICES.map((x, i) => (
          <Link
            key={x.slug}
            href={`/services/${x.slug}`}
            className="ledger-row"
            data-active={active === i}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className="typed text-sm text-stamp">{x.no}</span>
            <span>
              <span className="display block text-[clamp(1.65rem,4.4vw,2.6rem)]">{x.name}</span>
              <span className="typed block text-[0.82rem] text-ink-soft">{x.short}</span>
            </span>
            <span className="arrow display pr-1 text-3xl text-pen" aria-hidden>
              →
            </span>
          </Link>
        ))}
        <p className="typed mt-4 text-sm text-ink-soft">
          Fleet and business vehicles too. Call us, tell us what you run and what it is used for.
        </p>
      </div>

      <div className="hidden lg:block">
        <figure className="print tape sticky top-28 rotate-[1.5deg]">
          <div className="relative aspect-[4/3] overflow-hidden bg-ink">
            {SERVICES.map((x, i) => (
              <Image
                key={x.slug}
                src={x.image}
                alt={i === active ? x.alt : ""}
                fill
                sizes="(min-width: 1024px) 32vw, 0px"
                className={`object-cover transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <figcaption className="flex items-baseline justify-between gap-3 px-1 pt-2">
            <span className="pen text-[1.5rem]">{s.aside}</span>
            <span className="typed shrink-0 text-xs text-stamp">{s.no}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
