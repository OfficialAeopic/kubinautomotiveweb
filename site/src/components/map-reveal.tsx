"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

/** The Google map only loads if the visitor asks for it. Nothing third-party loads by default. */
export function MapReveal() {
  const [show, setShow] = useState(false);
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border-2 border-ink bg-door-2 sm:aspect-[16/10]">
      {show ? (
        <iframe title="Map: Kubin Automotive Service, 3515 S College Ave, Bryan, TX" src={SITE.mapsEmbed} className="h-full w-full" loading="lazy" referrerPolicy="no-referrer" />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent 0 27px, var(--color-rule) 27px 28px), repeating-linear-gradient(90deg, transparent 0 27px, var(--color-rule) 27px 28px)" }}
        >
          <p className="font-display font-extrabold tracking-tight [font-stretch:82%] bg-door px-3 py-1 text-[clamp(1.8rem,5vw,3rem)]">
            {SITE.street}
            <br />
            {SITE.city}, {SITE.state} {SITE.zip}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" className="btn btn-ink" onClick={() => setShow(true)}>
              Show the map
            </button>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-white bg-door text-ink">
              Get directions
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
