import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { trustPoints } from "@/lib/content";

export function TrustStrip() {
  return (
    <section
      aria-label="Why work with Saha Solutions"
      className="relative z-10 border-y border-white/[0.06] bg-surface/70"
    >
      <Container className="py-10 lg:py-12">
        <div className="grid gap-8 md:grid-cols-3 md:gap-0">
          {trustPoints.map((point, index) => (
            <div
              key={point.title}
              className={`flex items-start gap-4 ${
                index > 0
                  ? "md:border-l md:border-white/[0.07] md:pl-8"
                  : "md:pr-8"
              }`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-emerald/25 via-jade/10 to-mint/15 text-mint">
                <Icon name={point.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[0.95rem] font-bold leading-snug text-white">
                  {point.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-mist-400">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
