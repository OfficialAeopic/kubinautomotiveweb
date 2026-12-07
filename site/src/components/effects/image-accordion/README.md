# Image accordion

A row of panels, each with a picture behind it. One is open at a time: the open panel takes the room and shows its text and links; the others wait as slim columns with their titles turned on their side. In a narrow container the panels stack and open downward.

## Use

```tsx
<ImageAccordion
  aria-label="What we offer"
  defaultOpen="first"
  items={[
    { id: "first", title: "First panel", media: <img src="/a.webp" alt="" />, body: <p>…</p> },
    { id: "second", title: "Second panel", media: <img src="/b.webp" alt="" />, body: <p>…</p> },
  ]}
/>
```

Props: `items` (`id`, `title`, `media`, `body`), `defaultOpen`, `openOnHover` (default true), `headingLevel` (2–4), `numbered`, `className`, `style`, `aria-label`.

Theme with CSS variables on the wrapper: `--ia-height`, `--ia-radius`, `--ia-gap`, `--ia-surface` (falls back to `--fx-surface`), `--ia-ink`, `--ia-scrim` (space-separated RGB, falls back to `--fx-scrim-rgb`), `--ia-open-grow`.

## Dependencies

React only. One plain stylesheet with prefixed class names (`fx-…`), imported by the component. Layout switches with a container query, so it follows the width of its own box, not the screen.

## Performance budget

- About 1.2 KB of script gzipped, plus about 1 KB of CSS. Server-rendered with the first panel open; works before hydration.
- Motion is `flex-grow`, `grid-template-rows` and `opacity` only. Pictures are whatever you pass in: use lazy-loaded, correctly sized images.

## Mobile

Under 46rem of container width the panels stack. Each title row is a 68px-tall button. Hover-to-open is off; tap opens.

## Reduced motion and no script

Reduced motion: panels switch instantly. No script: the first panel is open and readable; the rest show their titles.

## Accessibility

- Accordion pattern: each title is a `<button>` inside a heading, with `aria-expanded` and `aria-controls`; each body is tied to its button with `aria-controls` (no extra landmark, so it never clashes with page regions).
- Arrow keys, Home and End move between titles; Enter or Space opens.
- The focus ring is two-tone (a light line inside a dark band: `--ia-ring`, `--ia-ring-backing`), so it passes 3:1 over any photograph.
- Closed bodies are `visibility: hidden`, so their links are out of the tab order and hidden from screen readers until opened.
- Pictures are decorative (`aria-hidden` wrapper); put meaning in the title and body. A dark scrim keeps text contrast above 4.5:1 over any picture.

## Layout shift

None in the side-by-side layout (fixed `--ia-height`). Stacked, the open panel changes height by design, in response to a tap.
