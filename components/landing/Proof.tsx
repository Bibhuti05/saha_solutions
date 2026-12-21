import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { proofMetrics, proofNote, testimonial } from "@/lib/content";

export function Proof() {
  return (
    <section
      id="results"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb orb-primary -right-44 top-12 h-[36rem] w-[36rem] opacity-50" />
        <div className="orb orb-mid -bottom-24 -left-40 h-[32rem] w-[32rem] opacity-40" />
      </div>

      <Container className="relative">
        <div className="reveal">
          <SectionHeading
            eyebrow="What good looks like"
            title={
              <>
                Less busywork.{" "}
                <span className="text-gradient">More business.</span>
              </>
            }
            description="A snapshot of what well-built automation typically changes for a small team."
          />
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {proofMetrics.map((metric) => (
            <article
              key={metric.label}
              className="feature-card reveal p-7 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-emerald/25 via-jade/10 to-mint/15 text-mint">
                  <Icon name={metric.icon} className="h-5 w-5" />
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sage to-mint"
                />
              </div>
              <p className="mt-7 text-4xl font-bold leading-none tracking-[-0.03em] sm:text-5xl">
                <span className="text-gradient">{metric.value}</span>
              </p>
              <p className="mt-3 text-sm font-bold text-white">{metric.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist-400">
                {metric.detail}
              </p>
            </article>
          ))}
        </div>

        <figure className="feature-card reveal mt-5 grid gap-5 p-8 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center">
          <span
            aria-hidden="true"
            className="text-gradient select-none text-6xl font-bold leading-[0.6] sm:text-7xl"
          >
            &ldquo;
          </span>
          <div>
            <blockquote className="text-lg leading-relaxed text-mist-100 sm:text-xl lg:text-2xl">
              {testimonial.quote}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-emerald/35 to-mint/20 text-sm font-bold text-white"
              >
                OL
              </span>
              <span className="text-sm">
                <span className="block font-bold text-white">
                  {testimonial.name}
                </span>
                <span className="block text-mist-400">{testimonial.role}</span>
              </span>
            </figcaption>
          </div>
        </figure>

        <p className="mt-5 text-center text-xs text-mist-500">{proofNote}</p>
      </Container>
    </section>
  );
}
