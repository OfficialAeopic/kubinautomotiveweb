"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { COMPLAINTS } from "@/lib/complaints";
import { SITE } from "@/lib/site";
import { PhoneIcon } from "./call-bar";

/**
 * The hero: a live repair order. The visitor ticks what the car is doing and
 * the ticket writes up what the shop would look at. Server-rendered already
 * filled in, so it reads fine with no JavaScript and with reduced motion.
 */
export function RepairOrder() {
  const [id, setId] = useState(COMPLAINTS[0].id);
  const [today, setToday] = useState("");
  const c = COMPLAINTS.find((x) => x.id === id) ?? COMPLAINTS[0];

  useEffect(() => {
    setToday(
      new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", month: "short", day: "numeric", year: "numeric" }).format(new Date()),
    );
  }, []);

  return (
    <div className="ticket-stack ticket-drop mx-auto w-full max-w-[34rem] lg:rotate-[-1.2deg]">
      <article className="ticket paper on-paper" aria-label="Repair order">
        {/* Pad header */}
        <header className="flex items-center justify-between gap-3 rounded-t-[3px] border-b-4 border-gold bg-counter-3 px-4 py-3 sm:px-5">
          <Image src="/kubin-logo.png" alt="" width={720} height={281} className="h-9 w-auto sm:h-10" />
          <div className="text-right leading-none">
            <p className="display text-[1.5rem] tracking-[0.08em] text-paper sm:text-[1.75rem]">Repair Order</p>
            <p className="redno mt-1 text-[0.95rem] !text-[#ff8a80]">
              N<span className="align-super text-[0.6em]">o</span> 1978
            </p>
          </div>
        </header>

        <div className="px-4 pb-5 pt-3 sm:px-5">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-0 border-b-2 border-ink pb-2 text-[0.8rem] xs:grid-cols-[1fr_1.5fr]">
            <div className="flex items-baseline gap-2">
              <dt className="label text-[0.65rem]">Date</dt>
              <dd className="pen min-h-[1.5rem] min-w-[5.5rem] border-b border-rule text-[1.25rem]" suppressHydrationWarning>
                {today}
              </dd>
            </div>
            <div className="flex min-w-0 items-baseline gap-2">
              <dt className="label text-[0.65rem]">Shop</dt>
              <dd className="typed min-w-0 truncate border-b border-rule text-[0.8rem]">{SITE.street}, Bryan</dd>
            </div>
          </dl>

          {/* 1. Customer states */}
          <fieldset className="mt-3">
            <legend className="label flex w-full items-baseline justify-between">
              <span>1. Customer states</span>
              <span className="font-normal normal-case tracking-normal text-ink-soft">tick one</span>
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {COMPLAINTS.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  className={`chip ${x.id === "due" ? "col-span-2" : ""}`}
                  aria-pressed={x.id === id}
                  onClick={() => setId(x.id)}
                >
                  <span className="box" aria-hidden />
                  {x.chip}
                </button>
              ))}
            </div>
          </fieldset>

          <div aria-live="polite" aria-atomic="true">
            <p key={`says-${c.id}`} className="pen mt-3 min-h-[2.2em] text-[1.55rem] leading-[1.1] sm:text-[1.7rem]">
              <span className="write">&ldquo;{c.says}&rdquo;</span>
            </p>

            {/* 2. We'll look at */}
            <p className="label mt-2">2. We&rsquo;ll look at</p>
            <ol key={`checks-${c.id}`} className="ruled mt-1">
              {c.checks.map((line, i) => (
                <li key={line} className="flex items-baseline gap-3 py-[0.3rem]">
                  <span className="typed w-5 shrink-0 text-[0.8rem] text-ink-soft">{i + 1}.</span>
                  <span className="pen write text-[1.5rem] sm:text-[1.6rem]" style={{ "--i": i + 1 } as React.CSSProperties}>
                    {line}
                  </span>
                </li>
              ))}
            </ol>

            {/* 3. Before any work */}
            <div className="mt-3 grid grid-cols-[1fr_auto] items-center gap-3">
              <div>
                <p className="label">3. Before any work begins</p>
                <p className="typed mt-1 text-[0.86rem] leading-snug">We explain what we found and what it will cost. No surprises on your bill.</p>
              </div>
              <span key={`stamp-${c.id}`} className="stamp stamp-in mr-1 text-center" style={{ "--i": c.checks.length + 1 } as React.CSSProperties}>
                You approve
                <br />
                first
              </span>
            </div>
          </div>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            <a href={SITE.phoneHref} className="btn btn-ink !text-[1.2rem]">
              <PhoneIcon /> {SITE.phone}
            </a>
            <Link href={`/contact?concern=${c.id}`} className="btn btn-line !text-[1.2rem] text-ink">
              Send this write-up <span aria-hidden>→</span>
            </Link>
          </div>
          <p className="typed mt-3 text-[0.72rem] leading-snug text-ink-soft">
            Customer copy. General guidance, not a diagnosis. Filed under{" "}
            <Link href={`/services/${c.service}`} className="underline underline-offset-2">
              {c.serviceName}
            </Link>
            .
          </p>
        </div>
      </article>
    </div>
  );
}
