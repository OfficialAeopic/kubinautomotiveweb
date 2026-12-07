"use client";

import { useEffect, useState } from "react";
import { COMPLAINTS, getComplaint } from "@/lib/complaints";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

const EXTRA = ["State inspection", "Other / not sure"];

const input = "field mt-1.5";

/**
 * Service request, laid out as the shop's own form.
 * STAGING: this form does not send anything anywhere. There is no API route.
 * Wire it to the shop's inbox before launch.
 */
export function RequestForm() {
  const [done, setDone] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [concern, setConcern] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = getComplaint(q.get("concern"));
    const s = SERVICES.find((x) => x.slug === q.get("service"));
    if (c) {
      setConcern(c.says);
      setPicked([c.serviceName]);
    } else if (s) {
      setPicked([s.name]);
    }
  }, []);

  const toggle = (name: string) => setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  if (done) {
    return (
      <div className="">
        <div className="panel bg-door p-6 text-center sm:p-10" role="status">
          <span className="tag tag-box text-sign bg-white">Preview only</span>
          <h2 className="mt-8 text-[clamp(2.2rem,6vw,3.6rem)]">Nothing was sent.</h2>
          <p className="mx-auto mt-4 max-w-md text-lg">
            This is a staging preview, so the form is not connected yet. On the live site this is where we confirm we got your request
            and will call within one business day.
          </p>
          <p className="mt-6">
            Need the shop now? Call{" "}
            <a href={SITE.phoneHref} className="link whitespace-nowrap">
              {SITE.phone}
            </a>
          </p>
          <button type="button" className="btn btn-white mt-8 text-ink" onClick={() => setDone(false)}>
            Back to the form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="">
      <form
        className="panel bg-door"
        noValidate={false}
        onSubmit={(e) => {
          e.preventDefault();
          if (picked.length === 0) {
            setError("Please tick at least one service, or 'Other / not sure'.");
            return;
          }
          setError("");
          setDone(true);
          window.scrollTo({ top: 0, behavior: "auto" });
        }}
      >
        <div className="flex items-center justify-between gap-3 rounded-t-[3px] bg-night px-5 py-4 text-white sm:px-8">
          <h2 className="text-[1.7rem]">Service request</h2>
          <span className="rounded-sm bg-bollard px-2 py-1 text-[0.7rem] font-bold text-ink">PREVIEW: DOES NOT SEND</span>
        </div>

        <div className="space-y-8 px-5 py-7 sm:px-8">
          <fieldset>
            <legend className="tag text-sign">1. Your information</legend>
            <div className="mt-3 grid gap-5 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="tag text-[0.7rem]">Full name *</span>
                <input className={input} name="name" autoComplete="name" required />
              </label>
              <label className="block">
                <span className="tag text-[0.7rem]">Phone *</span>
                <input className={input} name="phone" type="tel" inputMode="tel" autoComplete="tel" required />
              </label>
              <label className="block">
                <span className="tag text-[0.7rem]">Email *</span>
                <input className={input} name="email" type="email" autoComplete="email" required />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="tag text-sign">2. Your vehicle</legend>
            <div className="mt-3 grid grid-cols-[6.5rem_1fr] gap-5 sm:grid-cols-[7rem_1fr_1fr]">
              <label className="block">
                <span className="tag text-[0.7rem]">Year *</span>
                <input className={input} name="year" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} required />
              </label>
              <label className="block">
                <span className="tag text-[0.7rem]">Make *</span>
                <input className={input} name="make" required />
              </label>
              <label className="col-span-2 block sm:col-span-1">
                <span className="tag text-[0.7rem]">Model *</span>
                <input className={input} name="model" required />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="tag text-sign">3. Services needed * (tick all that apply)</legend>
            <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
              {[...SERVICES.map((s) => s.name), ...EXTRA].map((name) => (
                <button key={name} type="button" className="chip" aria-pressed={picked.includes(name)} onClick={() => toggle(name)}>
                  <span className="box" aria-hidden />
                  {name}
                </button>
              ))}
            </div>
            {error && (
              <p role="alert" className="mt-2 text-sm font-bold text-[#b3261e]">
                {error}
              </p>
            )}
          </fieldset>

          <fieldset>
            <legend className="tag text-sign">4. What is the vehicle doing?</legend>
            <label className="mt-3 block">
              <span className="tag text-[0.7rem]">What is it doing? (optional)</span>
              <textarea
                className={`${input} min-h-28`}
                name="details"
                value={concern}
                onChange={(e) => setConcern(e.target.value)}
                placeholder="A sound, a smell, a light, a shake. When does it happen?"
              />
            </label>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {COMPLAINTS.slice(0, 5).map((c) => (
                <button key={c.id} type="button" className="text-[0.78rem] text-sign underline underline-offset-2" onClick={() => setConcern(c.says)}>
                  {c.chip}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="tag text-sign">5. Best way to reach you *</legend>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
              {["Phone call", "Text message", "Email"].map((m, i) => (
                <label key={m} className="flex min-h-11 cursor-pointer items-center gap-2.5 text-[0.95rem]">
                  <input type="radio" name="reach" value={m} defaultChecked={i === 0} className="h-5 w-5 accent-[#1f3a8a]" />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="border-t-2 border-ink pt-6">
            <button type="submit" className="btn btn-ink w-full sm:w-auto">
              Request service
            </button>
            <p className="mt-4 text-[0.8rem] text-ink-2">
              We will get back to you within one business day. No obligation, no upsells. Prefer to call? {SITE.phone}.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
