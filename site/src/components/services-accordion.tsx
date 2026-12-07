import Image from "next/image";
import Link from "next/link";
import { ImageAccordion } from "@/components/effects/image-accordion";
import { SERVICES } from "@/lib/services";

/** The eight services as picture panels, one open at a time (kit: image accordion). */
export function ServicesAccordion() {
  return (
    <ImageAccordion
      aria-label="Our services"
      defaultOpen={SERVICES[1].slug}
      headingLevel={3}
      numbered
      style={{ "--ia-height": "34rem", "--ia-radius": "1.25rem", "--ia-gap": "0.5rem", "--ia-open-grow": "7" } as React.CSSProperties}
      items={SERVICES.map((s) => ({
        id: s.slug,
        title: s.name,
        media: <Image src={s.image} alt="" width={900} height={600} sizes="(min-width: 800px) 40rem, 92vw" loading="lazy" className="h-full w-full object-cover" />,
        body: (
          <div className="max-w-md">
            <p className="text-[1.05rem] leading-snug">{s.lede}</p>
            <ul className="mt-3 space-y-1 text-[0.92rem] opacity-90">
              {s.items.slice(0, 3).map((it) => (
                <li key={it} className="flex gap-2">
                  <span aria-hidden>·</span>
                  {it}
                </li>
              ))}
            </ul>
            <Link href={`/services/${s.slug}`} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-bollard px-5 font-bold text-ink">
              {s.name} <span aria-hidden>→</span>
            </Link>
          </div>
        ),
      }))}
    />
  );
}
