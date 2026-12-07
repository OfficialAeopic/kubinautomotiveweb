"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import "./beam-reveal.css";

export type BeamRevealProps = {
  /** Wrapper element. Default "section". */
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Class for the box that holds the children (above the light). */
  contentClassName?: string;
  style?: CSSProperties;
  /** Let the pointer steer the beams (fine pointers only). Default true. */
  steer?: boolean;
  /** When set, a real toggle button with this label is rendered; pressed = wider, brighter beams. */
  highBeamLabel?: string;
  /** Class for that toggle button (position and look are the caller's). */
  highBeamClassName?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
};

/**
 * A dark scene lit by two headlight beams. On load the lamps flicker on and everything marked
 * `fx-br-lit` (text) or `fx-br-lit-img` (pictures) comes up from near-dark to full, then stays
 * fully readable. With a mouse the beams lean toward the pointer and a soft hot spot follows it.
 * Children are ordinary content: nothing is hidden from a screen reader, and with reduced motion
 * or no script the scene is simply lit.
 */
export function BeamReveal({ as, children, className, contentClassName, style, steer = true, highBeamLabel, highBeamClassName, ...aria }: BeamRevealProps) {
  const Tag = (as ?? "section") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [high, setHigh] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !steer) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = Math.min(1, Math.max(0, (x - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (y - r.top) / r.height));
      el.style.setProperty("--br-steer", (px * 2 - 1).toFixed(3));
      el.style.setProperty("--br-px", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--br-py", `${(py * 100).toFixed(1)}%`);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const enter = () => el.setAttribute("data-steering", "");
    const leave = () => {
      el.removeAttribute("data-steering");
      el.style.setProperty("--br-steer", "0");
    };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, [steer]);

  return (
    <Tag ref={ref} className={`fx-br${className ? ` ${className}` : ""}`} style={style} data-high={high ? "" : undefined} {...aria}>
      <span className="fx-br__light" aria-hidden="true">
        <span className="fx-br__beam fx-br__beam--l" />
        <span className="fx-br__beam fx-br__beam--r" />
        <span className="fx-br__spot" />
        <span className="fx-br__floor" />
      </span>
      <div className={`fx-br__content${contentClassName ? ` ${contentClassName}` : ""}`}>{children}</div>
      {highBeamLabel ? (
        <button type="button" className={`fx-br__high${highBeamClassName ? ` ${highBeamClassName}` : ""}`} aria-pressed={high} onClick={() => setHigh((v) => !v)}>
          <span className="fx-br__lamp" aria-hidden="true" />
          {highBeamLabel}
        </button>
      ) : null}
    </Tag>
  );
}
