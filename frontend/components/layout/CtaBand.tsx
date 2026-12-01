// Closing invitation (luxe), shared by all pages: night panel with faint light trails, gold hairline frame, serif headline.
import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { NightRoad } from "@/components/ui/NightRoad";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content/site";

export function CtaBand({
  title,
  text,
  button,
  href = "/pre-registration",
  callLabel,
  className = "bg-white pb-28 sm:pb-36",
}: {
  title: string;
  text: string;
  button: string;
  href?: string;
  callLabel?: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <Container>
        <Reveal direction="scale">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-night px-6 py-24 text-center text-white sm:px-16 sm:py-32">
            <NightRoad className="absolute inset-0 -z-10 h-full w-full opacity-50" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-night/90 via-night/60 to-night/90" />
            <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-gold-300/25 sm:inset-5" />

            <p aria-hidden className="text-xs text-gold-300">◆</p>
            <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-medium leading-tight sm:text-6xl">{title}</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-white/65">{text}</p>
            <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
              <ButtonLink href={href} variant="gold" size="lg" shine>
                {button}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
              </ButtonLink>
              {callLabel && (
                <a href={site.phoneHref} className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-gold-300">
                  <Phone className="h-4 w-4" aria-hidden />
                  {callLabel}
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
