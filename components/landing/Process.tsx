import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/content";

export function Process() {
  return (
    <section
      id="process"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb orb-primary -right-44 top-1/3 h-[36rem] w-[36rem] opacity-45" />
        <div className="orb orb-mid -bottom-24 left-1/4 h-[28rem] w-[28rem] opacity-35" />
      </div>

      <Container className="relative">
        <div className="reveal">
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                From first call to{" "}
                <span className="text-gradient">live system.</span>
              </>
            }
            description="A simple, low-risk path from idea to working automation—with no jargon and no big upfront commitment."
          />
        </div>

        <ol className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step) => (
            <li
              key={step.step}
              className="feature-card reveal flex flex-col p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-emerald/25 via-jade/10 to-mint/15 text-mint">
                  <Icon name={step.icon} className="h-6 w-6" />
                </span>
                <span
                  aria-hidden="true"
                  className="text-4xl font-bold leading-none tracking-tight text-white/[0.07]"
                >
                  {step.step}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold tracking-[-0.01em] text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist-300/80">
                {step.description}
              </p>
              <p className="mt-5 border-t border-white/[0.07] pt-4 text-xs leading-relaxed text-mist-400">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>

        <p className="reveal mt-9 text-center text-sm leading-relaxed text-mist-400">
          No jargon. No big upfront commitment. Just a clear plan you can say
          yes or no to.
        </p>
      </Container>
    </section>
  );
}
