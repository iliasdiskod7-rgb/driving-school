// Infinite marquee of student testimonials (pauses on hover). Temporary sample reviews from messages/*.json.
import { useTranslations } from "next-intl";
import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Testimonial {
  name: string;
  category: string;
  text: string;
}

function Card({ item }: { item: Testimonial }) {
  return (
    <figure className="w-[22rem] shrink-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex text-accent-400" aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <Quote className="h-6 w-6 text-brand-100" aria-hidden />
      </div>
      <blockquote className="mt-4 leading-relaxed text-ink-muted">“{item.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-800 font-bold text-white">
          {item.name.charAt(0)}
        </span>
        <span>
          <span className="block font-semibold text-ink">{item.name}</span>
          <span className="block text-sm text-ink-soft">{item.category}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function TestimonialsSection() {
  const t = useTranslations("Home.testimonials");
  const items = t.raw("items") as Testimonial[];

  return (
    <section className="overflow-hidden bg-gradient-to-b from-brand-50/70 to-white py-24 sm:py-32">
      <div className="px-4">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
      </div>

      <div className="group mt-16 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-6 group-hover:[animation-play-state:paused]">
          {[...items, ...items].map((item, i) => (
            <div key={i} aria-hidden={i >= items.length}>
              <Card item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
