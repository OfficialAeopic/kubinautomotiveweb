"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import "./before-after.css";

export type BeforeAfterProps = {
  /** The earlier picture. It is revealed from the left as the divider moves right. */
  before: ReactNode;
  /** The later picture. It fills the box underneath. */
  after: ReactNode;
  /** Short visible captions, one per side. Say plainly what each picture is. */
  beforeLabel: string;
  afterLabel: string;
  /** Accessible name of the slider, for example "Compare the two photos". */
  label: string;
  /** Starting position of the divider, 0 to 100. */
  initial?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * Two pictures in one box with a divider the reader drags. The control is a real range input laid
 * over the box, so it works with a mouse, a finger, the arrow keys and a screen reader, and needs
 * no pointer maths. With scripting off the box shows both halves at the starting position.
 * Use it only for a TRUE pair: the same subject at two times.
 */
export function BeforeAfter({ before, after, beforeLabel, afterLabel, label, initial = 50, className, style }: BeforeAfterProps) {
  const [pos, setPos] = useState(Math.min(100, Math.max(0, initial)));
  const id = useId();
  return (
    <div className={`fx-ba${className ? ` ${className}` : ""}`} style={{ ...style, "--ba-pos": `${pos}%` } as CSSProperties}>
      <div className="fx-ba__layer">{after}</div>
      <div className="fx-ba__layer fx-ba__before">{before}</div>
      <span className="fx-ba__label fx-ba__label--before" aria-hidden="true">{beforeLabel}</span>
      <span className="fx-ba__label fx-ba__label--after" aria-hidden="true">{afterLabel}</span>
      <span className="fx-ba__divider" aria-hidden="true">
        <span className="fx-ba__handle">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
        </span>
      </span>
      <label htmlFor={id} className="fx-ba__sr">{label}</label>
      <input
        id={id}
        className="fx-ba__range"
        type="range"
        min={0}
        max={100}
        step={1}
        value={pos}
        aria-valuetext={`${Math.round(pos)}% ${beforeLabel}, ${100 - Math.round(pos)}% ${afterLabel}`}
        onChange={(e) => setPos(Number(e.target.value))}
      />
    </div>
  );
}
