"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import "./image-accordion.css";

export type ImageAccordionItem = {
  id: string;
  title: string;
  /** Picture, video or canvas that fills the panel. Decorative: give it an empty alt. */
  media?: ReactNode;
  /** What shows when the panel is open: text, links, a button. */
  body: ReactNode;
};

export type ImageAccordionProps = {
  items: ImageAccordionItem[];
  /** Which panel starts open. */
  defaultOpen?: string;
  /** On a mouse, moving over a closed panel opens it (side-by-side layout only). */
  openOnHover?: boolean;
  /** Heading level for panel titles, so the outline of the page stays right. */
  headingLevel?: 2 | 3 | 4;
  /** Show a two-digit index on each panel. */
  numbered?: boolean;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
};

/**
 * Panels with a picture behind each. One is open at a time. In a wide container they sit side
 * by side and the open one takes the room; in a narrow one they stack and open downward. Built
 * on the accordion pattern: every title is a real button with aria-expanded.
 */
export function ImageAccordion({
  items,
  defaultOpen,
  openOnHover = true,
  headingLevel = 3,
  numbered = true,
  className,
  style,
  ...rest
}: ImageAccordionProps) {
  const uid = useId();
  const [open, setOpen] = useState(defaultOpen ?? items[0]?.id);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const hoverTimer = useRef(0);
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = items.length - 1;
    const to =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : -1;
    if (to < 0) return;
    event.preventDefault();
    buttons.current[to]?.focus();
  };

  return (
    <div className={className} style={{ containerType: "inline-size", ...style }}>
      <ul className={"fx-ia-root"} aria-label={rest["aria-label"]}>
        {items.map((item, index) => {
          const isOpen = item.id === open;
          const buttonId = `${uid}-b-${item.id}`;
          const regionId = `${uid}-r-${item.id}`;
          return (
            <li
              key={item.id}
              className={"fx-ia-panel"}
              data-open={isOpen}
              onPointerEnter={(event) => {
                if (!openOnHover || event.pointerType !== "mouse") return;
                // Only in the side-by-side layout, and only after a short pause (hover intent).
                const row = getComputedStyle(event.currentTarget.parentElement!).flexDirection === "row";
                if (!row) return;
                window.clearTimeout(hoverTimer.current);
                hoverTimer.current = window.setTimeout(() => setOpen(item.id), 110);
              }}
              onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
            >
              {item.media ? (
                <div className={"fx-ia-media"} aria-hidden="true">
                  {item.media}
                </div>
              ) : null}
              <Heading style={{ margin: 0, font: "inherit", letterSpacing: "inherit" }}>
                <button
                  ref={(node) => {
                    buttons.current[index] = node;
                  }}
                  type="button"
                  id={buttonId}
                  className={"fx-ia-trigger"}
                  aria-expanded={isOpen}
                  aria-controls={regionId}
                  onClick={() => setOpen(item.id)}
                  onKeyDown={(event) => onKey(event, index)}
                >
                  {numbered ? (
                    <span className={"fx-ia-index"} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  ) : null}
                  <span className={"fx-ia-title"}>{item.title}</span>
                  <span className={"fx-ia-sign"} aria-hidden="true" />
                </button>
              </Heading>
              <div id={regionId} role="region" aria-labelledby={buttonId} className={"fx-ia-region"}>
                <div className={"fx-ia-clip"}>
                  <div className={"fx-ia-body"}>{item.body}</div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
