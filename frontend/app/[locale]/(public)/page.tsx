// Home page: hero, stats, licence categories, benefits, steps, testimonials, closing CTA.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CtaSection } from "@/components/features/home/CtaSection";
import { FeaturesSection } from "@/components/features/home/FeaturesSection";
import { HeroSection } from "@/components/features/home/HeroSection";
import { LicenseCategoriesSection } from "@/components/features/home/LicenseCategoriesSection";
import { StatsSection } from "@/components/features/home/StatsSection";
import { StepsSection } from "@/components/features/home/StepsSection";
import { TestimonialsSection } from "@/components/features/home/TestimonialsSection";
import { getLicenseCategories } from "@/services/license-categories.service";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home.meta" });
  return { title: t("title"), description: t("description") };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const categories = await getLicenseCategories(locale);

  return (
    <>
      <HeroSection />
      <StatsSection />
      <LicenseCategoriesSection categories={categories} />
      <FeaturesSection />
      <StepsSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
