import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { JsonLd, breadcrumbs } from "@/components/json-ld";
import { MdxContent } from "@/components/mdx/mdx-content";
import { PostCard } from "@/components/post-card";
import { CATEGORY_LABELS, formatDate, getAllPosts, getPost } from "@/lib/blog";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.permalink },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, url: post.permalink },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          wordCount: post.wordCount,
          mainEntityOfPage: `${SITE.url}${post.permalink}`,
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
          publisher: { "@id": `${SITE.url}/#shop` },
        }}
      />
      {post.faq.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
          }}
        />
      )}
      <JsonLd data={breadcrumbs([{ name: "Shop Notes", path: "/blog" }, { name: post.title, path: post.permalink }])} />

      <section className="bg-night text-white">
        <div className="wrap pb-16 pt-8 lg:pb-20 lg:pt-10">
          <nav aria-label="Breadcrumb" className="tag flex flex-wrap gap-2 text-[0.68rem] text-silver">
            <Link href="/" className="hover:text-gold-light">Home</Link>
            <span aria-hidden>/</span>
            <Link href="/blog" className="hover:text-gold-light">Shop Notes</Link>
            <span aria-hidden>/</span>
            <Link href={`/blog/category/${post.category}`} className="hover:text-gold-light">{CATEGORY_LABELS[post.category]}</Link>
          </nav>
          <h1 className="mt-8 max-w-5xl text-[clamp(2.7rem,7.5vw,5.6rem)]">{post.title}</h1>
          <p className="tag mt-6 flex flex-wrap gap-x-4 gap-y-1 text-silver">
            <span className="text-gold">{post.author}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.readingTime} min read</span>
          </p>
        </div>
      </section>

      <article className="bg-door">
        <div className="wrap grid gap-12 py-14 lg:grid-cols-[minmax(0,44rem)_1fr] lg:gap-16 lg:py-20">
          <div>
            <div className="prose">
              <MdxContent code={post.body} />
            </div>

            {post.faq.length > 0 && (
              <section className="mt-16 border-t-2 border-ink pt-10" aria-labelledby="faq">
                <h2 id="faq" className="text-[clamp(2.2rem,5vw,3.4rem)]">Common questions</h2>
                <dl className="mt-6">
                  {post.faq.map((f) => (
                    <div key={f.question} className="border-b border-ink/25 py-5">
                      <dt className="text-xl font-semibold">{f.question}</dt>
                      <dd className="mt-2 text-lg text-ink-2">{f.answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            <p className="mt-10 text-sm text-ink-2">
              General guidance, not a diagnosis of your vehicle. If something seems wrong, have it looked at.
            </p>
          </div>

          <aside className="self-start lg:sticky lg:top-28">
            <div className="">
              <div className="panel bg-door p-6">
                <p className="tag">What drivers notice</p>
                <p className="font-display font-extrabold tracking-tight [font-stretch:82%] mt-2 text-[1.8rem] leading-tight">&ldquo;Mine is doing that.&rdquo;</p>
                <p className="mt-3">Call and tell us what you are seeing. We will explain it in plain words.</p>
                <a href={SITE.phoneHref} className="btn btn-ink mt-5 w-full !text-[1.35rem]">
                  {SITE.phone}
                </a>
                <Link href="/contact" className="btn btn-white mt-3 w-full !text-[1.2rem] text-ink">
                  Request service
                </Link>
                <p className="mt-4 text-xs text-ink-2">{SITE.hoursShort}. Walk-ins welcome.</p>
              </div>
            </div>
          </aside>
        </div>

        {more.length > 0 && (
          <div className="wrap border-t-2 border-dashed border-ink/25 py-14">
            <h2 className="text-[clamp(2rem,5vw,3rem)]">More shop notes</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {more.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        )}
      </article>
      <CtaBand />
    </>
  );
}
