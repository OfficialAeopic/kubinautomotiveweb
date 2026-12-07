import Image from "next/image";
import Link from "next/link";
import { BeamReveal } from "@/components/effects/beam-reveal";
import { LiquidButton } from "@/components/effects/liquid-button";
import { SITE } from "@/lib/site";
import { PhoneIcon } from "./call-bar";
import { OpenNow } from "./open-now";

/**
 * The hero is the shop seen through the windshield as you pull in before sunrise: dark, then the
 * headlights come on and light up the rule the shop runs on and the two bays (a real photo).
 * With a mouse the beams lean toward the pointer; the "High beams" switch widens them. The copy is
 * ordinary text from the first paint, and with reduced motion the scene is simply lit.
 */
export function Hero() {
  return (
    <BeamReveal
      as="section"
      aria-labelledby="hero-heading"
      className="on-dark border-b-2 border-ink text-white"
      contentClassName="wrap grid min-h-[min(47rem,calc(100svh-4rem))] items-center gap-10 pb-20 pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:pb-24 lg:pt-14"
      style={{ "--br-dark": "var(--color-night)" } as React.CSSProperties}
      highBeamLabel="High beams"
      highBeamClassName="tag bottom-4 right-4 min-h-11 rounded-full border-2 border-white/60 bg-night px-4 text-white backdrop-blur-sm hover:border-bollard sm:bottom-6 sm:right-6"
    >
      {/* The year, ghosted on the back wall. Generated content: decoration, never the page's largest paint. */}
      <span
        aria-hidden
        data-year={SITE.founded}
        className="fx-br-lit outline-type-light pointer-events-none absolute right-[-3vw] top-[2%] -z-10 block h-[1em] w-[2.35em] select-none overflow-visible whitespace-nowrap text-right font-display text-[clamp(8rem,27vw,24rem)] font-extrabold leading-none tracking-[-0.05em] [font-stretch:76%] before:content-[attr(data-year)]"
      />

      {/* fx-br-safe: a dark, soft-edged backing so the copy keeps its contrast wherever a beam crosses it. */}
      <div className="fx-br-safe relative">
        <p className="fx-br-lit tag tag-box border-white/50 text-bollard">
          {SITE.street} · {SITE.city}, Texas · Since {SITE.founded}
        </p>
        <h1 id="hero-heading" className="fx-br-lit mt-6 text-[clamp(3.1rem,10.5vw,8rem)] [text-shadow:0_0_42px_rgb(255_236_178/0.28)]">
          <span className="block">Fix what</span>
          <span className="block">needs fixing.</span>
          <span className="block text-bollard">Nothing more.</span>
        </h1>
        <p className="fx-br-lit mt-7 max-w-xl text-lg text-white lg:text-xl">
          Three generations of Kubins have run this shop on South College Avenue with one rule: fix what needs fixing, charge a fair price,
          never oversell.
        </p>
        {/* The actions are never dimmed: they are usable from the first paint. */}
        <div data-primary-actions className="mt-8 flex flex-wrap items-center gap-4">
          <LiquidButton
            as="a"
            href={SITE.phoneHref}
            className="min-h-[3.75rem] gap-2.5 border-2 border-white px-7 font-display text-[1.35rem] font-extrabold tracking-tight shadow-[4px_4px_0_rgb(255_255_255/0.85)] [font-stretch:85%]"
            style={{ "--lb-bg": "var(--color-bollard)", "--lb-ink": "var(--color-ink)", "--lb-fill": "#fff", "--lb-on-fill": "var(--color-ink)" } as React.CSSProperties}
          >
            <PhoneIcon /> {SITE.phone}
          </LiquidButton>
          <Link href="/contact" className="btn btn-white">
            Request service <span aria-hidden>→</span>
          </Link>
          <a href="#whats-it-doing" className="link tag text-white">
            Or tell us what it&rsquo;s doing <span aria-hidden>↓</span>
          </a>
        </div>
        <p className="mt-6"><OpenNow className="tag-box border-white/50 text-white" /></p>
      </div>

      {/* The bays, caught in the lights: a real photo. */}
      <figure className="relative mx-auto w-full max-w-[28rem] lg:mr-0">
        <div className="relative overflow-hidden rounded-[1.5rem] border-2 border-white/70 shadow-[0_0_70px_rgb(255_236_178/0.16)]">
          <Image
            src="/photos/classic-truck.jpg"
            alt="Two classic Ford pickups backed into the two bays of the Kubin shop, yellow posts between the doors"
            width={750}
            height={537}
            priority
            sizes="(min-width: 1024px) 28rem, 92vw"
            className="fx-br-lit-img aspect-[750/537] h-auto w-full object-cover"
          />
        </div>
        <figcaption className="fx-br-lit fx-br-safe tag mt-3 flex items-center gap-2 text-white">
          <span className="bollard" aria-hidden /> Two classic Fords in the bays at {SITE.street}.
        </figcaption>
      </figure>
    </BeamReveal>
  );
}
