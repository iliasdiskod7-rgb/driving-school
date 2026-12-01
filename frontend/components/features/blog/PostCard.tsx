// Article card (luxe): photo with slow zoom, gold small-caps meta, serif title, excerpt.
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SiteImage } from "@/components/ui/SiteImage";
import { cn } from "@/lib/utils/cn";
import type { SiteImageKey } from "@/lib/content/images";

export interface PostSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  dateLabel: string;
  readLabel: string;
  image: SiteImageKey;
}

export function PostCard({ post, readMore, featured = false }: { post: PostSummary; readMore: string; featured?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className={cn("group grid h-full", featured ? "items-center gap-10 lg:grid-cols-12 lg:gap-16" : "content-start")}>
      <div className={cn("relative overflow-hidden rounded-2xl bg-night", featured ? "aspect-[16/10] lg:col-span-7" : "aspect-[4/3]")}>
        <SiteImage
          name={post.image}
          sizes={featured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          priority={featured}
          className="transition-transform duration-[1.6s] ease-out group-hover:scale-105"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/40 to-transparent" />
        <div aria-hidden className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-gold-300/60" />
      </div>
      <div className={featured ? "lg:col-span-5" : "pt-7"}>
        <p className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em]">
          <span className="text-gold-600">{post.category}</span>
          <span className="h-1 w-1 rotate-45 bg-gold-400" aria-hidden />
          <span className="text-ink-soft">{post.dateLabel}</span>
        </p>
        <h3 className={cn("mt-4 font-display font-medium leading-tight text-night transition-colors group-hover:text-gold-600", featured ? "text-4xl sm:text-5xl" : "text-2xl")}>
          {post.title}
        </h3>
        <p className={cn("mt-4 leading-relaxed text-ink-muted", featured ? "text-lg" : "line-clamp-2")}>{post.excerpt}</p>
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 border-b border-night/20 pb-1 text-xs font-semibold uppercase tracking-[0.22em] text-night transition-colors group-hover:border-gold-500 group-hover:text-gold-600">
            {readMore}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </span>
          <span className="font-display text-sm italic text-ink-soft">{post.readLabel}</span>
        </div>
      </div>
    </Link>
  );
}
