"use client";
// Blog list: category filter (gold underline), the first matching post featured large, the rest in a grid.
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils/cn";
import { PostCard, type PostSummary } from "./PostCard";

export function BlogExplorer({ posts }: { posts: PostSummary[] }) {
  const t = useTranslations("Blog");
  const categories = [...new Set(posts.map((p) => p.category))];
  const [category, setCategory] = useState<string | null>(null);
  const visible = posts.filter((p) => !category || p.category === category);
  const [featured, ...rest] = visible;

  return (
    <>
      <div role="tablist" aria-label={t("filterLabel")} className="flex flex-wrap gap-x-10 gap-y-3 border-b border-ivory-200">
        {[null, ...categories].map((c) => {
          const active = category === c;
          return (
            <button
              key={c ?? "all"}
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(c)}
              className={cn("relative -mb-px pb-4 text-sm font-semibold uppercase tracking-[0.22em] transition-colors", active ? "text-night" : "text-ink-soft hover:text-night")}
            >
              {c ?? t("all")}
              <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-px origin-left bg-gold-500 transition-transform duration-500", active ? "scale-x-100" : "scale-x-0")} />
            </button>
          );
        })}
      </div>

      <div key={category ?? "all"}>
        {featured && (
          <Reveal className="mt-16">
            <PostCard post={featured} readMore={t("readMore")} featured />
          </Reveal>
        )}
        {rest.length > 0 && (
          <div className="mt-24 grid gap-x-8 gap-y-16 border-t border-ivory-200 pt-16 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 120}>
                <PostCard post={p} readMore={t("readMore")} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
