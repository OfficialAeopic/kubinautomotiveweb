import { defineConfig, defineCollection, s } from "velite";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

/** Keep in sync with src/lib/blog.ts CATEGORY_LABELS and geo-content/config.json. */
const CATEGORIES = ["seasonal", "warning-signs", "maintenance", "local", "shop-news"] as const;

const faqItem = s.object({ question: s.string(), answer: s.string() });

const blog = defineCollection({
  name: "Post",
  pattern: "blog/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(100),
      description: s.string().max(200),
      date: s.isodate(),
      category: s.enum(CATEGORIES),
      author: s.string().default("Kubin Automotive Service"),
      tags: s.array(s.string()).default([]),
      featured: s.boolean().default(false),
      image: s.string().default(""),
      draft: s.boolean().default(false),
      // FAQ renders visibly AND emits FAQPage JSON-LD. Never repeat it in the body.
      faq: s.array(faqItem).default([]),
      slug: s.path(),
      metadata: s.metadata(),
      body: s.mdx(),
    })
    .transform((data) => {
      const slug = data.slug.replace(/^blog\//, "");
      return {
        ...data,
        slug,
        readingTime: Math.max(1, Math.ceil(data.metadata?.readingTime ?? 1)),
        wordCount: data.metadata?.wordCount ?? 0,
        permalink: `/blog/${slug}`,
      };
    }),
});

export default defineConfig({
  root: "src/content",
  output: { data: ".velite", clean: true },
  collections: { blog },
  mdx: { rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: "wrap" }]] },
});
