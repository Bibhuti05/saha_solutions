import Link from "next/link";
import { Icon } from "@/components/icons";
import { BookingButton } from "@/components/site/BookingButton";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

const serviceLinks = [
  { label: "Custom APIs", href: "/#services" },
  { label: "AI Workflows", href: "/#services" },
  { label: "AI Agents", href: "/#services" },
];

export function Footer() {
  return (
    <footer className="relative z-10 mt-10 overflow-hidden border-t border-white/[0.07] bg-[#030a06]/85">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="orb orb-primary -left-40 top-0 h-[32rem] w-[32rem] opacity-50" />
        <div className="orb orb-mid -bottom-24 -right-32 h-[26rem] w-[26rem] opacity-40" />
      </div>

      <Container className="relative pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_.8fr_.8fr_1fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="Saha Solutions — home"
              className="inline-flex items-baseline gap-1.5 text-2xl font-bold italic uppercase tracking-[-0.01em] text-white"
            >
              <span>SAHA</span>
              <span className="text-gradient">SOLUTIONS</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-mist-400">
              Custom APIs, AI workflows, and agents for small and local
              businesses—built to win back your time and grow with you.
            </p>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-mist-500">
              AI systems for local business
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mist-500">
              Explore
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-mist-300/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mist-500">
              Services
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-mist-300/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mist-500">
              Get in touch
            </p>
            <div className="mt-5">
              <BookingButton size="sm" label="Book a free audit" />
            </div>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-mist-300/85 transition-colors hover:text-white"
            >
              <Icon name="mail" className="h-4 w-4" />
              {siteConfig.email}
            </a>
            <p className="mt-4 text-xs leading-relaxed text-mist-500">
              Free 30-minute audit. No pressure, no jargon.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/[0.07] pt-6 text-xs text-mist-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SAHA SOLUTIONS. All rights reserved.</p>
          <p>APIs · AI workflows · AI agents</p>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none mt-10 select-none overflow-hidden"
        >
          <p className="bg-gradient-to-b from-mint/10 to-transparent bg-clip-text text-center text-[clamp(2.2rem,9.2vw,7.8rem)] font-bold italic uppercase leading-[0.85] tracking-[-0.05em] text-transparent">
            SAHA SOLUTIONS
          </p>
        </div>
      </Container>
    </footer>
  );
}
