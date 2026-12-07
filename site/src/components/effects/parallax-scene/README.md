# Parallax scene (3D parallax)

A scene built from layers at different depths. Near layers travel further than far ones as the pointer moves and as the scene scrolls away, and the whole scene leans a degree or two toward the pointer. The real content sits on top and never moves, so it stays easy to read and to click.

## Use

```tsx
<ParallaxScene
  as="section"
  aria-labelledby="hero-heading"
  className="min-h-[80svh] overflow-hidden"
  layers={[
    { id: "sky", depth: -0.8, node: <Backdrop /> },
    { id: "lines", depth: 0.2, node: <Lines /> },
    { id: "motes", depth: 0.9, node: <Motes /> },
  ]}
>
  <h1 id="hero-heading">…</h1>
</ParallaxScene>
```

Props: `layers` (`id`, `depth` from -1 far to 1 near, `node`, `className`), `children`, `pointer`, `scroll`, `as`, `className`, `contentClassName`, `style`, `aria-labelledby`.

Each layer fills the scene (`position: absolute; inset: 0`); place things inside it yourself. Give the scene `overflow: hidden` and bleed layers a little past the edges so movement never shows a gap.

Theme with CSS variables: `--ps-shift-x`, `--ps-shift-y` (pointer travel at depth 1), `--ps-scroll` (scroll travel at depth 1), `--ps-tilt`.

## Dependencies

React only. One plain stylesheet with prefixed class names (`fx-…`), imported by the component; CSS 3D transforms. No library.

## Performance budget

- About 1 KB of script gzipped. Server-rendered: layers and content are in the HTML.
- The loop runs only while something is changing and the scene is on screen. It writes three CSS variables per frame; the browser does the rest on the compositor.
- Budget the layers, not the script: five or six layers, each a single image, SVG or canvas.

## Mobile

No pointer tracking on touch screens. Layers still drift apart gently on scroll. Reduce `--ps-scroll` if a layer holds a large image.

## Reduced motion and no script

Every layer sits still in its designed position. The composition must already look right with no movement: design the still frame first.

## Accessibility

The layer stack is `aria-hidden` and ignores the pointer. Only `children` carry content and focus.

## Layout shift

None. Layers are absolutely positioned inside the scene; the content sets the height.
