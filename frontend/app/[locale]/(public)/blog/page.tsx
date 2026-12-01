// News list (luxe): photo hero, category filter, featured article + grid. TEMPORARY content from lib/content/blog.ts.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BlogExplorer } from "@/components/features/blog/BlogExplorer";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { posts } from "@/lib/content/blog";
import { toSummary } from "@/lib/content/blog-view";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Blog.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, nav, cta] = await Promise.all([getTranslations("Blog"), getTranslations("Nav"), getTranslations("Home.cta")]);
  const summaries = posts.map((p) => toSummary(p, locale, (min) => t("minRead", { min })));

  return (
    <>
      <PageHeader image="blogHero" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("blog") }]} />
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <BlogExplorer posts={summaries} />
        </Container>
      </section>
      <CtaBand title={cta("title")} text={cta("text")} button={cta("button")} />
    </>
  );
}
