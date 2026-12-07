"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { usePrefersReducedMotion } from "../_shared/hooks";
import "./exploded-view.css";

export type ExplodedLayer = {
  id: string;
  label: string;
  /** One or two plain sentences about this layer. */
  detail: ReactNode;
  /** The drawing for this layer: an SVG or image with a transparent background. All layers share one frame. */
  art: ReactNode;
  /** Colour for this layer's badge, outline and label highlight. */
  tint?: string;
};

export type ExplodedViewProps = {
  /** Bottom layer first. */
  layers: ExplodedLayer[];
  /** Caption under the figure (for example what the drawing is and is not). */
  caption?: ReactNode;
  /** Accessible name for the drawing as a whole. */
  label: string;
  /** Scroll distance of the pinned section, in viewport heights. */
  length?: number;
  /** Distance from the top of the viewport to the pinned view (clear a sticky header). */
  top?: string;
  /** Show the faint plane behind each layer once they separate. */
  planes?: boolean;
  className?: string;
  style?: CSSProperties;
};

/**
 * An exploded view driven by scrolling. The drawing starts assembled; as the reader scrolls, the
 * view pins, tips into three dimensions and the layers lift apart, each label lighting in turn.
 * With reduced motion or no script it is a still, already-separated figure with every label on.
 */
export function ExplodedView({
  layers,
  caption,
  label,
  length = 3,
  top = "5.5rem",
  planes = true,
  className,
  style,
}: ExplodedViewProps) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [live, setLive] = useState(false);
  const n = layers.length;

  useEffect(() => {
    const node = root.current;
    const rail = track.current;
    if (!node || !rail || reduced) {
      setLive(false);
      node?.style.removeProperty("--p");
      return;
    }
    setLive(true);
    let raf = 0;
    let active = false;
    const update = () => {
      raf = 0;
      const box = rail.getBoundingClientRect();
      const room = box.height - window.innerHeight;
      const raw = room > 0 ? -box.top / room : 1;
      // Hold the assembled view briefly, and the separated view at the end.
      const p = Math.min(1, Math.max(0, (raw - 0.06) / 0.8));
      node.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (active && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      if (active) update();
    });
    io.observe(rail);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  return (
    <figure
      ref={root}
      data-live={live}
      className={["fx-ev-root", className].filter(Boolean).join(" ")}
      style={
        { "--n": n, "--ev-track": `${length * 100}vh`, "--ev-top": top, ...style } as CSSProperties
      }
    >
      <div ref={track} className={"fx-ev-track"}>
        <div className={"fx-ev-sticky"}>
          <div className={"fx-ev-stage"} role="img" aria-label={label}>
            <div className={"fx-ev-stack"}>
              {layers.map((layer, index) => (
                <div
                  key={layer.id}
                  className={"fx-ev-layer"}
                  style={
                    {
                      "--c": n > 1 ? (index / (n - 1)) * 2 - 1 : 0,
                      "--tint": layer.tint,
                    } as CSSProperties
                  }
                >
                  {planes ? <span className={"fx-ev-plane"} /> : null}
                  {layer.art}
                  <span className={"fx-ev-badge"} aria-hidden="true">
                    {index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <ol className={"fx-ev-legend"}>
            {layers.map((layer, index) => (
              <li
                key={layer.id}
                className={"fx-ev-item"}
                style={
                  {
                    "--i": index,
                    "--tint": layer.tint,
                    "--has-next": index === n - 1 ? 0 : 1,
                  } as CSSProperties
                }
              >
                <span className={"fx-ev-num"} aria-hidden="true">
                  {index + 1}
                </span>
                <span className={"fx-ev-text"}>
                  <span className={"fx-ev-label"}>{layer.label}</span>
                  <span className={"fx-ev-detail"}>{layer.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      {caption ? <figcaption className={"fx-ev-caption"}>{caption}</figcaption> : null}
    </figure>
  );
}
