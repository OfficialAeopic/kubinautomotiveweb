"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

/**
 * The fixed call bar steps aside while a page's own primary actions (marked `data-primary-actions`)
 * are on screen: two copies of the same buttons would overlap on short phones. It comes back as soon
 * as they scroll away. While aside it is inert, so keyboard and screen-reader users meet one set.
 */
export function CallBarShell({ children, className }: { children: ReactNode; className: string }) {
  const pathname = usePathname();
  const [aside, setAside] = useState(false);
  useEffect(() => {
    const target = document.querySelector("[data-primary-actions]");
    if (!target || typeof IntersectionObserver === "undefined") {
      setAside(false);
      return;
    }
    const io = new IntersectionObserver(([e]) => setAside(e.isIntersecting), { threshold: 0.15 });
    io.observe(target);
    return () => io.disconnect();
  }, [pathname]);
  return (
    <div className={`${className} transition-transform duration-200 motion-reduce:transition-none ${aside ? "translate-y-full" : ""}`} inert={aside} aria-hidden={aside || undefined}>
      {children}
    </div>
  );
}
