// Inner-page hero: breadcrumbs, eyebrow, title, subtitle over an animated gradient background.
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export interface Crumb {
  label: string;
  href?: string;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 -top-40 h-[30rem] w-[30rem] animate-blob rounded-full bg-brand-200/60 blur-3xl" />
        <div className="absolute -right-32 top-10 h-[22rem] w-[22rem] animate-blob rounded-full bg-accent-300/25 blur-3xl [animation-delay:-7s]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(37_80_233/0.08)_1px,transparent_0)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>

      <Container>
        <Reveal>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-soft">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-brand-700">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="font-medium text-ink">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand-600">
            <span className="h-px w-6 bg-brand-400" />
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={160}>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">{title}</h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={240}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">{subtitle}</p>
          </Reveal>
        )}
        {children && <Reveal delay={320}>{children}</Reveal>}
      </Container>
    </section>
  );
}
