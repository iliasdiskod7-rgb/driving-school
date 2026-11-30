// Contact: info cards, stylised map with directions link, and the contact form.
import type { Metadata } from "next";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact.meta" });
  return { title: t("title"), description: t("description") };
}

/** Stylised street map (no third-party embed / cookies). Replace with a real map once the address is final. */
function MapArt() {
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden>
      <rect width="400" height="220" fill="#eff5ff" />
      <g fill="#dbe8fe">
        <rect x="20" y="20" width="90" height="60" rx="8" />
        <rect x="130" y="20" width="110" height="60" rx="8" />
        <rect x="260" y="20" width="120" height="60" rx="8" />
        <rect x="20" y="130" width="140" height="70" rx="8" />
        <rect x="180" y="130" width="80" height="70" rx="8" />
        <rect x="280" y="130" width="100" height="70" rx="8" />
      </g>
      <rect x="0" y="92" width="400" height="26" fill="white" />
      <rect x="166" y="0" width="10" height="220" fill="white" />
      <line x1="0" y1="105" x2="400" y2="105" stroke="#fbbf24" strokeWidth="2" strokeDasharray="14 10" className="animate-road" />
      <circle cx="40" cy="160" r="14" fill="#bbf7d0" />
      <circle cx="320" cy="50" r="10" fill="#bbf7d0" />
    </svg>
  );
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, nav, current] = await Promise.all([getTranslations("Contact"), getTranslations("Nav"), getLocale()]);
  const lang = current === "en" ? "en" : "el";
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address[lang])}`;

  const cards = [
    { Icon: Phone, label: t("phone"), value: site.phone, href: site.phoneHref },
    { Icon: Mail, label: t("email"), value: site.email, href: `mailto:${site.email}` },
    { Icon: MapPin, label: t("address"), value: site.address[lang], href: mapsHref },
    { Icon: Clock, label: t("hours"), value: site.hours[lang] },
  ];

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} crumbs={[{ label: nav("home"), href: "/" }, { label: nav("contact") }]} />

      <section className="pb-24">
        <Container className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            {cards.map(({ Icon, label, value, href }, i) => {
              const inner = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-all duration-300 group-hover:bg-brand-700 group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-ink-soft">{label}</span>
                    <span className="block font-semibold text-ink">{value}</span>
                  </span>
                </>
              );
              const cls = "group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300";
              return (
                <Reveal key={label} delay={i * 90} direction="left">
                  {href ? (
                    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={`${cls} hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg`}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </Reveal>
              );
            })}

            <Reveal delay={400} direction="left">
              <a href={mapsHref} target="_blank" rel="noreferrer" className="group relative block h-56 overflow-hidden rounded-2xl border border-slate-200">
                <MapArt />
                <span className="absolute left-[42%] top-[38%] -translate-x-1/2 -translate-y-full">
                  <span className="absolute left-1/2 top-full h-3 w-8 -translate-x-1/2 animate-pulse-ring rounded-full bg-brand-500/40" />
                  <MapPin className="h-12 w-12 animate-bounce-soft fill-brand-700 text-white drop-shadow-lg" aria-hidden />
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-brand-700 shadow-md transition-transform group-hover:-translate-y-0.5">
                  {t("directions")}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </span>
              </a>
            </Reveal>
          </div>

          <Reveal direction="right" className="lg:col-span-3">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-brand-900/5 sm:p-10">
              <h2 className="text-2xl font-bold text-ink">{t("formTitle")}</h2>
              <p className="mt-1 text-ink-muted">{t("formSubtitle")}</p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
