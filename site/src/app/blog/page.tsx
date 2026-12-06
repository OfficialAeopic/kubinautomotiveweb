import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { PostCard } from "@/components/post-card";
import { CATEGORY_LABELS, getAllPosts, getCategories, getPostsByCategory } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Shop Notes: Plain-Talk Car Care for Bryan and College Station",
  description:
    "Plain-talk car care from Kubin Automotive Service in Bryan, TX: warning signs, seasonal checks and maintenance, written the way we would explain it at the counter.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/rss.xml" } },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  const [lead, ...rest] = posts;
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Shop Notes", path: "/blog" }])} />
      <PageHead
        form="Shop notes · Pinned by the register"
        title="Plain talk about your car"
        lede="What to notice, what it could mean and what to tell a shop. Written the way we would explain it at the counter."
        crumbs={[{ name: "Shop Notes" }]}
      />
      <section className="paper on-paper perf-top">
        <div className="wrap py-16 lg:py-24">
          <nav aria-label="Categories" className="flex flex-wrap gap-2">
            <span className="chip !cursor-default" aria-current="page" aria-pressed="true">
              <span className="box" aria-hidden />
              All notes ({posts.length})
            </span>
            {getCategories().map((c) => {
              const n = getPostsByCategory(c).length;
              return (
                <Link key={c} href={`/blog/category/${c}`} className="chip">
                  <span className="box" aria-hidden />
                  {CATEGORY_LABELS[c]} ({n})
                </Link>
              );
            })}
          </nav>

          {lead ? (
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
              <PostCard post={lead} lead />
              <div className="space-y-10">
                {rest.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
                <div className="border-2 border-dashed border-rule p-6">
                  <p className="label text-stamp">Subscribe</p>
                  <p className="mt-2">
                    New notes are added to the{" "}
                    <a href="/rss.xml" className="link-pen">
                      RSS feed
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="mt-12 text-lg">No notes yet. Call the shop with your question.</p>
          )}
        </div>
      </section>
      <CtaBand title="Rather just ask?" body="Call us and tell us what you are seeing. We will explain it in plain words." />
    </>
  );
}
