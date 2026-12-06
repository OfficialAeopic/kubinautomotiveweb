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
        className="display flex h-11 items-center gap-2 rounded-sm border border-white/25 px-3 text-[1.15rem] tracking-wide text-paper"
      >
        <span aria-hidden className="flex w-5 flex-col gap-[5px]">
          <span className={`h-0.5 bg-gold transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`h-0.5 bg-gold transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 bg-gold transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </span>
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto bg-counter lg:top-[4.5rem]">
          <nav aria-label="Mobile" className="wrap flex flex-col py-4">
            {[{ href: "/", label: "Home" }, ...NAV, { href: "/contact", label: "Request service" }, { href: "/careers", label: "Careers" }].map(
              (item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-white/10 py-3.5 text-paper"
                >
                  <span className="label w-6 text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-[2rem]">{item.label}</span>
                </Link>
              ),
            )}
            <a href={SITE.phoneHref} className="btn btn-gold mt-6 w-full">
              Call {SITE.phone}
            </a>
            <p className="label mt-4 text-center text-silver">{SITE.hoursShort}</p>
          </nav>
        </div>
      )}
    </div>
  );
}
