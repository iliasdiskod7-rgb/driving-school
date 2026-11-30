"use client";
// FAQ explorer: live search (accent/case-insensitive, Greek-aware), category chips, animated accordion.
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Plus, Search, SearchX } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { Faq } from "@/types";

/** Lower-case and strip diacritics so "μαθημα" matches "Μάθημα". */
const normalize = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const t = useTranslations("Faq");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null);

  const categories = useMemo(() => [...new Set(faqs.map((f) => f.category).filter(Boolean))] as string[], [faqs]);
  const q = normalize(query.trim());
  const visible = faqs.filter(
    (f) => (!category || f.category === category) && (!q || normalize(f.question).includes(q) || normalize(f.answer).includes(q)),
  );

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchLabel")}
          className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-14 pr-5 text-lg shadow-sm transition-all focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {[null, ...categories].map((c) => (
          <button
            key={c ?? "all"}
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200",
              category === c ? "bg-brand-700 text-white shadow-md shadow-brand-700/25" : "bg-slate-100 text-ink-muted hover:bg-slate-200 hover:text-ink",
            )}
          >
            {c ?? t("all")}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-3" aria-live="polite">
        {visible.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 p-12 text-center animate-[fade-in_300ms_ease-out]">
            <SearchX className="mx-auto h-10 w-10 text-ink-soft" aria-hidden />
            <p className="mt-4 font-semibold text-ink">{t("noResults")}</p>
            <p className="mt-1 text-sm text-ink-muted">{t("noResultsHint")}</p>
          </div>
        )}

        {visible.map((f) => {
          const isOpen = open === f.id;
          const panelId = `faq-${f.id}`;
          return (
            <div
              key={f.id}
              className={cn(
                "overflow-hidden rounded-2xl border bg-white transition-all duration-300",
                isOpen ? "border-brand-200 shadow-lg shadow-brand-900/5" : "border-slate-200 hover:border-slate-300",
              )}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : f.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className={cn("font-semibold transition-colors", isOpen ? "text-brand-700" : "text-ink")}>{f.question}</span>
                  <span
                    className={cn(
                      "grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300",
                      isOpen ? "rotate-45 bg-brand-700 text-white" : "bg-slate-100 text-ink-muted",
                    )}
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                className={cn("grid transition-all duration-300 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}
              >
                <div className="min-h-0">
                  <p className="px-6 pb-6 leading-relaxed text-ink-muted">{f.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
