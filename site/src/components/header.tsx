import Image from "next/image";
import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-counter/95 text-paper backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Kubin Automotive Service, home">
          <Image src="/kubin-logo.png" alt="Kubin Automotive" width={720} height={281} priority className="h-10 w-auto lg:h-12" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="display whitespace-nowrap rounded-sm px-3 py-2 text-[1.2rem] tracking-wide text-paper/90 transition-colors hover:bg-white/10 hover:text-gold-light"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a href={SITE.phoneHref} className="hidden whitespace-nowrap sm:flex sm:flex-col sm:items-end sm:leading-none">
            <span className="label text-[0.62rem] text-silver">Call the shop</span>
            <span className="display mt-1 text-[1.55rem] text-gold">{SITE.phone}</span>
          </a>
          <Link href="/contact" className="btn btn-gold hidden !min-h-11 !px-4 !text-[1.15rem] 2xl:inline-flex">
            Request service
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
