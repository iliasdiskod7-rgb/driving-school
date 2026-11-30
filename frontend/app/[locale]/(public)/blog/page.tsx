// News list: featured post + grid. TEMPORARY content from lib/content/blog.ts until the Blog API exists.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Clock } from "lucide-react";
import { PostCover } from "@/components/features/blog/PostCover";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Link } from "@/i18n/navigation";
import { posts } from "@/lib/content/blog";
import { formatDate } from "@/lib/utils/format";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Blog.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = locale === "en" ? "en" : "el";
  const [t, nav] = await Promise.all([getTranslations("Blog"), getTranslations("Nav")]);
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("blog") }]} />

      <section className="pb-24">
        <Container>
          <Reveal>
            <Link href={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white transition-all duration-300 hover:shadow-2xl hover:shadow-brand-900/10 lg:grid-cols-2">
              <PostCover icon={featured.icon} gradient={featured.gradient} large className="aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]" />
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <div className="flex items-center gap-3 text-sm">
                  <span className="rounded-full bg-accent-400 px-3 py-1 font-bold text-ink">{t("featured")}</span>
                  <span className="font-semibold text-brand-600">{featured.category[lang]}</span>
                </div>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight text-ink transition-colors group-hover:text-brand-700">{featured.title[lang]}</h2>
                <p className="mt-4 text-lg leading-relaxed text-ink-muted">{featured.excerpt[lang]}</p>
                <div className="mt-8 flex items-center justify-between text-sm text-ink-soft">
                  <span className="flex items-center gap-2">
                    {formatDate(featured.date, locale)} · <Clock className="h-4 w-4" aria-hidden /> {t("minRead", { min: featured.readingMinutes })}
                  </span>
                  <ArrowRight className="h-5 w-5 text-brand-600 transition-transform group-hover:translate-x-1" aria-hidden />
                </div>
              </div>
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 120}>
                <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand-900/10">
                  <PostCover icon={p.icon} gradient={p.gradient} className="aspect-[16/9]" />
                  <div className="flex flex-1 flex-col p-7">
                    <span className="text-sm font-semibold text-brand-600">{p.category[lang]}</span>
                    <h3 className="mt-2 text-xl font-bold leading-snug text-ink transition-colors group-hover:text-brand-700">{p.title[lang]}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-ink-muted">{p.excerpt[lang]}</p>
                    <div className="mt-6 flex items-center justify-between text-sm text-ink-soft">
                      <span>{formatDate(p.date, locale)}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-brand-700">
                        {t("readMore")}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
