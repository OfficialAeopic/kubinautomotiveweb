import Link from "next/link";
import { SITE } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="bg-door">
      <div className="wrap py-24 text-center lg:py-32">
        <span className="tag tag-box text-sign bg-white">Part not found</span>
        <h1 className="mt-10 text-[clamp(3rem,10vw,7rem)]">We could not find that page.</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg">It may have moved. The shop has not: {SITE.street}, Bryan, since 1978.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn btn-ink">
            Back to the front of the shop
          </Link>
          <a href={SITE.phoneHref} className="btn btn-white text-ink">
            {SITE.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
