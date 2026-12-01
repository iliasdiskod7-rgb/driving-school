// Article (luxe): full-bleed photo hero with serif title + meta, refined reading column with gold drop cap,
// "keep reading" cards, closing CTA. TEMPORARY content from lib/content/blog.ts.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { PostCard } from "@/components/features/blog/PostCard";
import { CtaBand } from "@/components/layout/CtaBand";
import { Container } from "@/components/ui/Container";
import { LuxeHeading } from "@/components/ui/LuxeHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { Link } from "@/i18n/navigation";
import { getPost, posts } from "@/lib/content/blog";
import { toSummary } from "@/lib/content/blog-view";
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
  const related = posts.filter((p) => p.slug !== slug).slice(0, 3).map((p) => toSummary(p, locale, (min) => t("minRead", { min })));
  const [lead, ...body] = post.body[lang];

  return (
    <>
      <section className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-night pb-20 pt-40 text-white">
        <div aria-hidden className="absolute inset-0 -z-10 animate-slow-zoom">
          <SiteImage name={post.image} sizes="100vw" priority />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/70 to-night/20" />
        <Container className="max-w-4xl">
          <Reveal>
            <Link href="/blog" className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-gold-300">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
              {t("back")}
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-10 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold-300">
              <span className="h-px w-12 bg-gold-300/60" />
              {post.category[lang]}
            </p>
          </Reveal>
          <Reveal delay={200}>
            <h1 className="mt-6 font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">{post.title[lang]}</h1>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs uppercase tracking-[0.22em] text-white/60">
              <span>{t("by")}</span>
              <span className="h-1 w-1 rotate-45 bg-gold-400" aria-hidden />
              <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
              <span className="h-1 w-1 rotate-45 bg-gold-400" aria-hidden />
              <span>{t("minRead", { min: post.readingMinutes })}</span>
            </p>
          </Reveal>
        </Container>
      </section>

      <article className="bg-white py-24 sm:py-32">
        <Container className="max-w-2xl">
          <Reveal>
            <p className="font-display text-2xl leading-[1.6] text-night first-letter:float-left first-letter:mr-4 first-letter:mt-1 first-letter:font-display first-letter:text-[5.5rem] first-letter:leading-[0.8] first-letter:text-gold-500 sm:text-[1.65rem]">
              {lead}
            </p>
          </Reveal>
          <div className="mt-10 space-y-7 text-lg leading-[1.9] text-ink-muted">
            {body.map((para, i) => (
              <Reveal key={i}>
                <p>{para}</p>
              </Reveal>
            ))}
          </div>
          <p aria-hidden className="mt-16 text-center tracking-[1em] text-gold-400">◆◆◆</p>
        </Container>
      </article>

      <section className="bg-ivory py-24 sm:py-32">
        <Container>
          <LuxeHeading eyebrow={t("relatedEyebrow")} title={t("related")} align="left" />
          <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 120}>
                <PostCard post={p} readMore={t("readMore")} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title={cta("title")} text={cta("text")} button={cta("button")} className="bg-ivory pb-28 sm:pb-36" />
    </>
  );
}
