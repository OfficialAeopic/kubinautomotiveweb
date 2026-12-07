# Dither

Two pieces that share one 8×8 ordered-dither (Bayer) matrix.

| Export | What it is |
| --- | --- |
| `DitherField` | A procedural dither texture that fills its box: a horizon of light, a rising orb, an edge fade or a vignette. Used as atmosphere behind headings. |
| `DitherReveal` | A transition for a picture: it first appears as a two-tone dither of itself, then resolves cell by cell into the real image. Runs once, when first on screen. |

## Use

```tsx
<DitherField className="absolute inset-x-0 bottom-0 h-40" variant="horizon" cell={4} animate />

<DitherReveal className="aspect-[4/3] rounded-3xl">
  <img src="/photo.webp" alt="…" className="h-full w-full object-cover" />
</DitherReveal>
```

`DitherField` props: `variant` (`horizon` | `orb` | `fade-up` | `fade-down` | `vignette`), `color`, `colorTo`, `cell` (px), `strength` (0..1), `animate`, `origin` (orb centre), `className`, `style`, `fallback`.
`DitherReveal` props: `children` (one same-origin image), `tones`, `cell`, `duration`, `className`, `style`.

Colours: `color` defaults to the `--fx-accent` token; `tones` default to `[--fx-surface, --fx-accent]`. Pass the props to override per instance. Tokens are read when the effect starts.

## Dependencies

React only. No library.

## Performance budget

- `DitherField`: about 1.6 KB gzipped, fetched only when its box nears the viewport (`React.lazy` + `IntersectionObserver`). One canvas pixel per cell: a 1440×200 band at `cell={4}` is 18,000 pixels per draw. Static fields draw once per resize. Animated fields draw about 12 times a second, only while on screen.
- `DitherReveal`: about 1.4 KB gzipped. One `drawImage` and one `getImageData` at low resolution, then roughly a second of frames. The canvas is removed when it finishes.

## Mobile

Same effect; raise `cell` (5 to 6) on small screens if you want fewer pixels. No pointer input is used.

## Reduced motion and no script

- `DitherField`: draws one still frame, never animates. With scripting off the `fallback` shows (default: nothing, the background stays as it is).
- `DitherReveal`: the picture is simply shown. With scripting off the picture appears on its own.

## Accessibility

Canvases are `aria-hidden`. `DitherReveal` never replaces the image element, so its alt text is untouched.

## Layout shift

None. Both fill a box whose size you set (`className`/`style`); the canvas is absolutely positioned inside it.

## Limits

`DitherReveal` needs a same-origin image (canvas pixel access). A cross-origin image is shown without the effect.
