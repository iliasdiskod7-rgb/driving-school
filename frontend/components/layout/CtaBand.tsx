// Closing call-to-action band (gradient card + car driving across a dashed road). Reused across pages.
import { ArrowRight, Car, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content/site";

export function CtaBand({
  title,
  text,
  button,
  href = "/pre-registration",
  callLabel,
}: {
  title: string;
  text: string;
  button: string;
  href?: string;
  callLabel?: string;
}) {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <Reveal direction="scale">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 px-6 pb-24 pt-16 text-center shadow-2xl shadow-brand-900/25 sm:px-16">
            <div aria-hidden className="absolute -left-20 -top-20 h-72 w-72 animate-blob rounded-full bg-white/10 blur-2xl" />
            <div aria-hidden className="absolute -bottom-24 -right-10 h-80 w-80 animate-blob rounded-full bg-accent-400/20 blur-2xl [animation-delay:-8s]" />

            <h2 className="relative text-3xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-brand-100">{text}</p>

            <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ButtonLink href={href} variant="accent" size="lg" shine>
                {button}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
              </ButtonLink>
              {callLabel && (
                <a href={site.phoneHref} className="inline-flex items-center gap-2 font-medium text-brand-100 transition-colors hover:text-white">
                  <Phone className="h-4 w-4" aria-hidden />
                  {callLabel}
                </a>
              )}
            </div>

            <div aria-hidden className="absolute inset-x-0 bottom-0 h-14 bg-brand-950/40">
              <svg className="absolute inset-x-0 top-1/2 h-1 w-full -translate-y-1/2" preserveAspectRatio="none">
                <line x1="0" y1="2" x2="100%" y2="2" stroke="#fbbf24" strokeWidth={4} strokeDasharray="28 22" className="animate-road" />
              </svg>
              <div className="absolute inset-0 animate-drive-across">
                <Car className="absolute bottom-3 left-0 h-9 w-9 fill-white/90 text-white" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
