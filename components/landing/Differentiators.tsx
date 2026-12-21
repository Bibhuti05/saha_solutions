import { Icon } from "@/components/icons";
import { BookingButton } from "@/components/site/BookingButton";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentiators } from "@/lib/content";

export function Differentiators() {
  return (
    <section
      id="why"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb orb-glow -left-48 top-10 h-[36rem] w-[36rem] opacity-70" />
        <div className="orb orb-deep -right-48 bottom-0 h-[38rem] w-[38rem] opacity-50" />
      </div>

      <Container className="relative">
        <div className="grid items-start gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div className="reveal lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Why Saha Solutions"
              title={
                <>
                  Big-agency capability.{" "}
                  <span className="text-gradient">Small-business focus.</span>
                </>
              }
              description="We're not here to sell you AI for its own sake. We're here to make your business run smoother—and prove it with results you can see."
            />
            <div className="mt-8">
              <BookingButton label="Book a free audit" size="lg" />
            </div>
            <p className="mt-3 text-sm text-mist-400">
              Free 30-minute audit. No pressure, no jargon.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {differentiators.map((item) => (
              <article
                key={item.title}
                className="feature-card reveal p-6 sm:p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-emerald/25 via-jade/10 to-mint/15 text-mint">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-bold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
