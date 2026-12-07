import Image from "next/image";
import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";

/** The logo is gold and only works on dark, so the header is the one dark strip above the white doors. */
export function Header() {
  return (
    <header className="on-dark sticky top-0 z-50 border-b-2 border-ink bg-night text-white">
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Kubin Automotive Service, home">
          <Image src="/kubin-logo.png" alt="Kubin Automotive" width={720} height={281} priority sizes="(min-width: 1024px) 124px, 103px" className="h-10 w-auto lg:h-12" />
        </Link>

        <nav aria-label="Main" className="hidden items-center xl:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="tag whitespace-nowrap rounded-full px-3.5 py-2.5 text-[0.74rem] text-white/85 transition-colors hover:bg-white hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a href={SITE.phoneHref} className="hidden whitespace-nowrap sm:flex sm:flex-col sm:items-end sm:leading-none">
            <span className="tag text-[0.6rem] text-silver">Call the shop</span>
            <span className="mt-1 font-display text-[1.35rem] font-extrabold tracking-tight text-gold">{SITE.phone}</span>
          </a>
          <Link href="/contact" className="btn btn-yellow hidden !min-h-11 !px-5 !text-[0.98rem] 2xl:inline-flex">
            Request service
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
