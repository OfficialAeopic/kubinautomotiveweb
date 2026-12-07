# Exploded view

A layered drawing that comes apart as the reader scrolls. It starts assembled; the view pins, tips into three dimensions, and each layer lifts away from the next while its label lights up.

## Use

```tsx
<ExplodedView
  label="Diagram of the parts of the device"
  caption="A simplified drawing, not to scale."
  layers={[
    { id: "base", label: "Base", detail: "…", tint: "var(--brand-1)", art: <svg viewBox="0 0 500 400">…</svg> },
    { id: "core", label: "Core", detail: "…", tint: "var(--brand-2)", art: <svg viewBox="0 0 500 400">…</svg> },
  ]}
/>
```

Every layer's art must share one frame (same `viewBox` or image size, transparent background) so the assembled picture lines up.

Props: `layers` (`id`, `label`, `detail`, `art`, `tint`), `label`, `caption`, `length` (pinned scroll distance in viewport heights, default 3), `top` (offset for a sticky header), `planes`, `className`, `style`.

Theme with CSS variables: `--ev-gap` (distance between layers), `--ev-tilt`, `--ev-turn`, `--ev-badge-ink`. A layer without `tint` uses `--fx-accent`; badge text uses `--fx-on-accent`.

## Dependencies

React only. One plain stylesheet with prefixed class names (`fx-…`), imported by the component; CSS 3D transforms and `position: sticky`. No scroll library.

## Performance budget

- About 1.1 KB of script gzipped, plus about 1.2 KB of CSS. Server-rendered.
- One passive scroll listener, active only while the figure is on screen, writing a single CSS variable once per frame. Every transform and highlight is computed in CSS from that variable, on the compositor.
- Keep layer art light: aim for under 15 KB of SVG per layer.

## Mobile

Same scroll-driven motion with the stage on top. To keep the pinned view inside a phone screen, the legend shows the numbered dots in a row and only the current layer's text. All text stays in the page.

## Reduced motion and no script

A still figure, already separated, with every label lit and no pinning: the page scrolls past it normally. This is the default state in the HTML, so it is also what shows before hydration.

## Accessibility

- The stage has `role="img"` and your `label`. The legend is a real ordered list in the same order as the layers, so the content never depends on the animation.
- Colour is never the only cue: each layer carries a number that matches its label.
- No scroll hijacking: the page scrolls at its normal speed and the keyboard scrolls it the same way.

## Layout shift

On hydration the figure gains its scroll track (the section becomes `length` viewports tall). Place it below the first screen so that growth happens off screen. Inside the track nothing moves in the flow; only transforms change.
