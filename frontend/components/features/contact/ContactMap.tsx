// Google Maps embed (no API key) for the school's point in lib/content/site.ts, tinted dark to match the luxe palette,
// with a glass address card and a directions button. Lazy-loaded so it doesn't slow the page.
// NOTE (production/GDPR): the Google iframe sets third-party cookies; show it only after cookie consent once a banner exists.
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import { mapUrls, site } from "@/lib/content/site";

export function ContactMap() {
  const t = useTranslations("Contact");
  const locale = useLocale();
  const lang = locale === "en" ? "en" : "el";

  return (
    <div className="relative isolate overflow-hidden rounded-[2rem] bg-night ring-1 ring-night/10">
      <iframe
        title={t("mapLabel")}
        src={mapUrls.embed(locale)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[32rem] w-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.6)_brightness(0.95)_contrast(0.95)] sm:h-[36rem]"
      />
      {/* soft vignette so the card reads well, without blocking map interaction */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-gold-300/20" />

      <div className="absolute inset-x-4 bottom-4 sm:inset-x-auto sm:bottom-8 sm:left-8 sm:max-w-sm">
        <div className="rounded-2xl bg-night/80 p-7 text-white ring-1 ring-white/15 backdrop-blur-md">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
            <MapPin className="h-4 w-4" aria-hidden />
            {t("address")}
          </p>
          <p className="mt-4 font-display text-2xl leading-snug">{site.address[lang]}</p>
          <p className="mt-2 text-sm text-white/55">{site.hours[lang]}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={mapUrls.directions}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-300 to-gold-500 px-5 py-2.5 text-sm font-semibold text-night transition-transform hover:-translate-y-0.5"
            >
              <Navigation className="h-4 w-4" aria-hidden />
              {t("directions")}
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${site.map.lat},${site.map.lng}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white/80 ring-1 ring-white/25 transition-colors hover:text-gold-300 hover:ring-gold-300/60"
            >
              {t("openInMaps")}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
