import Link from "next/link";
import { LiquidButton } from "@/components/effects/liquid-button";
import { SITE } from "@/lib/site";
import { PhoneIcon } from "./call-bar";
import { OpenNow } from "./open-now";

export function CtaBand({ title = "Ready when you are.", body, concern }: { title?: string; body?: string; concern?: string }) {
  return (
    <section className="on-dark ribs-dark border-t-2 border-ink text-white">
      <div className="wrap grid items-center gap-8 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-24">
        <div>
          <p className="tag tag-box text-bollard">Walk-ins welcome · {SITE.hoursShort}</p>
          <h2 className="mt-5 text-[clamp(2.6rem,7vw,5.25rem)]">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-silver">
            {body ?? "Call the shop, or send a service request and we will get back to you within one business day. No obligation, no upsells."}
          </p>
        </div>
        <div className="flex flex-col gap-4 lg:items-end">
          <LiquidButton
            as="a"
            href={SITE.phoneHref}
            className="min-h-[4rem] w-full gap-2.5 border-2 border-white px-8 font-display text-[1.6rem] font-extrabold tracking-tight [font-stretch:85%] sm:w-auto"
            style={{ "--lb-bg": "var(--color-bollard)", "--lb-ink": "var(--color-ink)", "--lb-fill": "#fff", "--lb-on-fill": "var(--color-ink)" } as React.CSSProperties}
          >
            <PhoneIcon /> {SITE.phone}
          </LiquidButton>
          <Link href={concern ? `/contact?service=${concern}` : "/contact"} className="btn btn-ghost w-full sm:w-auto">
            Request service
          </Link>
          <OpenNow className="text-white" />
        </div>
      </div>
    </section>
  );
}
