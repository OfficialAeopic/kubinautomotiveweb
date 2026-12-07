"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../_shared/hooks";
import { fxColor } from "../_shared/tokens";
import { bayer } from "./bayer";

export type DitherVariant = "horizon" | "orb" | "fade-up" | "fade-down" | "vignette";

export type DitherFieldProps = {
  /** The shape of the tone field that gets dithered. */
  variant?: DitherVariant;
  /**
   * Any CSS colour. The dots are drawn in this colour; everything else is transparent.
   * Defaults to the `--fx-accent` token on the element.
   */
  color?: string;
  /** Optional second colour: dots blend from `color` to `colorTo` across the field. */
  colorTo?: string;
  /** Size of one dither cell in CSS pixels. Bigger is chunkier and cheaper. */
  cell?: number;
  /** 0..1 overall density. */
  strength?: number;
  /** Slow drift, about 12 frames a second, only while on screen. Off under reduced motion. */
  animate?: boolean;
  /** Orb centre, 0..1 of the box. */
  origin?: [number, number];
};

function tone(variant: DitherVariant, u: number, v: number, t: number, o: [number, number], aspect: number) {
  switch (variant) {
    case "fade-up":
      return v;
    case "fade-down":
      return 1 - v;
    case "vignette": {
      const d = Math.hypot((u - 0.5) * 1.6, v - 0.5) * 1.5;
      return Math.min(1, d * d);
    }
    case "orb": {
      const d = Math.hypot((u - o[0]) * aspect, v - o[1]);
      const pulse = 1 + Math.sin(t * 0.6) * 0.04;
      // The glow dies out before the edge of the box, so the box itself never shows.
      const core = Math.max(0, 1 - d / (0.3 * pulse));
      const halo = Math.max(0, 1 - d / 0.5) ** 1.6 * 0.5;
      return Math.min(1, core * 1.5 + halo);
    }
    default: {
      // horizon: light gathers along a soft, slowly breathing line near the bottom.
      const wave = Math.sin(u * 5 + t * 0.35) * 0.035 + Math.sin(u * 11 - t * 0.2) * 0.015;
      const d = v - (0.74 + wave);
      return d > 0 ? Math.min(1, 0.55 + d * 2.4) : Math.max(0, 0.55 + d * 1.5);
    }
  }
}

/**
 * A procedural ordered-dither texture on a canvas. Drawn at low resolution (one canvas pixel per
 * cell) and scaled up with crisp edges, so even a full-width band is a few thousand pixels of
 * work. Purely decorative: the canvas is hidden from assistive technology.
 */
export default function DitherField({
  variant = "horizon",
  color,
  colorTo,
  cell = 4,
  strength = 1,
  animate = false,
  origin = [0.5, 0.5],
}: DitherFieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const [ox, oy] = origin;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let raf = 0;
    let last = 0;
    let visible = true;
    let w = 0;
    let h = 0;
    const dot = fxColor(canvas, "accent", color);

    const draw = (time: number) => {
      if (!w || !h) return;
      const t = time / 1000;
      const image = ctx.createImageData(w, h);
      const aspect = w / h;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const value = tone(variant, x / w, y / h, t, [ox, oy], aspect) * strength;
          if (value > bayer(x, y)) image.data[(y * w + x) * 4 + 3] = 255;
        }
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.putImageData(image, 0, 0);
      ctx.globalCompositeOperation = "source-in";
      if (colorTo) {
        const gradient = ctx.createLinearGradient(0, 0, w, h);
        gradient.addColorStop(0, dot);
        gradient.addColorStop(1, colorTo);
        ctx.fillStyle = gradient;
      } else ctx.fillStyle = dot;
      ctx.fillRect(0, 0, w, h);
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(box.width / cell));
      h = Math.max(1, Math.round(box.height / cell));
      canvas.width = w;
      canvas.height = h;
      draw(performance.now());
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const moving = animate && !reduced;
    const io = moving
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
        })
      : null;
    io?.observe(canvas);
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || time - last < 80) return;
      last = time;
      draw(time);
    };
    if (moving) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      io?.disconnect();
    };
  }, [variant, color, colorTo, cell, strength, animate, reduced, ox, oy]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        imageRendering: "pixelated",
        pointerEvents: "none",
      }}
    />
  );
}
