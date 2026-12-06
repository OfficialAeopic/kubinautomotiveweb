import type { Metadata } from "next";
import Image from "next/image";
import { safeNext } from "@/lib/access";

export const metadata: Metadata = { title: "Preview access", robots: { index: false, follow: false } };

export default async function AccessPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  return (
    <section className="bg-counter px-5 py-20 text-paper">
      <div className="mx-auto max-w-md">
        <Image src="/kubin-logo.png" alt="Kubin Automotive" width={720} height={281} className="mx-auto h-16 w-auto" priority />
        <div className="ticket-stack mt-10">
          <form method="post" action="/api/access" className="ticket paper on-paper p-6 sm:p-8">
            <p className="label text-stamp">Website preview</p>
            <h1 className="mt-3 text-[2.6rem] text-ink">Staff and client preview</h1>
            <p className="mt-3 text-ink-soft">This is a private preview of the new website. Enter the password to continue.</p>
            <input type="hidden" name="next" value={next} />
            <label className="mt-6 block">
              <span className="label text-[0.7rem]">Password</span>
              <input
                name="password"
                type="password"
                required
                autoFocus
                autoComplete="current-password"
                aria-describedby={sp.error ? "access-error" : undefined}
                className="mt-1.5 w-full border-0 border-b-2 border-ink bg-white/70 px-3 py-3 text-lg text-ink focus:border-pen focus:bg-white focus:outline-none"
              />
            </label>
            {sp.error && (
              <p id="access-error" role="alert" className="typed mt-3 text-sm font-bold text-[#b3261e]">
                That password did not match. Try again.
              </p>
            )}
            <button type="submit" className="btn btn-ink mt-6 w-full">
              Open the preview
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
