# Beam reveal

A dark scene lit by two headlight beams. On load the lamps flicker on and the content comes up from near-dark to fully lit, then stays readable. With a mouse the beams lean toward the pointer and a soft hot spot follows it. An optional real toggle button switches to wider, brighter "high beams".

## Use

```tsx
<BeamReveal as="section" aria-labelledby="hero-heading" className="text-white" contentClassName="mx-auto max-w-6xl px-4 py-24" highBeamLabel="High beams" highBeamClassName="bottom-6 right-6 rounded-full border px-4 py-2">
  <h1 id="hero-heading" className="fx-br-lit">The headline</h1>
  <p className="fx-br-lit">Supporting copy.</p>
  <a href="/contact">An action (not dimmed: usable at once)</a>
  <img className="fx-br-lit-img" src="/photo.webp" alt="…" width={800} height={600} />
</BeamReveal>
```

Mark text the light should reveal with `fx-br-lit` and pictures with `fx-br-lit-img`. Put `fx-br-safe` on every box that holds copy: it adds a nearly opaque, soft-edged dark backing above the beams, so text keeps its contrast wherever a beam crosses it and with high beams on (tune with `--br-safe-alpha`, default 0.93). Without it, text over a beam can fall below 3:1. Leave buttons and links unmarked so they are usable from the first paint.

Props: `as`, `children`, `className`, `contentClassName`, `style`, `steer` (default true), `highBeamLabel`, `highBeamClassName`, `aria-label` / `aria-labelledby`.

CSS variables: `--br-dark` (scene colour, falls back to `--fx-surface`), `--br-beam-rgb` (lamp colour as space-separated RGB), `--br-gain`, `--br-spread`, `--br-lamp-l`, `--br-lamp-r` (lamp positions along the bottom edge), `--br-tilt-l`, `--br-tilt-r`, `--br-dim`, `--br-img-dim`.

## Use when / do not use when

Use for one hero or one feature band where darkness-to-light fits the subject (vehicles, night work, a reveal). Do not use on a light-themed page section, more than once on a page, or over long body copy.

## Dependencies

React only. One plain stylesheet with prefixed class names (`fx-br…`).

## Performance budget

About 0.9 KB of script gzipped plus about 1.3 KB of CSS (estimate, not measured). No canvas and no images: the light is three gradients. The content is server-rendered and present at first paint; the start-up is one CSS animation of a custom property. Pointer steering is one passive listener, throttled to a frame, writing three CSS variables. The beams use `filter: blur` and `mix-blend-mode: screen` on large layers: keep the scene to one screen of height.

## Mobile

No pointer: the beams sway slowly by themselves. Gain and spread are reduced under 640px so a tall column is not washed out.

## Reduced motion and no script

Reduced motion: no flicker, no sway, no steering; the scene is simply lit. No script: the same start-up runs (it is CSS); only steering and the toggle are missing. Browsers without `@property` skip the fade and show the lit scene.

## Accessibility

All content is ordinary DOM, never hidden; lit text ends at full opacity; copy must sit in an `fx-br-safe` box (measured on the first build: 9:1 or better for white and accent text at every beam position, high beams included). The light layer is `aria-hidden`. The high-beam control is a real `<button>` with `aria-pressed`. Do not mark interactive elements `fx-br-lit`.

## Layout shift

None. The light is absolutely positioned and clipped; nothing changes size.
