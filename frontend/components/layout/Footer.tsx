// Public footer: about blurb, quick links, contact details and opening hours (temporary data in lib/content/site.ts).
import { useLocale, useTranslations } from "next-intl";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/content/site";
import { Logo } from "./Logo";

const links = ["licenses", "pricing", "about", "blog", "faq", "contact"] as const;

export function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");
  const common = useTranslations("Common");
  const locale = useLocale() as "el" | "en";

  return (
    <footer className="relative overflow-hidden bg-brand-950 text-brand-100">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/50 to-transparent" />
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo tone="light" />
          <p className="text-sm leading-relaxed text-brand-200/80">{t("about")}</p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{t("linksTitle")}</h3>
          <ul className="space-y-2.5 text-sm">
            {links.map((key) => (
              <li key={key}>
                <Link href={`/${key}`} className="transition-colors hover:text-accent-300">
                  {nav(key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{t("contactTitle")}</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden />
              {site.address[locale]}
            </li>
            <li>
              <a href={site.phoneHref} className="flex gap-3 transition-colors hover:text-accent-300">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden />
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 transition-colors hover:text-accent-300">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden />
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{t("hoursTitle")}</h3>
          <p className="flex gap-3 text-sm">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden />
            {site.hours[locale]}
          </p>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-brand-200/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {common("siteName")} {common("siteTagline")}. {t("rights")}
          </p>
        </Container>
      </div>
    </footer>
  );
}
