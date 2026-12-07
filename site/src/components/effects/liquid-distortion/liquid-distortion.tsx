"use client";

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import { usePrefersReducedMotion } from "../_shared/hooks";

export type LiquidDistortionProps = {
  children: ReactNode;
  /** Peak displacement in pixels. Keep it small: this is a ripple, not a melt. */
  strength?: number;
  /** Size of the ripples: lower is broader and calmer. */
  frequency?: number;
  /** Also ripple when keyboard focus moves inside. */
  onFocus?: boolean;
  className?: string;
  style?: CSSProperties;
};

/**
 * A soft liquid ripple over whatever it wraps, on hover. An SVG turbulence field displaces the
 * content while the pointer is over it and eases back to still when it leaves. The filter is
 * attached only while the ripple is alive, so resting content is drawn normally.
 */
export function LiquidDistortion({
  children,
  strength = 14,
  frequency = 0.012,
  onFocus = false,
  className,
  style,
}: LiquidDistortionProps) {
  const id = `liquid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const root = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLDivElement>(null);
  const turbulence = useRef<SVGFETurbulenceElement>(null);
  const displacement = useRef<SVGFEDisplacementMapElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const node = root.current;
    const inner = target.current;
    if (!node || !inner || reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches && !onFocus) return;
    let raf = 0;
    let level = 0;
    let goal = 0;
    let phase = 0;

    const frame = () => {
      level += (goal - level) * 0.07;
      phase += 0.004;
      const fx = frequency * (1 + Math.sin(phase * 2.1) * 0.25);
      const fy = frequency * 1.6 * (1 + Math.cos(phase * 1.7) * 0.25);
      turbulence.current?.setAttribute("baseFrequency", `${fx.toFixed(5)} ${fy.toFixed(5)}`);
      displacement.current?.setAttribute("scale", (level * strength).toFixed(2));
      if (goal === 0 && level < 0.01) {
        inner.style.filter = "";
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    const set = (value: number) => {
      goal = value;
      if (value > 0) inner.style.filter = `url(#${id})`;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const enter = (event: PointerEvent) => event.pointerType === "mouse" && set(1);
    const leave = () => set(0);
    const focusIn = () => set(0.7);

    node.addEventListener("pointerenter", enter);
    node.addEventListener("pointerleave", leave);
    if (onFocus) {
      node.addEventListener("focusin", focusIn);
      node.addEventListener("focusout", leave);
    }
    return () => {
      cancelAnimationFrame(raf);
      inner.style.filter = "";
      node.removeEventListener("pointerenter", enter);
      node.removeEventListener("pointerleave", leave);
      node.removeEventListener("focusin", focusIn);
      node.removeEventListener("focusout", leave);
    };
  }, [id, strength, frequency, onFocus, reduced]);

  return (
    <div ref={root} className={className} style={{ position: "relative", ...style }}>
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }} focusable="false">
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence
            ref={turbulence}
            type="fractalNoise"
            baseFrequency={`${frequency} ${frequency * 1.6}`}
            numOctaves={2}
            seed={4}
            result="noise"
          />
          <feDisplacementMap
            ref={displacement}
            in="SourceGraphic"
            in2="noise"
            scale={0}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div ref={target} style={{ height: "100%", width: "100%" }}>
        {children}
      </div>
    </div>
  );
}
