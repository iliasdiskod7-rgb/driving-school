// Root layout per locale: <html lang>, i18n provider, global CSS. Shared Header/Footer live in (public)/layout.
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Commissioner } from "next/font/google";
import { routing } from "@/i18n/routing";
import "../globals.css";

// Commissioner: variable font with full Greek support.
const font = Commissioner({ subsets: ["latin", "greek"], variable: "--font-commissioner", display: "swap" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className={font.variable}>
      <body className="font-sans">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
