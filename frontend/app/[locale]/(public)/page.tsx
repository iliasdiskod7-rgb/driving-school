// Home page (luxe): cinematic hero + stats, credentials, philosophy, licence collection, pillars, journey, testimonials, CTA.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CredentialsStrip } from "@/components/features/home/CredentialsStrip";
import { CtaSection } from "@/components/features/home/CtaSection";
import { HeroSection } from "@/components/features/home/HeroSection";
import { JourneySection } from "@/components/features/home/JourneySection";
import { LicenseCategoriesSection } from "@/components/features/home/LicenseCategoriesSection";
import { PhilosophySection } from "@/components/features/home/PhilosophySection";
import { PillarsSection } from "@/components/features/home/PillarsSection";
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
      <CredentialsStrip />
      <PhilosophySection />
      <LicenseCategoriesSection categories={categories} />
      <PillarsSection />
      <JourneySection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
