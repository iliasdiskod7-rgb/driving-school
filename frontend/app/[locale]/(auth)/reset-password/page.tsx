// Set a new password from the emailed link (?email=…&token=…).
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ResetPasswordForm } from "@/components/features/auth/ResetPasswordForm";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ email?: string; token?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Auth.reset" });
  return { title: t("metaTitle"), robots: { index: false } };
}

export default async function ResetPasswordPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { email, token } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("Auth");
  return (
    <>
      <div className="animate-[fade-in_500ms_ease-out]">
        <h1 className="font-display text-4xl font-medium leading-tight tracking-tight text-night sm:text-5xl">{t("reset.title")}</h1>
        <p className="mt-4 text-lg text-ink-muted">{t("reset.subtitle")}</p>
      </div>
      <div className="mt-10">
        <ResetPasswordForm email={email} token={token} />
      </div>
    </>
  );
}
