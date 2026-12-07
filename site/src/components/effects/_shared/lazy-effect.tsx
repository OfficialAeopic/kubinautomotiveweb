"use client";

import {
  Suspense,
  lazy,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useInView } from "./hooks";

type BoxProps = { className?: string; style?: CSSProperties; fallback?: ReactNode };

/**
 * Wraps a canvas effect so its code is fetched only when its box comes near the viewport.
 * The box itself is rendered on the server with its final size, so nothing shifts when the
 * effect arrives. Until then (and with scripting off) the `fallback` shows.
 */
export function lazyEffect<P extends object>(loader: () => Promise<{ default: ComponentType<P> }>) {
  const Effect = lazy(loader);
  return function LazyEffect({ className, style, fallback = null, ...props }: P & BoxProps) {
    const [ref, near] = useInView<HTMLDivElement>({ rootMargin: "300px", once: true });
    return (
      <div ref={ref} className={className} style={style}>
        {near ? (
          <Suspense fallback={fallback}>
            <Effect {...(props as P)} />
          </Suspense>
        ) : (
          fallback
        )}
      </div>
    );
  };
}
