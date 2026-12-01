"use client";
// One large serif quote at a time; auto-advances every 7 s (pauses on hover/focus), with prev/next and progress dots.
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils/cn";
import { LuxeHeading } from "@/components/ui/LuxeHeading";

interface Testimonial {
  name: string;
  category: string;
  text: string;
}

const INTERVAL = 7000;

export function TestimonialsSection() {
  const t = useTranslations("Home.testimonials");
  const items = t.raw("items") as Testimonial[];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % items.length), INTERVAL);
    return () => clearTimeout(id);
  }, [index, paused, items.length]);

  const go = (i: number) => setIndex((i + items.length) % items.length);
  const item = items[index];

  return (
    <section
      className="bg-white py-28 sm:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Container className="max-w-5xl">
        <LuxeHeading eyebrow={t("eyebrow")} title={t("title")} />

        <figure className="mt-16 text-center" aria-live="polite">
          <div className="flex justify-center gap-1.5 text-gold-400" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <div key={index} className="animate-[fade-in_700ms_ease-out]">
            <blockquote className="mx-auto mt-10 max-w-4xl font-display text-2xl font-normal italic leading-[1.45] text-night sm:text-4xl">
              “{item.text}”
            </blockquote>
            <figcaption className="mt-10">
              <span className="block font-display text-xl text-night">{item.name}</span>
              <span className="mt-1 block text-xs uppercase tracking-[0.3em] text-gold-600">{item.category}</span>
            </figcaption>
          </div>
        </figure>

        <div className="mt-14 flex items-center justify-center gap-8">
          <button type="button" onClick={() => go(index - 1)} aria-label={t("prev")} className="grid h-12 w-12 place-items-center rounded-full border border-night/15 text-night transition-all hover:border-gold-400 hover:bg-gold-400">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {items.map((_, i) => (
              <button key={i} type="button" onClick={() => go(i)} aria-label={t("goTo", { n: i + 1 })} aria-current={i === index} className="relative h-1 w-8 overflow-hidden rounded-full bg-night/10">
                {i === index && (
                  <span
                    key={`${index}-${paused}`}
                    className={cn("absolute inset-y-0 left-0 bg-gold-500", paused ? "w-full" : "w-0 animate-[grow_7s_linear_forwards]")}
                  />
                )}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(index + 1)} aria-label={t("next")} className="grid h-12 w-12 place-items-center rounded-full border border-night/15 text-night transition-all hover:border-gold-400 hover:bg-gold-400">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </Container>
    </section>
  );
}
