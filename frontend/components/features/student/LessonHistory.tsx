"use client";
// Lesson timeline with a type filter (All / Theory / Practical); practical lessons show the instructor's notes.
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { BookOpen, Route } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { formatDate, formatTime } from "@/lib/utils/format";
import type { Lesson } from "@/types";

export function LessonHistory({ lessons }: { lessons: Lesson[] }) {
  const t = useTranslations("Student");
  const locale = useLocale();
  const [type, setType] = useState<"all" | Lesson["type"]>("all");
  const visible = lessons.filter((l) => type === "all" || l.type === type);

  return (
    <div>
      <div role="tablist" className="flex gap-8 border-b border-ivory-200">
        {(["all", "Practical", "Theory"] as const).map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={type === k}
            onClick={() => setType(k)}
            className={cn("relative -mb-px pb-4 text-xs font-semibold uppercase tracking-[0.22em] transition-colors", type === k ? "text-night" : "text-ink-soft hover:text-night")}
          >
            {k === "all" ? t("progress.filterAll") : t(`lessonType.${k}`)}
            <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-px origin-left bg-gold-500 transition-transform duration-500", type === k ? "scale-x-100" : "scale-x-0")} />
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="py-16 text-center font-display text-xl italic text-ink-soft">{t("progress.empty")}</p>
      ) : (
        <ol className="relative mt-10 space-y-6 before:absolute before:bottom-2 before:left-[19px] before:top-2 before:w-px before:bg-ivory-200">
          {visible.map((l) => {
            const Icon = l.type === "Practical" ? Route : BookOpen;
            return (
              <li key={l.id} className="relative flex gap-6 animate-[fade-in_400ms_ease-out]">
                <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-gold-600 ring-1 ring-gold-400/60">
                  <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden />
                </span>
                <div className="flex-1 rounded-2xl border border-ivory-200 bg-white p-5">
                  <p className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-xl text-night">{l.topic ?? t(`lessonType.${l.type}`)}</span>
                    <span className="text-xs uppercase tracking-[0.18em] text-ink-soft">
                      {formatDate(l.startsAt, locale)} · {formatTime(l.startsAt, locale)}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">
                    <span className="font-semibold text-gold-600">{t(`lessonType.${l.type}`)}</span>
                    {l.instructorName && <> · {l.instructorName}</>} · {l.durationMinutes}′
                  </p>
                  {l.instructorNotes && (
                    <blockquote className="mt-4 border-l-2 border-gold-400 pl-4 font-display text-lg italic leading-relaxed text-night/80">
                      <span className="mb-1 block font-sans text-[10px] font-semibold not-italic uppercase tracking-[0.25em] text-gold-600">{t("progress.notes")}</span>
                      {l.instructorNotes}
                    </blockquote>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
