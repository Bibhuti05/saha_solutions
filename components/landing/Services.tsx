import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type ServiceAccent } from "@/lib/content";

const accentStyles: Record<ServiceAccent, { icon: string; label: string }> = {
  sage: {
    icon: "from-sage/25 to-sage/5 text-mint",
    label: "text-sage",
  },
  emerald: {
    icon: "from-emerald/30 to-emerald/5 text-mint",
    label: "text-emerald",
  },
  mint: {
    icon: "from-mint/25 to-mint/5 text-mint",
    label: "text-mint",
  },
};

export function Services() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb orb-primary -right-48 top-8 h-[40rem] w-[40rem] opacity-60 animate-drift-slow" />
        <div className="orb orb-mid -left-56 bottom-0 h-[34rem] w-[34rem] opacity-45" />
      </div>

      <Container className="relative">
        <div className="reveal">
          <SectionHeading
            eyebrow="What we build"
            title={
              <>
                Three ways we put AI to{" "}
                <span className="text-gradient">work.</span>
              </>
            }
            description="Start with one bottleneck or connect the whole operation. Everything is built around how your business actually runs—not the other way around."
          />
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {services.map((service) => {
            const accent = accentStyles[service.accent];
            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className="feature-card reveal flex flex-col p-6 sm:p-7 xl:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${accent.icon}`}
                  >
                    <Icon name={service.icon} className="h-6 w-6" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-4xl font-bold leading-none tracking-tight text-white/[0.07]"
                  >
                    {service.index}
                  </span>
                </div>

                <p
                  className={`mt-6 text-[0.68rem] font-bold uppercase tracking-[0.2em] ${accent.label}`}
                >
                  {service.engine}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-[-0.01em] text-white">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist-300/80 sm:text-[0.95rem]">
                  {service.description}
                </p>

                <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-white/[0.07] pt-5">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-snug text-mist-300/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.4rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-mint to-emerald"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <p className="reveal mt-10 text-center text-sm text-mist-400">
          Not sure which you need?{" "}
          <Link
            href="/#contact"
            className="font-bold text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-mint"
          >
            Start with a free audit
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
