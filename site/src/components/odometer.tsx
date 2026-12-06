"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A mechanical odometer that rolls from 1978 to the current year when it comes
 * into view. Rendered at the final value on the server, so no-JS and reduced
 * motion simply show the number.
 */
export function Odometer({ from, to }: { from: number; to: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        setValue(from);
        requestAnimationFrame(() => requestAnimationFrame(() => setValue(to)));
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [from, to]);

  const digits = String(value).split("");
  return (
    <div ref={ref} className="odo" role="img" aria-label={`${from} to ${to}`}>
      {digits.map((d, i) => (
        <span key={i} className="odo-digit">
          <span className="odo-reel" style={{ transform: `translateY(-${Number(d) * 10}%)`, "--i": digits.length - i } as React.CSSProperties}>
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n} aria-hidden>
                {n}
              </span>
            ))}
          </span>
        </span>
      ))}
    </div>
  );
}
