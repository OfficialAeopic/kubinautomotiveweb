"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { usePrefersReducedMotion } from "../_shared/hooks";
import { fxColor } from "../_shared/tokens";
import { bayer } from "./bayer";
import "./dither-reveal.css";

export type DitherRevealProps = {
  /** Must contain one same-origin `<img>` (a framework image component is fine). */
  children: ReactNode;
  /** The two tones of the dithered state: [dark, light]. Defaults to the `--fx-surface` and `--fx-accent` tokens. */
  tones?: [string, string];
  /** Size of one dither cell in CSS pixels. */
  cell?: number;
  /** Length of the resolve, in milliseconds. */
  duration?: number;
  className?: string;
  style?: CSSProperties;
};

function rgb(color: string): [number, number, number] {
  const probe = document.createElement("canvas").getContext("2d");
  if (!probe) return [0, 0, 0];
  probe.fillStyle = color;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
}

/**
 * The "dither transition": the picture first appears as a two-tone ordered dither of itself,
 * then resolves cell by cell into the real image. Runs once, the first time the picture is on
 * screen. The image element stays the real, accessible one; the canvas only sits over it.
 */
export function DitherReveal({
  children,
  tones,
  cell = 5,
  duration = 1100,
  className,
  style,
}: DitherRevealProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const [state, setState] = useState<"waiting" | "running" | "done">("waiting");
  const dark = tones?.[0];
  const light = tones?.[1];
  // Under reduced motion there is no transition at all: the picture is simply shown.
  const shown = reduced ? "done" : state;

  useEffect(() => {
    const node = root.current;
    if (!node || reduced || state !== "waiting") return;
    const img = node.querySelector("img");
    const canvas = canvasRef.current;
    if (!img || !canvas) {
      setState("done");
      return;
    }
    let raf = 0;
    let cancelled = false;

    const run = () => {
      if (cancelled) return;
      const box = node.getBoundingClientRect();
      const w = Math.max(1, Math.round(box.width / cell));
      const h = Math.max(1, Math.round(box.height / cell));
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx || !img.naturalWidth) return setState("done");
      canvas.width = w;
      canvas.height = h;
      // Draw the picture as the browser would with object-fit: cover.
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      let source: ImageData;
      try {
        ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
        source = ctx.getImageData(0, 0, w, h);
      } catch {
        return setState("done"); // cross-origin image: skip the effect, show the picture
      }
      const a = rgb(fxColor(node, "surface", dark));
      const b = rgb(fxColor(node, "accent", light));
      const lum = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) {
        const d = source.data;
        lum[i] = (d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114) / 255;
      }
      const frame = ctx.createImageData(w, h);
      const paint = (progress: number) => {
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const i = y * w + x;
            const threshold = bayer(x, y);
            // Cells clear in threshold order, with a soft sweep from the top-left.
            const gate = threshold * 0.7 + ((x / w + y / h) / 2) * 0.3;
            const tone = lum[i] > threshold ? b : a;
            frame.data[i * 4] = tone[0];
            frame.data[i * 4 + 1] = tone[1];
            frame.data[i * 4 + 2] = tone[2];
            frame.data[i * 4 + 3] = gate < progress ? 0 : 255;
          }
        }
        ctx.putImageData(frame, 0, 0);
      };
      paint(0);
      setState("running");
      const hold = 260;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - start - hold) / duration));
        paint(p * p * (3 - 2 * p));
        if (p < 1 && !cancelled) raf = requestAnimationFrame(tick);
        else setState("done");
      };
      raf = requestAnimationFrame(tick);
    };

    const begin = () => {
      if (img.complete && img.naturalWidth) run();
      else img.addEventListener("load", run, { once: true });
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        begin();
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      img.removeEventListener("load", run);
    };
    // The effect runs once per mount; `state` only guards re-entry.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, cell, duration, dark, light]);

  return (
    <div
      ref={root}
      data-state={shown}
      className={["fx-dr-root", className].filter(Boolean).join(" ")}
      style={style}
    >
      {children}
      {shown !== "done" ? (
        <canvas ref={canvasRef} aria-hidden="true" className={"fx-dr-canvas"} />
      ) : null}
    </div>
  );
}
