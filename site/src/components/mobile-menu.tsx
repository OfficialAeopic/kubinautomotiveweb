"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="tag flex h-11 items-center gap-2.5 rounded-full border-2 border-white px-4 text-[0.74rem] text-white"
      >
        <span aria-hidden className="flex w-5 flex-col gap-[5px]">
          <span className={`h-0.5 bg-bollard transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-0.5 bg-bollard transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 bg-bollard transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </span>
        {open ? "Close" : "Menu"}
      </button>

      {/* No backdrop-filter anywhere above this panel: a filtered ancestor would trap the fixed panel (the v2 bug). */}
      {open && (
        <div id="mobile-menu" className="ribs fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto text-ink lg:top-[4.5rem]">
          <nav aria-label="Mobile" className="wrap flex flex-col py-4">
            {[{ href: "/", label: "Home" }, ...NAV, { href: "/contact", label: "Request service" }, { href: "/careers", label: "Careers" }].map((item, i) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b-2 border-ink py-3.5">
                <span className="tag w-7 text-sign">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[2rem] font-extrabold leading-none tracking-tight [font-stretch:78%]">{item.label}</span>
              </Link>
            ))}
            <a href={SITE.phoneHref} className="btn btn-yellow mt-6 w-full">
              Call {SITE.phone}
            </a>
            <p className="tag mt-4 text-center text-ink-2">{SITE.hoursShort}</p>
          </nav>
        </div>
      )}
    </div>
  );
}
