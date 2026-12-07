/**
 * Kit-wide colour tokens. CSS effects read them with `var(--fx-…, default)`; canvas effects cannot
 * use `var()`, so they resolve the same tokens here from the element's computed style.
 *
 * Set them once per site (for example on `:root`) or on any wrapper:
 *   --fx-accent      highlight colour (dither dots, accent particles, layer tint)
 *   --fx-ink         foreground drawn by canvas effects (defaults to the element's text colour)
 *   --fx-surface     dark base tone (dither reveal, accordion panel behind its picture)
 *   --fx-on-accent   text placed on the accent colour (number badges)
 *   --fx-scrim-rgb   space-separated RGB for scrims over pictures, e.g. `10 11 14`
 */
export const FX_DEFAULTS = {
  accent: "#5b8def",
  ink: "#f4f4f5",
  surface: "#16181d",
} as const;

export type FxToken = keyof typeof FX_DEFAULTS;

/**
 * Resolve a colour for canvas drawing: an explicit prop wins, then the `--fx-*` token on the
 * element, then (for ink) the element's own text colour, then the neutral default.
 * Read once when the effect starts; remount the effect if the theme changes at runtime.
 */
export function fxColor(el: Element, token: FxToken, override?: string): string {
  if (override) return override;
  const style = getComputedStyle(el);
  const value = style.getPropertyValue(`--fx-${token}`).trim();
  if (value) return value;
  if (token === "ink" && style.color) return style.color;
  return FX_DEFAULTS[token];
}
