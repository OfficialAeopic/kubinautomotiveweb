import Link from "next/link";
import { CATEGORY_LABELS, formatDate, type Post } from "@/lib/blog";

export function PostCard({ post, lead = false }: { post: Post; lead?: boolean }) {
  return (
    <article className={`panel group relative transition-[transform,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-ink)] ${lead ? "p-6 sm:p-10" : "p-6 sm:p-7"}`}>
      <p className="tag flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.66rem] text-ink-2">
        <Link href={`/blog/category/${post.category}`} className="rounded-full bg-sign px-2.5 py-1 text-white hover:bg-ink">
          {CATEGORY_LABELS[post.category]}
        </Link>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>{post.readingTime} min read</span>
      </p>
      <h2 className={`mt-4 ${lead ? "text-[clamp(2.3rem,5.6vw,4.2rem)]" : "text-[clamp(1.7rem,3.6vw,2.2rem)]"}`}>
        <Link href={post.permalink} className="hover:text-sign">
          {post.title}
        </Link>
      </h2>
      <p className={`mt-4 text-ink-2 ${lead ? "text-xl" : ""}`}>{post.description}</p>
      <Link href={post.permalink} className="link mt-5 inline-block">
        Read the note<span className="sr-only">: {post.title}</span> <span aria-hidden>→</span>
      </Link>
    </article>
  );
}
