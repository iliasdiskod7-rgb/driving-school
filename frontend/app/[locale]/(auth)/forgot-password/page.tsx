// Request a password-reset email.
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ForgotPasswordForm } from "@/components/features/auth/ForgotPasswordForm";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Auth.forgot" });
  return { title: t("metaTitle"), robots: { index: false } };
}

export default async function ForgotPasswordPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Auth");
  return (
    <>
      <div className="animate-[fade-in_500ms_ease-out]">
        <h1 className="font-display text-4xl font-medium leading-tight tracking-tight text-night sm:text-5xl">{t("forgot.title")}</h1>
        <p className="mt-4 text-lg text-ink-muted">{t("forgot.subtitle")}</p>
      </div>
      <div className="mt-10">
        <ForgotPasswordForm />
      </div>
    </>
  );
}
