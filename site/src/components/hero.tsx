import Image from "next/image";
import { DitherField, DitherReveal } from "@/components/effects/dither";
import { ParallaxScene } from "@/components/effects/parallax-scene";
import { LiquidButton } from "@/components/effects/liquid-button";
import { SITE } from "@/lib/site";
import { PhoneIcon } from "./call-bar";
import { OpenNow } from "./open-now";

/**
 * The hero is the front of the shop: a white roll-up door, the yellow posts between the bays, the
 * year on the wall, and a real photo of two trucks in the bays. Each sits at its own depth and
 * moves a little with the pointer and the scroll (kit: parallax scene). The door "rolls up" once
 * on load. With reduced motion everything is simply in place.
 */
export function Hero() {
  return (
    <ParallaxScene
      as="section"
      aria-labelledby="hero-heading"
      className="ribs overflow-hidden border-b-2 border-ink"
      contentClassName="wrap grid min-h-[min(46rem,calc(100svh-4rem))] items-center gap-10 pb-14 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:pb-20 lg:pt-14"
      style={{ "--ps-shift-x": "34px", "--ps-shift-y": "20px", "--ps-scroll": "120px" } as React.CSSProperties}
      layers={[
        {
          id: "horizon",
          depth: -0.9,
          node: <DitherField className="absolute inset-x-[-4%] bottom-[-6%] h-[30%]" variant="horizon" color="#8e2b3a" cell={5} strength={0.55} animate />,
        },
        {
          id: "year",
          depth: -0.45,
          node: (
            <span className="outline-type absolute right-[-2vw] top-[4%] select-none font-display text-[clamp(9rem,30vw,27rem)] font-extrabold leading-none tracking-[-0.05em] opacity-40 [font-stretch:76%]">
              {SITE.founded}
            </span>
          ),
        },
        {
          id: "posts",
          depth: 0.85,
          node: (
            <span className="absolute bottom-[-1.5rem] right-[7%] hidden items-end gap-[clamp(5rem,13vw,11rem)] lg:flex">
              <span className="bollard !h-36 !w-12 !rounded-t-[1.25rem] !border-2" />
              <span className="bollard !h-36 !w-12 !rounded-t-[1.25rem] !border-2" />
            </span>
          ),
        },
      ]}
    >
      <div className="relative">
        <p className="tag tag-box rise bg-white text-sign">
          {SITE.street} · {SITE.city}, Texas · Since {SITE.founded}
        </p>
        <h1 id="hero-heading" className="mt-6 text-[clamp(3.1rem,10.5vw,8rem)]">
          <span className="rise block" style={{ "--i": 1 } as React.CSSProperties}>
            Fix what
          </span>
          <span className="rise block" style={{ "--i": 2 } as React.CSSProperties}>
            needs fixing.
          </span>
          <span className="rise block text-sign" style={{ "--i": 3 } as React.CSSProperties}>
            Nothing more.
          </span>
        </h1>
        <p className="rise mt-7 max-w-xl text-lg text-ink-2 lg:text-xl" style={{ "--i": 4 } as React.CSSProperties}>
          Three generations of Kubins have run this shop on South College Avenue with one rule: fix what needs fixing, charge a fair price,
          never oversell.
        </p>
        <div className="rise mt-8 flex flex-wrap items-center gap-4" style={{ "--i": 5 } as React.CSSProperties}>
          <LiquidButton
            as="a"
            href={SITE.phoneHref}
            className="min-h-[3.75rem] gap-2.5 border-2 border-ink px-7 font-display text-[1.35rem] font-extrabold tracking-tight shadow-[4px_4px_0_var(--color-ink)] [font-stretch:85%]"
            style={{ "--lb-bg": "var(--color-bollard)", "--lb-ink": "var(--color-ink)", "--lb-fill": "var(--color-ink)", "--lb-on-fill": "#fff" } as React.CSSProperties}
          >
            <PhoneIcon /> {SITE.phone}
          </LiquidButton>
          <a href="#whats-it-doing" className="btn btn-white">
            Tell us what it&rsquo;s doing <span aria-hidden>↓</span>
          </a>
        </div>
        <p className="rise mt-6"><OpenNow className="tag-box bg-white text-ink" /></p>
      </div>

      {/* The bay: a real photo behind a door that rolls up once. */}
      <figure className="rise relative mx-auto w-full max-w-[30rem] lg:mr-0" style={{ "--i": 3 } as React.CSSProperties}>
        <div className="panel panel-shadow relative overflow-hidden !rounded-[1.5rem]">
          <DitherReveal className="aspect-[750/537]" tones={["#111a27", "#f4f2ec"]} cell={4} duration={1400}>
            <Image src="/photos/classic-truck.jpg" alt="Two classic Ford pickups backed into the two bays of the Kubin shop, yellow posts between the doors" width={750} height={537} priority sizes="(min-width: 1024px) 30rem, 92vw" className="h-full w-full object-cover" />
          </DitherReveal>
          <span aria-hidden className="ribs door-up absolute inset-0 border-b-2 border-ink" />
        </div>
        <figcaption className="tag mt-3 flex items-center gap-2 text-ink-2">
          <span className="bollard" aria-hidden /> Two classic Fords in the bays at {SITE.street}.
        </figcaption>
      </figure>
    </ParallaxScene>
  );
}
