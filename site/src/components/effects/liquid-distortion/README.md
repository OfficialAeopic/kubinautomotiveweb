# Liquid distortion

A soft liquid ripple over an image (or any content) while the pointer is on it. It eases in, drifts, and eases back to perfectly still.

## Use

```tsx
<LiquidDistortion className="overflow-hidden rounded-3xl" strength={12}>
  <img src="/photo.webp" alt="…" className="h-full w-full object-cover" />
</LiquidDistortion>
```

Props: `children`, `strength` (peak displacement in px, default 14), `frequency` (ripple size, default 0.012), `onFocus` (also ripple on keyboard focus inside), `className`, `style`.

Give the wrapper `overflow: hidden` and a size; the ripple pushes pixels a little past the edge.

## Dependencies

React only. An inline SVG filter (`feTurbulence` + `feDisplacementMap`). No WebGL, no library.

## Performance budget

- About 0.9 KB gzipped. Server-rendered: the content is in the HTML and paints before any script.
- The filter is attached only while the ripple is alive and removed when it has settled, so resting content costs nothing extra.
- Keep wrapped areas under roughly 900×700 CSS pixels; SVG displacement is drawn on the CPU in some browsers.

## Mobile

No hover on touch screens, so there is no ripple and no cost: the content is shown as is. That is the intended fallback.

## Reduced motion and no script

The content is shown still. Nothing else changes.

## Accessibility

Purely visual. It adds no focus stop and does not change the content's semantics. The displacement is small enough that text stays readable, but prefer wrapping pictures, not paragraphs.

## Layout shift

None. The wrapper is `position: relative` and takes the size you give it.
