import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export function Faq() {
  return (
    <section
      id="faq"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb orb-primary -left-56 top-1/4 h-[36rem] w-[36rem] opacity-45" />
        <div className="orb orb-glow -right-48 bottom-10 h-[30rem] w-[30rem] opacity-50" />
      </div>

      <Container className="relative">
        <div className="grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div className="reveal lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Questions,{" "}
                  <span className="text-gradient">answered.</span>
                </>
              }
              description="Everything you need to know before we start. Still unsure? Ask us on the call—or send a quick email."
            />
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-mint"
            >
              <Icon name="mail" className="h-4 w-4" />
              {siteConfig.email}
            </a>
          </div>

          <div className="reveal rounded-3xl border border-white/[0.08] bg-[#050e09]/75 px-5 backdrop-blur-md sm:px-7">
            {faqs.map((faq, index) => (
              <details
                key={faq.q}
                open={index === 0}
                className="border-b border-white/[0.08] last:border-b-0"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-bold text-white transition-colors hover:text-mint sm:text-lg">
                  <span>{faq.q}</span>
                  <span className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-mist-300 transition-colors">
                    <Icon
                      name="plus"
                      className="faq-plus h-4 w-4"
                      strokeWidth={2}
                    />
                  </span>
                </summary>
                <div className="faq-answer pb-5 pr-8 text-sm leading-relaxed text-mist-400 sm:pr-12 sm:text-[0.95rem]">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
