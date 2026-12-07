"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { usePrefersReducedMotion } from "../_shared/hooks";
import "./parallax-scene.css";

export type ParallaxLayer = {
  id: string;
  /** Depth from -1 (far) to 1 (near). Far layers move least; near layers move most. */
  depth: number;
  node: ReactNode;
  className?: string;
};

export type ParallaxSceneProps = {
  /** Decorative layers, back to front. */
  layers: ParallaxLayer[];
  /** The real content. It sits above the layers and does not move. */
  children: ReactNode;
  /** Follow the pointer (mouse only). */
  pointer?: boolean;
  /** Drift layers apart as the scene scrolls out of view. */
  scroll?: boolean;
  as?: "section" | "div" | "header";
  className?: string;
  contentClassName?: string;
  style?: CSSProperties;
  "aria-labelledby"?: string;
};

/**
 * A layered scene with depth. Layers shift by their depth as the pointer moves and as the scene
 * scrolls, and the whole scene leans a degree or two toward the pointer. The loop writes three
 * CSS variables; all movement is CSS transforms. The content itself never moves.
 */
export function ParallaxScene({
  layers,
  children,
  pointer = true,
  scroll = true,
  as: Tag = "section",
  className,
  contentClassName,
  style,
  ...rest
}: ParallaxSceneProps) {
  const root = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const node = root.current;
    if (!node || reduced) return;
    const fine = pointer && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let raf = 0;
    let visible = false;
    const goal = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };

    const frame = () => {
      raf = 0;
      now.x += (goal.x - now.x) * 0.08;
      now.y += (goal.y - now.y) * 0.08;
      node.style.setProperty("--mx", now.x.toFixed(4));
      node.style.setProperty("--my", now.y.toFixed(4));
      if (scroll) {
        const box = node.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height)));
        node.style.setProperty("--sy", progress.toFixed(4));
      }
      if (visible && (Math.abs(goal.x - now.x) > 0.001 || Math.abs(goal.y - now.y) > 0.001)) request();
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = node.getBoundingClientRect();
      goal.x = ((event.clientX - box.left) / box.width) * 2 - 1;
      goal.y = ((event.clientY - box.top) / box.height) * 2 - 1;
      request();
    };
    const onLeave = () => {
      goal.x = 0;
      goal.y = 0;
      request();
    };
    const onScroll = () => {
      if (visible) request();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) request();
    });
    io.observe(node);
    if (fine) {
      node.addEventListener("pointermove", onMove);
      node.addEventListener("pointerleave", onLeave);
    }
    if (scroll) window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pointer, scroll, reduced]);

  return (
    <Tag
      ref={root as never}
      className={["fx-ps-root", className].filter(Boolean).join(" ")}
      style={style}
      aria-labelledby={rest["aria-labelledby"]}
    >
      <div className={"fx-ps-scene"} aria-hidden="true">
        {layers.map((layer) => (
          <div
            key={layer.id}
            className={["fx-ps-layer", layer.className].filter(Boolean).join(" ")}
            style={{ "--z": layer.depth } as CSSProperties}
          >
            {layer.node}
          </div>
        ))}
      </div>
      <div className={["fx-ps-content", contentClassName].filter(Boolean).join(" ")}>{children}</div>
    </Tag>
  );
}
