// Turns a stored post into the localised summary the cards render.
import { formatDate } from "@/lib/utils/format";
import type { PostSummary } from "@/components/features/blog/PostCard";
import type { BlogPostContent } from "./blog";

export function toSummary(p: BlogPostContent, locale: string, readLabel: (min: number) => string): PostSummary {
  const lang = locale === "en" ? "en" : "el";
  return {
    slug: p.slug,
    title: p.title[lang],
    excerpt: p.excerpt[lang],
    category: p.category[lang],
    dateLabel: formatDate(p.date, locale),
    readLabel: readLabel(p.readingMinutes),
    image: p.image,
  };
}
