// Inner-page hero (luxe): dark band with optional photo slot, gold breadcrumbs/eyebrow, serif title.
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import type { SiteImageKey } from "@/lib/content/images";

export interface Crumb {
  label: string;
  href?: string;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  crumbs,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
  /** Photo slot for the background (optional). */
  image?: SiteImageKey;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-night pb-20 pt-40 text-white sm:pb-24 sm:pt-48">
      {image && (
        <div aria-hidden className="absolute inset-0 -z-10 animate-slow-zoom">
          <SiteImage name={image} sizes="100vw" priority />
        </div>
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/40" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-night to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-gold-400/10 blur-3xl" />

      <Container>
        <Reveal>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/50">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {i > 0 && <ChevronRight className="h-3 w-3 text-gold-400/70" aria-hidden />}
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-gold-300">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-gold-300">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-12 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold-300">
            <span className="h-px w-12 bg-gold-300/60" />
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={200}>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">{title}</h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={300}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65">{subtitle}</p>
          </Reveal>
        )}
        {children && <Reveal delay={400}>{children}</Reveal>}
      </Container>
    </section>
  );
}
