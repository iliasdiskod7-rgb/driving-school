"use client";
// Luxe FAQ explorer:
// - left (sticky on desktop): underline search, topic index with counts, dark "still need help" card
// - right: questions grouped by topic in a hairline accordion with serif questions
// Search is case/accent-insensitive (Greek-aware) and highlights matches in gold.
import { useMemo, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Phone, Plus, Search, SearchX } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/content/site";
import { cn } from "@/lib/utils/cn";
import type { Faq } from "@/types";

/** Lower-case + strip diacritics, character by character, so indexes line up with the original text. */
function foldChars(s: string): string[] {
  return [...s].map((c) => c.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase());
}
const fold = (s: string) => foldChars(s).join("");

/** Wraps every match of `query` in a gold <mark>, keeping original accents/case. */
function highlight(text: string, query: string): ReactNode {
  const q = fold(query.trim());
  const chars = [...text];
  const folded = foldChars(text);
  if (!q || folded.some((c) => c.length !== 1)) return text;
  const hay = folded.join("");
  const out: ReactNode[] = [];
  let from = 0;
  for (let at = hay.indexOf(q); at !== -1; at = hay.indexOf(q, at + q.length)) {
    out.push(chars.slice(from, at).join(""));
    out.push(
      <mark key={at} className="rounded-sm bg-gold-200/70 px-0.5 text-night">
        {chars.slice(at, at + q.length).join("")}
      </mark>,
    );
    from = at + q.length;
  }
  out.push(chars.slice(from).join(""));
  return out;
}

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const t = useTranslations("Faq");
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null);

  const topics = useMemo(() => [...new Set(faqs.map((f) => f.category ?? ""))].filter(Boolean), [faqs]);
  const q = fold(query.trim());
  const matches = faqs.filter((f) => !q || fold(f.question).includes(q) || fold(f.answer).includes(q));
  const visible = matches.filter((f) => !topic || f.category === topic);
  const groups = topics.map((name) => ({ name, items: visible.filter((f) => f.category === name) })).filter((g) => g.items.length);

  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
      {/* sidebar */}
      <aside className="lg:col-span-4">
        <div className="space-y-12 lg:sticky lg:top-28">
          <label className="relative block">
            <span className="sr-only">{t("searchLabel")}</span>
            <Search className="pointer-events-none absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-gold-500" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full border-0 border-b border-night/20 bg-transparent py-4 pl-9 pr-2 font-display text-xl text-night placeholder:text-ink-soft/60 focus:border-gold-500 focus:outline-none focus:ring-0"
            />
          </label>

          <nav aria-label={t("topics")}>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold-600">{t("topics")}</p>
            <ul className="mt-5 border-t border-ivory-200">
              {[null, ...topics].map((name) => {
                const count = matches.filter((f) => !name || f.category === name).length;
                const active = topic === name;
                return (
                  <li key={name ?? "all"}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTopic(name)}
                      className={cn(
                        "group relative flex w-full items-baseline justify-between border-b border-ivory-200 py-4 pl-5 text-left transition-colors",
                        active ? "text-night" : "text-ink-muted hover:text-night",
                      )}
                    >
                      <span aria-hidden className={cn("absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-gold-500 transition-transform duration-300", active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
                      <span className="font-display text-lg">{name ?? t("all")}</span>
                      <span className={cn("font-display text-sm italic", active ? "text-gold-600" : "text-ink-soft")}>({String(count).padStart(2, "0")})</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative hidden overflow-hidden rounded-2xl bg-night p-8 text-white lg:block">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold-400/15 blur-3xl" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">{t("stillEyebrow")}</p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight">{t("stillTitle")}</h2>
            <p className="mt-3 text-white/60">{t("stillText")}</p>
            <ButtonLink href="/contact" variant="gold" className="mt-7 w-full">
              {t("stillButton")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </ButtonLink>
            <a href={site.phoneHref} className="mt-4 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-gold-300">
              <Phone className="h-3.5 w-3.5" aria-hidden />
              {t("callUs", { phone: site.phone })}
            </a>
          </div>
        </div>
      </aside>

      {/* questions */}
      <div className="lg:col-span-8" aria-live="polite">
        {q && <p className="mb-8 font-display text-lg italic text-ink-soft">{t("resultsCount", { count: visible.length })}</p>}

        {groups.length === 0 && (
          <div className="border-y border-ivory-200 py-20 text-center animate-[fade-in_300ms_ease-out]">
            <SearchX className="mx-auto h-10 w-10 text-gold-500" strokeWidth={1.5} aria-hidden />
            <p className="mt-6 font-display text-3xl text-night">{t("noResults")}</p>
            <p className="mt-2 text-ink-muted">{t("noResultsHint")}</p>
          </div>
        )}

        <div className="space-y-16">
          {groups.map((g) => (
            <section key={g.name}>
              <h2 className="flex items-baseline gap-3 font-display text-3xl font-medium text-night">
                {g.name}
                <span className="text-base italic text-gold-600">({String(g.items.length).padStart(2, "0")})</span>
              </h2>
              <div className="mt-6 border-t border-night/80">
                {g.items.map((f) => {
                  const isOpen = open === f.id || !!q;
                  const panelId = `faq-${f.id}`;
                  return (
                    <div key={f.id} className="border-b border-ivory-200">
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpen(open === f.id ? null : f.id)}
                          className="group flex w-full items-start justify-between gap-6 py-7 text-left"
                        >
                          <span className={cn("font-display text-xl leading-snug transition-colors sm:text-2xl", isOpen ? "text-night" : "text-night/80 group-hover:text-night")}>
                            {highlight(f.question, query)}
                          </span>
                          <span
                            className={cn(
                              "mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 transition-all duration-500",
                              isOpen ? "rotate-45 bg-night text-gold-300 ring-night" : "text-night ring-night/15 group-hover:ring-gold-400",
                            )}
                          >
                            <Plus className="h-4 w-4" aria-hidden />
                          </span>
                        </button>
                      </h3>
                      <div id={panelId} role="region" className={cn("grid transition-all duration-500 ease-out", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                        <div className="min-h-0">
                          <p className="max-w-2xl pb-8 text-lg leading-relaxed text-ink-muted">{highlight(f.answer, query)}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
