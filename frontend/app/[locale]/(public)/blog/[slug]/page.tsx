// Single article with cover, meta, body and "read next". TEMPORARY content from lib/content/blog.ts.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { PostCover } from "@/components/features/blog/PostCover";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Link } from "@/i18n/navigation";
import { getPost, posts } from "@/lib/content/blog";
import { formatDate } from "@/lib/utils/format";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const lang = locale === "en" ? "en" : "el";
  return { title: post.title[lang], description: post.excerpt[lang] };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getPost(slug);
  if (!post) notFound();
  const lang = locale === "en" ? "en" : "el";
  const [t, cta] = await Promise.all([getTranslations("Blog"), getTranslations("Home.cta")]);
  const related = posts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <article className="pb-20 pt-28 sm:pt-32">
        <Container className="max-w-4xl">
          <Reveal>
            <Link href="/blog" className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
              {t("back")}
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-brand-600">{post.category[lang]}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">{post.title[lang]}</h1>
            <p className="mt-5 text-xl leading-relaxed text-ink-muted">{post.excerpt[lang]}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-ink-soft">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4" aria-hidden />
                {formatDate(post.date, locale)}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden />
                {t("minRead", { min: post.readingMinutes })}
              </span>
            </div>
          </Reveal>
          <Reveal delay={160} direction="scale">
            <PostCover icon={post.icon} gradient={post.gradient} large className="mt-10 aspect-[21/9] rounded-[2rem] shadow-2xl shadow-brand-900/15" />
          </Reveal>

          <div className="mx-auto mt-14 max-w-2xl space-y-6 text-lg leading-[1.85] text-ink-muted">
            {post.body[lang].map((para, i) => (
              <Reveal key={i}>
                <p className={i === 0 ? "text-xl text-ink first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:font-extrabold first-letter:leading-none first-letter:text-brand-700" : undefined}>{para}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </article>

      <section className="bg-slate-50 py-20">
        <Container className="max-w-4xl">
          <h2 className="text-2xl font-bold text-ink">{t("related")}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <Link href={`/blog/${p.slug}`} className="group flex items-center gap-5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-900/5 transition-all hover:-translate-y-0.5 hover:shadow-lg">
                  <PostCover icon={p.icon} gradient={p.gradient} className="h-20 w-20 shrink-0 rounded-xl" />
                  <span className="flex-1">
                    <span className="block text-xs font-semibold text-brand-600">{p.category[lang]}</span>
                    <span className="mt-1 block font-bold leading-snug text-ink group-hover:text-brand-700">{p.title[lang]}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <div className="pt-24">
        <CtaBand title={cta("title")} text={cta("text")} button={cta("button")} />
      </div>
    </>
  );
}
