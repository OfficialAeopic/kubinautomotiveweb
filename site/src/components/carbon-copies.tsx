"use client";

import Image from "next/image";
import { useState } from "react";

type Copy = {
  id: string;
  tab: string;
  era: string;
  paper: string;
  title: string;
  body: string;
  photo: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
};

const COPIES: Copy[] = [
  {
    id: "white",
    tab: "White copy",
    era: "1978",
    paper: "",
    title: "Frankie & Emma open the doors",
    body: "Frankie and Emma Kubin opened the doors on South College Avenue in 1978 with a simple belief: people deserve to know exactly what is wrong with their car and exactly what it will cost to fix it. No hidden fees. No unnecessary repairs. No runaround.",
    photo: "/photos/kubin-auto-business-open.jpg",
    w: 750,
    h: 1065,
    alt: "Newspaper clipping from The Eagle, July 4, 1978: two men in work shirts in front of the Kubin Automotive Service building",
    caption: "The Eagle, Business & Industrial Review. July 4, 1978.",
  },
  {
    id: "canary",
    tab: "Canary copy",
    era: "1990s",
    paper: "paper-canary",
    title: "Kent carries the standard",
    body: "Their son Kent Kubin came up alongside the shop and carried the standard through the second generation, raising the bar on the technical side as cars got more complex.",
    photo: "/photos/kubin-auto-sign.jpg",
    w: 750,
    h: 533,
    alt: "Older film photo of two men under the maroon Kubin Automotive Service sign at 3515 S. College",
    caption: "The old sign. 3515 S. College.",
  },
  {
    id: "pink",
    tab: "Pink copy",
    era: "Today",
    paper: "paper-pink",
    title: "Kolton runs it now",
    body: "Today Kolton Kubin, Kent's son and the third generation, runs the shop. The equipment has been updated. The methods have evolved. The honesty has never changed.",
    photo: "/photos/kubin-sign-today.jpg",
    w: 1250,
    h: 520,
    alt: "The Kubin Automotive roadside sign today: General Automotive Repair and Maintenance, 979-779-7484, Family Owned and Operated Since 1978",
    caption: "The sign out front today.",
  },
];

/** Three generations as the three sheets of a carbon-copy repair order. */
export function CarbonCopies() {
  const [front, setFront] = useState(0);

  return (
    <div>
      <div role="tablist" aria-label="Three generations" className="flex gap-1.5">
        {COPIES.map((c, i) => (
          <button
            key={c.id}
            role="tab"
            id={`copy-tab-${c.id}`}
            aria-selected={front === i}
            aria-controls={`copy-panel-${c.id}`}
            onClick={() => setFront(i)}
            className={`paper ${c.paper} flex-1 rounded-t-md px-2 pb-2 pt-2.5 text-left transition-transform sm:px-4 ${
              front === i ? "translate-y-0" : "translate-y-2 opacity-80 hover:translate-y-1 hover:opacity-100"
            }`}
          >
            <span className="label block text-[0.6rem] text-ink-soft sm:text-[0.68rem]">{c.tab}</span>
            <span className="display block text-[1.6rem] text-ink sm:text-[2.2rem]">{c.era}</span>
          </button>
        ))}
      </div>

      <div className="relative">
        {COPIES.map((c, i) => (
          <article
            key={c.id}
            role="tabpanel"
            id={`copy-panel-${c.id}`}
            aria-labelledby={`copy-tab-${c.id}`}
            hidden={front !== i}
            className={`copy-sheet paper on-paper ${c.paper} rounded-b-md p-5 sm:p-8 lg:p-10`}
          >
            <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
              <div>
                <p className="label text-stamp">Generation {i + 1} of 3</p>
                <h3 className="mt-3 text-[clamp(2.2rem,5.5vw,4rem)]">{c.title}</h3>
                <p className="mt-5 max-w-xl text-lg">{c.body}</p>
                <div className="ruled mt-6 max-w-md">
                  <p className="flex justify-between py-1.5">
                    <span className="label">Shop</span>
                    <span className="typed text-sm">3515 S College Ave, Bryan</span>
                  </p>
                  <p className="flex justify-between py-1.5">
                    <span className="label">Standard</span>
                    <span className="pen text-[1.35rem]">never oversell</span>
                  </p>
                </div>
              </div>
              <figure className={`print tape mx-auto w-full ${c.h > c.w ? "max-w-[19rem]" : "max-w-[30rem]"} ${i % 2 ? "rotate-[1.5deg]" : "rotate-[-1.5deg]"}`}>
                <Image src={c.photo} alt={c.alt} width={c.w} height={c.h} sizes="(min-width: 1024px) 30rem, 90vw" />
                <figcaption className="pen pt-2 text-center text-[1.3rem]">{c.caption}</figcaption>
              </figure>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
