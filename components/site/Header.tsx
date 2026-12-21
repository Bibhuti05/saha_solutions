"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/icons";
import { BookingButton } from "@/components/site/BookingButton";
import { siteConfig } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mediaQuery.matches) setOpen(false);
    };
    mediaQuery.addEventListener("change", onChange);

    return () => mediaQuery.removeEventListener("change", onChange);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid
          ? "border-b border-white/[0.07] bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-6 md:px-8 lg:px-10">
        <Link
          href="/"
          aria-label="Saha Solutions — home"
          onClick={() => setOpen(false)}
          className="flex items-baseline gap-1.5 text-xl font-bold italic uppercase tracking-[-0.01em] text-white sm:text-[1.35rem]"
        >
          <span>SAHA</span>
          <span className="text-gradient">SOLUTIONS</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-bold tracking-wide text-mist-300/85 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-sage after:to-mint after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <BookingButton size="sm" label="Book a free audit" />
          </div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-white/25 hover:bg-white/[0.08] lg:hidden"
          >
            <Icon
              name={open ? "close" : "menu"}
              className="h-5 w-5"
              strokeWidth={1.8}
            />
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="max-h-[calc(100svh-72px)] overflow-y-auto border-t border-white/[0.07] bg-background/95 px-6 pb-6 pt-4 backdrop-blur-xl md:px-8 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3.5 text-base font-bold text-mist-200 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-white/[0.07] pt-5">
            <BookingButton
              size="md"
              label="Book a free audit"
              className="w-full"
              onClick={() => setOpen(false)}
            />
            <a
              href={`mailto:${siteConfig.email}`}
              onClick={() => setOpen(false)}
              className="px-2 py-2 text-center text-sm font-bold text-mist-400 transition-colors hover:text-white"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
