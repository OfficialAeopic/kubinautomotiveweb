import Link from "next/link";

type Crumb = { name: string; path?: string };

/**
 * Interior page header: a white roll-up door with the page name lettered on it.
 * `form` is the small label above the title (kept as a prop name from v2 so the pages did not all have to change).
 */
export function PageHead({ form, title, lede, crumbs, children }: { form: string; title: React.ReactNode; lede?: React.ReactNode; crumbs: Crumb[]; children?: React.ReactNode }) {
  return (
    <section className="ribs relative overflow-hidden border-b-2 border-ink">
      <div aria-hidden className="pointer-events-none absolute -right-6 bottom-0 hidden items-end gap-10 pr-[6vw] lg:flex">
        <span className="bollard !h-24 !w-9 !rounded-t-2xl !border-2" />
        <span className="bollard !h-24 !w-9 !rounded-t-2xl !border-2" />
      </div>
      <div className="wrap relative pb-14 pt-7 lg:pb-20 lg:pt-9">
        <nav aria-label="Breadcrumb" className="tag flex flex-wrap gap-x-2 gap-y-1 text-[0.66rem] text-ink-2">
          <Link href="/" className="hover:text-sign">
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.name} className="flex gap-2">
              <span aria-hidden>/</span>
              {c.path ? (
                <Link href={c.path} className="hover:text-sign">
                  {c.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-ink">
                  {c.name}
                </span>
              )}
            </span>
          ))}
        </nav>
        <p className="tag tag-box mt-8 bg-white text-sign">{form}</p>
        <h1 className="rise mt-4 max-w-5xl text-[clamp(2.7rem,8vw,6.25rem)]">{title}</h1>
        {lede && <p className="rise mt-6 max-w-2xl text-lg text-ink-2 lg:text-xl" style={{ "--i": 1 } as React.CSSProperties}>{lede}</p>}
        {children}
      </div>
    </section>
  );
}
