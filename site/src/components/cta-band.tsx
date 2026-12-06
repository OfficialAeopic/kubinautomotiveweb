import Link from "next/link";
import { SITE } from "@/lib/site";
import { PhoneIcon } from "./call-bar";
import { OpenNow } from "./open-now";

export function CtaBand({ title = "Ready when you are.", body, concern }: { title?: string; body?: string; concern?: string }) {
  return (
    <section className="bg-counter text-paper">
      <div className="wrap grid items-center gap-8 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-20">
        <div>
          <p className="label text-gold">Walk-ins welcome · {SITE.hoursShort}</p>
          <h2 className="mt-4 text-[clamp(2.6rem,7vw,5rem)]">{title}</h2>
          <p className="mt-4 max-w-xl text-lg text-silver">
            {body ?? "Call the shop, or send a service request and we will get back to you within one business day. No obligation, no upsells."}
          </p>
        </div>
        <div className="flex flex-col gap-4 lg:items-end">
          <a href={SITE.phoneHref} className="btn btn-gold w-full !min-h-[3.75rem] !text-[1.7rem] sm:w-auto">
            <PhoneIcon /> {SITE.phone}
          </a>
          <Link href={concern ? `/contact?service=${concern}` : "/contact"} className="btn btn-line w-full text-paper sm:w-auto">
            Request service
          </Link>
          <OpenNow className="text-paper" />
        </div>
      </div>
    </section>
  );
}
