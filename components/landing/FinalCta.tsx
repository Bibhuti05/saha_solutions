import { Icon } from "@/components/icons";
import { BookingButton } from "@/components/site/BookingButton";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

export function FinalCta() {
  return (
    <section id="contact" className="relative z-10 py-20 sm:py-28">
      <Container>
        <div className="cta-panel px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="dot-grid-overlay pointer-events-none absolute inset-0 -z-10 opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="orb orb-primary -left-32 -top-40 h-[30rem] w-[30rem] opacity-70" />
            <div className="orb orb-mid -bottom-40 -right-24 h-[28rem] w-[28rem] opacity-60" />
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
            <div>
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-mist-300/75">
                <span
                  aria-hidden="true"
                  className="h-px w-8 shrink-0 bg-gradient-to-r from-sage to-mint"
                />
                Let&rsquo;s build
              </p>
              <h2 className="mt-5 text-[clamp(2.1rem,4.8vw,4rem)] font-bold leading-[0.98] tracking-[-0.03em] text-white">
                Ready to put your busywork on{" "}
                <span className="text-gradient">autopilot?</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-mist-300/85 sm:text-lg">
                Tell us about your business and get a clear, no-pressure
                automation plan—with two or three opportunities you can act on
                right away.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <BookingButton
                size="lg"
                label="Book a free audit"
                className="w-full"
              />
              <a
                href={`mailto:${siteConfig.email}`}
                className="btn-secondary px-6 py-4 text-sm sm:text-base"
              >
                <Icon name="mail" className="mr-2 h-4 w-4" />
                {siteConfig.email}
              </a>
              <p className="mt-1 text-xs leading-relaxed text-mist-400 lg:text-right">
                Free 30-minute audit. No pressure, no jargon.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
