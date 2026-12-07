"use client";

import Link from "next/link";
import { useState } from "react";
import { COMPLAINTS } from "@/lib/complaints";
import { SITE } from "@/lib/site";
import { PhoneIcon } from "./call-bar";

/**
 * "What's it doing?" The visitor picks what the car is doing and sees what the shop would look at,
 * taken from the real service lists. General guidance only: no diagnosis, no price, no promise.
 * Server-rendered with the first choice open, so it reads with no script.
 */
export function SymptomPicker() {
  const [id, setId] = useState(COMPLAINTS[0].id);
  const c = COMPLAINTS.find((x) => x.id === id) ?? COMPLAINTS[0];
  const n = COMPLAINTS.findIndex((x) => x.id === c.id) + 1;
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
      <fieldset>
        <legend className="tag text-ink-2">Pick the closest one</legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {COMPLAINTS.map((x) => (
            <button key={x.id} type="button" className="chip" aria-pressed={x.id === id} onClick={() => setId(x.id)}>
              <span className="dot" aria-hidden />
              {x.chip}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="panel panel-shadow overflow-hidden" aria-live="polite" aria-atomic="true">
        <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-ink px-5 py-3 text-white">
          <p className="tag">What we&rsquo;d look at</p>
          <p className="tag text-bollard">
            {String(n).padStart(2, "0")} / {String(COMPLAINTS.length).padStart(2, "0")}
          </p>
        </div>
        <div key={c.id} className="p-5 sm:p-7">
          <p className="swap font-display text-[clamp(1.6rem,3.6vw,2.3rem)] font-extrabold leading-[1.02] tracking-tight [font-stretch:80%]">&ldquo;{c.says}&rdquo;</p>
          <ol className="mt-5">
            {c.checks.map((line, i) => (
              <li key={line} className="spec-row swap" style={{ "--i": i + 1 } as React.CSSProperties}>
                <span className="tag text-sign">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[1.08rem] font-semibold">{line}</span>
              </li>
            ))}
          </ol>
          <p className="swap mt-5 flex items-start gap-3 rounded-2xl bg-bollard/30 p-4 text-[0.98rem]" style={{ "--i": c.checks.length + 1 } as React.CSSProperties}>
            <span className="bollard mt-0.5" aria-hidden />
            <span>
              <b>You approve before any work begins.</b> We explain what we found and what it will cost. No surprises on your bill.
            </span>
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href={SITE.phoneHref} className="btn btn-yellow">
              <PhoneIcon /> {SITE.phone}
            </a>
            <Link href={`/contact?concern=${c.id}`} className="btn btn-white">
              Send this to the shop <span aria-hidden>→</span>
            </Link>
          </div>
          <p className="mt-4 text-[0.86rem] text-ink-2">
            General guidance, not a diagnosis. This falls under{" "}
            <Link href={`/services/${c.service}`} className="link">
              {c.serviceName}
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
