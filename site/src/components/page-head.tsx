import Link from "next/link";

type Crumb = { name: string; path?: string };

/** Interior page header: sits on the counter, the paper page starts below it. */
export function PageHead({
  form,
  title,
  lede,
  crumbs,
  children,
}: {
  form: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-counter-2 text-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent 0 39px, #fff 39px 40px)" }}
      />
      <div className="wrap relative pb-16 pt-8 lg:pb-20 lg:pt-10">
        <nav aria-label="Breadcrumb" className="label flex flex-wrap gap-x-2 gap-y-1 text-[0.68rem] text-silver">
          <Link href="/" className="hover:text-gold-light">
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.name} className="flex gap-2">
              <span aria-hidden>/</span>
              {c.path ? (
                <Link href={c.path} className="hover:text-gold-light">
                  {c.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-paper">
                  {c.name}
                </span>
              )}
            </span>
          ))}
        </nav>
        <p className="label mt-8 text-gold">{form}</p>
        <h1 className="mt-3 max-w-5xl text-[clamp(2.9rem,8.5vw,6.5rem)]">{title}</h1>
        {lede && <p className="mt-6 max-w-2xl text-lg text-silver lg:text-xl">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
