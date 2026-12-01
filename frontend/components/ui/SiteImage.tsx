// Renders a photo slot from lib/content/images.ts (localised alt, responsive sizes via next/image).
import Image from "next/image";
import { useLocale } from "next-intl";
import { siteImages, type SiteImageKey } from "@/lib/content/images";
import { cn } from "@/lib/utils/cn";

export function SiteImage({
  name,
  sizes,
  priority = false,
  className,
}: {
  name: SiteImageKey;
  /** Rendered width hint, e.g. "(min-width: 1024px) 33vw, 100vw". */
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const locale = useLocale();
  const img = siteImages[name];
  return <Image src={img.src} alt={img.alt[locale === "en" ? "en" : "el"]} fill sizes={sizes} priority={priority} className={cn("object-cover", className)} />;
}
