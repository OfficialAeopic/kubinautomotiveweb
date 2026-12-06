import Link from "next/link";
import { CATEGORY_LABELS, formatDate, type Post } from "@/lib/blog";

export function PostCard({ post, lead = false }: { post: Post; lead?: boolean }) {
  return (
    <article className={`relative border-2 border-ink bg-white/55 ${lead ? "p-6 sm:p-10" : "p-6"}`}>
      <span aria-hidden className="absolute -top-3 left-8 h-6 w-16 rotate-[-3deg] bg-canary/85 shadow-sm" />
      <p className="label flex flex-wrap gap-x-3 gap-y-1 text-[0.68rem] text-ink-soft">
        <Link href={`/blog/category/${post.category}`} className="text-stamp hover:underline">
          {CATEGORY_LABELS[post.category]}
        </Link>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>{post.readingTime} min read</span>
      </p>
      <h2 className={`mt-4 ${lead ? "text-[clamp(2.4rem,6vw,4.4rem)]" : "text-[clamp(1.8rem,4vw,2.3rem)]"}`}>
        <Link href={post.permalink} className="hover:text-pen">
          {post.title}
        </Link>
      </h2>
      <p className={`mt-4 text-ink-soft ${lead ? "text-xl" : ""}`}>{post.description}</p>
      <Link href={post.permalink} className="pen mt-5 inline-block text-[1.6rem]" aria-label={`Read: ${post.title}`}>
        Read the note →
      </Link>
    </article>
  );
}
