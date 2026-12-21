import { StackLogo } from "@/components/logos";
import { Container } from "@/components/ui/Container";
import { stack } from "@/lib/content";

export function StackStrip() {
  return (
    <section
      id="stack"
      aria-label="Technology stack"
      className="relative z-10 overflow-hidden border-y border-white/[0.06] bg-[#040c08]/80 py-16 sm:py-20"
    >
      <Container>
        <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-mist-400">
              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-gradient-to-r from-sage to-mint"
              />
              The engine under the hood
            </p>
            <h2 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-tight tracking-[-0.02em] text-white">
              Proven tools.{" "}
              <span className="text-gradient">Dependable systems.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-mist-400">
            Modern, well-tested foundations—so your automations are fast,
            secure, and easy to extend as you grow.
          </p>
        </div>
      </Container>

      <div className="marquee mt-10 py-1">
        <div className="marquee-track">
          {[0, 1].map((groupIndex) => (
            <div
              key={groupIndex}
              className="marquee-group"
              aria-hidden={groupIndex === 1 ? true : undefined}
            >
              {stack.map((item) => (
                <div
                  key={`${groupIndex}-${item.name}`}
                  className="flex shrink-0 items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-4 sm:gap-4 sm:px-6"
                >
                  <StackLogo
                    name={item.logo}
                    className="h-8 w-8 shrink-0 text-mint/85 sm:h-9 sm:w-9"
                  />
                  <span className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-mist-400 sm:text-xs">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
