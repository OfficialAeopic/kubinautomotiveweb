import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { PostCard } from "@/components/post-card";
import { CATEGORY_BLURBS, CATEGORY_LABELS, getCategories, getPostsByCategory } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategories().map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  if (!CATEGORY_LABELS[category]) return {};
  const empty = getPostsByCategory(category).length === 0;
  return {
    title: `${CATEGORY_LABELS[category]}: Shop Notes`,
    description: `${CATEGORY_BLURBS[category]} Shop notes from Kubin Automotive Service in Bryan, TX.`,
    alternates: { canonical: `/blog/category/${category}` },
    // An empty category is a thin page: keep it out of the index even in production.
    ...(empty ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!CATEGORY_LABELS[category]) notFound();
  const posts = getPostsByCategory(category);

  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Shop Notes", path: "/blog" }, { name: CATEGORY_LABELS[category], path: `/blog/category/${category}` }])} />
      <PageHead
        form="Shop notes · Category"
        title={CATEGORY_LABELS[category]}
        lede={CATEGORY_BLURBS[category]}
        crumbs={[{ name: "Shop Notes", path: "/blog" }, { name: CATEGORY_LABELS[category] }]}
      />
      <section className="bg-door">
        <div className="wrap py-16 lg:py-24">
          <nav aria-label="Categories" className="flex flex-wrap gap-2">
            <Link href="/blog" className="chip">
              <span className="box" aria-hidden />
              All notes
            </Link>
            {getCategories().map((c) => (
              <Link key={c} href={`/blog/category/${c}`} className="chip" aria-pressed={c === category} aria-current={c === category ? "page" : undefined}>
                <span className="box" aria-hidden />
                {CATEGORY_LABELS[c]} ({getPostsByCategory(c).length})
              </Link>
            ))}
          </nav>
          {posts.length ? (
            <div className="mt-12 grid gap-10 md:grid-cols-2">
              {posts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          ) : (
            <div className="mt-12 max-w-2xl border-2 border-dashed border-ink/25 p-8">
              <p className="font-display font-extrabold tracking-tight [font-stretch:82%] text-[2rem] leading-tight">Nothing here yet.</p>
              <p className="mt-3 text-lg">
                We add notes as the seasons change.{" "}
                <Link href="/blog" className="link">
                  See all shop notes
                </Link>
                , or call us with your question.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
