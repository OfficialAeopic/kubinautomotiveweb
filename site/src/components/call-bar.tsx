import Link from "next/link";
import { SITE } from "@/lib/site";
import { CallBarShell } from "./call-bar-shell";

/** Phone-first: a fixed call bar on small screens. Solid, no blur (a blurred bar would trap fixed children). */
export function CallBar() {
  return (
    <CallBarShell className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1.35fr_1fr] gap-2 border-t-2 border-ink bg-door p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
      <a href={SITE.phoneHref} className="btn btn-yellow !min-h-12 !px-2 !text-[1.02rem] !shadow-none">
        <PhoneIcon /> {SITE.phone}
      </a>
      <Link href="/contact" className="btn btn-white !min-h-12 !px-2 !text-[0.98rem] !shadow-none">
        Request service
      </Link>
    </CallBarShell>
  );
}

export function PhoneIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}
