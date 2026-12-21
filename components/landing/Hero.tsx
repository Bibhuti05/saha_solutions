import { Icon } from "@/components/icons";
import { BookingButton } from "@/components/site/BookingButton";
import { Container } from "@/components/ui/Container";
import { heroStats, heroTrust } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb orb-primary -right-40 -top-28 h-[48rem] w-[48rem] animate-drift-slow" />
        <div className="orb orb-mid -bottom-56 -left-44 h-[40rem] w-[40rem] animate-drift opacity-80" />
        <div className="orb orb-deep left-1/3 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 opacity-45" />
      </div>

      <Container className="relative">
        <div className="max-w-4xl">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-mist-300/75 sm:text-xs">
            <span className="font-bold italic uppercase text-white">SAHA SOLUTIONS</span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-gradient-to-r from-mint to-emerald"
            />
            <span>AI systems for local business</span>
          </p>

          <h1 className="mt-6 text-[clamp(2.25rem,11.5vw,4.5rem)] font-bold leading-[0.94] tracking-[-0.035em] text-white sm:text-[clamp(3.25rem,7.4vw,6.25rem)]">
            <span className="block">Turn busywork</span>
            <span className="block">
              into <span className="text-gradient">autopilot.</span>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-mist-300/85 sm:text-lg lg:text-xl">
            Saha Solutions builds custom APIs, AI workflows, and agents that
            plug into the tools you already use—so you win back hours and focus
            on customers.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BookingButton size="lg" label="Book a free automation audit" />
            <a
              href="#services"
              className="btn-secondary group px-6 py-4 text-base sm:px-7"
            >
              Explore services
              <Icon
                name="arrow-down"
                strokeWidth={2}
                className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-mist-400 sm:text-xs">
            {heroTrust.map((item, index) => (
              <li key={item} className="flex items-center gap-4">
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-gradient-to-r from-sage to-mint"
                  />
                ) : null}
                {item}
              </li>
            ))}
          </ul>

          <dl className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/10 pt-6">
            {heroStats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex min-w-0 flex-col-reverse gap-0.5 ${
                  index === 0
                    ? "pr-3 sm:pr-5"
                    : index === 1
                      ? "border-l border-white/10 px-3 sm:px-5"
                      : "border-l border-white/10 pl-3 sm:pl-5"
                }`}
              >
                <dt className="text-[0.62rem] font-bold uppercase leading-snug tracking-[0.12em] text-mist-400 sm:text-[0.68rem]">
                  {stat.label}
                </dt>
                <dd className="text-xl font-bold leading-tight tracking-[-0.01em] text-white sm:text-2xl lg:text-[1.75rem]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
