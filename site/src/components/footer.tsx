import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { OpenNow } from "./open-now";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-counter text-silver">
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
        <div>
          <Image src="/kubin-logo.png" alt="Kubin Automotive" width={720} height={281} className="h-14 w-auto" />
          <p className="pen mt-5 max-w-xs text-[1.6rem] !text-gold-light">{SITE.rule}</p>
          <p className="mt-4 text-sm">Family owned and operated on South College Avenue since {SITE.founded}.</p>
        </div>

        <div>
          <h2 className="label text-gold">Services</h2>
          <ul className="mt-4 space-y-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-gold-light">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="label text-gold">The shop</h2>
          <ul className="mt-4 space-y-2">
            {[
              ["/about", "Our story"],
              ["/estimates", "How estimates work"],
              ["/reviews", "Reviews"],
              ["/blog", "Shop notes"],
              ["/service-area", "Location and hours"],
              ["/service-area/bryan", "Bryan"],
              ["/service-area/college-station", "College Station"],
              ["/careers", "Careers"],
              ["/contact", "Request service"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-gold-light">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="label text-gold">Come by or call</h2>
          <address className="mt-4 space-y-3 not-italic">
            <a href={SITE.phoneHref} className="display block text-[2.4rem] text-gold hover:text-gold-light">
              {SITE.phone}
            </a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-gold-light">
              {SITE.street}
              <br />
              {SITE.city}, {SITE.state} {SITE.zip}
            </a>
            <p>
              {SITE.hoursLine}
              <br />
              {SITE.weekend}
            </p>
            <OpenNow className="text-paper" />
            <p>
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-gold-light">
                {SITE.email}
              </a>
            </p>
            <p>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">
                Facebook
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Walk-ins welcome.
          </p>
          <p>
            Website by{" "}
            <a href="https://aeopic.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">
              Aeopic
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
