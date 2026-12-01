// Login page (?next=/path returns there after sign-in).
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { LoginForm } from "@/components/features/auth/LoginForm";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ next?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Auth.login" });
  return { title: t("metaTitle"), robots: { index: false } };
}

export default async function LoginPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { next } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("Auth");
  return (
    <>
      <div className="animate-[fade-in_500ms_ease-out]">
        <h1 className="font-display text-4xl font-medium leading-tight tracking-tight text-night sm:text-5xl">{t("login.title")}</h1>
        <p className="mt-4 text-lg text-ink-muted">{t("login.subtitle")}</p>
      </div>
      <div className="mt-10">
        <LoginForm next={next} />
      </div>
    </>
  );
}
