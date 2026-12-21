"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCases } from "@/lib/content";

export function UseCases() {
  const [activeId, setActiveId] = useState(useCases[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = Math.max(
    0,
    useCases.findIndex((item) => item.id === activeId),
  );
  const active = useCases[activeIndex];

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % useCases.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + useCases.length) % useCases.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = useCases.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveId(useCases[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="use-cases"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb orb-deep -left-40 top-1/4 h-[38rem] w-[38rem] opacity-50" />
        <div className="orb orb-glow -right-40 bottom-0 h-[34rem] w-[34rem] opacity-70" />
      </div>

      <Container className="relative">
        <div className="reveal">
          <SectionHeading
            eyebrow="Use cases"
            title={
              <>
                Built for businesses{" "}
                <span className="text-gradient">like yours.</span>
              </>
            }
            description="See how the same building blocks—APIs, workflows, and agents—come together for different kinds of local businesses."
          />
        </div>

        <div
          role="tablist"
          aria-label="Industries we serve"
          className="reveal mt-10 flex flex-wrap gap-2"
        >
          {useCases.map((useCase, index) => {
            const selected = useCase.id === activeId;
            return (
              <button
                key={useCase.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`usecase-tab-${useCase.id}`}
                aria-selected={selected}
                aria-controls="usecase-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(useCase.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-all duration-300 ${
                  selected
                    ? "border-white/20 bg-white/[0.09] text-white shadow-[0_0_34px_-12px_rgba(63,194,131,0.75)]"
                    : "border-white/[0.07] bg-white/[0.02] text-mist-400 hover:border-white/15 hover:text-white"
                }`}
              >
                <Icon name={useCase.icon} className="h-4 w-4" />
                {useCase.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.02fr_.98fr]">
          <div
            key={active.id}
            id="usecase-panel"
            role="tabpanel"
            aria-labelledby={`usecase-tab-${active.id}`}
            tabIndex={0}
            className="tab-panel feature-card p-7 sm:p-9"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-emerald/25 via-jade/10 to-mint/15 text-mint">
                <Icon name={active.icon} className="h-6 w-6" />
              </span>
              <h3 className="text-2xl font-bold leading-tight tracking-[-0.01em] text-white sm:text-3xl">
                {active.headline}
              </h3>
            </div>

            <p className="mt-5 text-base leading-relaxed text-mist-300/85">
              {active.description}
            </p>

            <ul className="mt-7 flex flex-col gap-3.5 border-t border-white/[0.07] pt-6">
              {active.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm leading-relaxed text-mist-200/90 sm:text-base"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-mint/20 bg-mint/10 text-mint">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <p className="mt-7 border-t border-white/[0.07] pt-5 text-sm font-bold leading-relaxed sm:text-base">
              <span className="text-gradient">{active.outcome}</span>
            </p>
          </div>

          <div
            key={`flow-${active.id}`}
            className="tab-panel feature-card relative flex flex-col p-7 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-mist-400">
                Example workflow
              </p>
              <span className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-mint/90">
                <span aria-hidden="true" className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
                </span>
                Runs 24/7
              </span>
            </div>

            <ol className="mt-7 flex flex-1 flex-col">
              {active.flow.map((step, index) => (
                <li key={step.label}>
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-surface text-mint">
                      <Icon name={step.icon} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white sm:text-base">
                        {step.label}
                      </p>
                      <p className="mt-0.5 text-xs text-mist-400 sm:text-sm">
                        {step.detail}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="ml-auto hidden pl-4 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-white/20 sm:block"
                    >
                      0{index + 1}
                    </span>
                  </div>
                  {index < active.flow.length - 1 ? (
                    <div
                      aria-hidden="true"
                      className="relative ml-[21px] h-8 w-px bg-gradient-to-b from-white/20 via-sage/50 to-white/10"
                    >
                      <span className="flow-dot" />
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>

            <p className="mt-7 border-t border-white/[0.07] pt-5 text-xs leading-relaxed text-mist-400">
              <span className="font-bold text-mist-300">Under the hood:</span>{" "}
              n8n orchestration, FastAPI endpoints, and a LangGraph agent—connected
              to your existing tools.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
