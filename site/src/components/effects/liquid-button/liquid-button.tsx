"use client";

import { useRef, type ComponentPropsWithoutRef, type ElementType, type PointerEvent, type ReactNode } from "react";
import "./liquid-button.css";

type OwnProps<T extends ElementType> = {
  /** What to render: "a", "button", or a link component from the framework. Default "button". */
  as?: T;
  children: ReactNode;
  className?: string;
};
export type LiquidButtonProps<T extends ElementType = "button"> = OwnProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof OwnProps<T>>;

/**
 * A button whose hover fill pours in from the exact point the pointer entered, as a soft-edged
 * blob that wobbles while it spreads, and drains back to the point the pointer left from.
 * The label is ordinary text in a real link or button. Colours and shape come from CSS variables.
 * Keyboard focus fills from the centre. Touch fills on press. Reduced motion swaps the colour at once.
 */
export function LiquidButton<T extends ElementType = "button">({ as, children, className, ...rest }: LiquidButtonProps<T>) {
  const Tag = (as ?? "button") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const place = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--lb-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--lb-y", `${e.clientY - r.top}px`);
  };
  return (
    <Tag ref={ref} className={`fx-lb${className ? ` ${className}` : ""}`} onPointerEnter={place} onPointerLeave={place} {...rest}>
      <span className="fx-lb__pool" aria-hidden="true">
        <span className="fx-lb__blob" />
        <span className="fx-lb__blob fx-lb__blob--lag" />
      </span>
      <span className="fx-lb__label">{children}</span>
    </Tag>
  );
}
